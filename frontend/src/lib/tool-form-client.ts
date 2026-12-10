import type { RepoAutofillData, RepoHost } from './github-repo';
import { parseRepoUrl } from './github-repo';
import type { ListingSuggestion } from './suggest';
import { INSTALL_METHODS } from './schema';
import { renderToolPreview } from './tool-preview-render';
import { validateUploadFile, type UploadableField } from './upload';

const UPLOADABLE_FIELDS: readonly UploadableField[] = ['media', 'logo'];

// Shared client-side behavior for ToolForm.astro, used by both submit.astro
// (blank rows, JS-created) and tools/[id]/edit.astro (rows server-rendered
// from the tool's current data). Rows added via the "+ add" button and rows
// rendered server-side must be indistinguishable to the delegated remove-row
// listener wired up by initInstallationRows.

export function createInstallationRow(): HTMLElement {
	const row = document.createElement('div');
	row.className = 'install-row';

	const select = document.createElement('select');
	select.name = 'installation_method';
	select.required = true;
	select.innerHTML =
		'<option value="" disabled selected>method</option>' +
		INSTALL_METHODS.map((m) => `<option value="${m}">${m}</option>`).join('');

	const input = document.createElement('input');
	input.name = 'installation_command';
	input.required = true;
	input.placeholder = 'cargo install your-tool';

	const removeBtn = document.createElement('button');
	removeBtn.type = 'button';
	removeBtn.className = 'remove-row-btn';
	removeBtn.textContent = '−';
	removeBtn.setAttribute('aria-label', 'Remove install method');

	row.append(select, input, removeBtn);
	return row;
}

// Clears the container back to a single blank row without touching event
// listeners — callers must invoke initInstallationRows exactly once at page
// load; re-invoking it (e.g. after a successful submit) would stack a
// duplicate delegated listener on the container/add-button.
export function resetInstallationRows(container: HTMLElement): void {
	container.replaceChildren(createInstallationRow());
	updateRemoveButtons(container);
}

export function updateRemoveButtons(container: HTMLElement): void {
	const rows = container.querySelectorAll('.install-row');
	rows.forEach((row) => {
		(row.querySelector('.remove-row-btn') as HTMLButtonElement).disabled = rows.length <= 1;
	});
}

// Best-effort mapping from a typed install command to its install method,
// checked in order against the start of the command after normalization
// (prompt/sudo/env prefixes stripped, see normalizeCommand). Methods with no
// recognizable CLI invocation (other) are left for the user.
const INSTALL_METHOD_PATTERNS: ReadonlyArray<[RegExp, (typeof INSTALL_METHODS)[number]]> = [
	[/^cargo(-binstall)?\b/i, 'cargo'],
	[/^brew\b/i, 'brew'],
	[/^(apt(-get)?|add-apt-repository|nala)\b/i, 'apt'],
	[/^dnf5?\b/i, 'dnf'],
	[/^rpm\b/i, 'rpm'],
	[/^yum\b/i, 'yum'],
	[/^zypper\b/i, 'zypper'],
	[/^apk\b/i, 'apk'],
	[/^pacman\b/i, 'pacman'],
	[/^(yay|paru|pikaur|trizen)\b/i, 'aur'],
	[/^emerge\b/i, 'emerge'],
	[/^xbps-install\b/i, 'xbps'],
	[/^npx?\b/i, 'npm'],
	[/^(pip3?|python3?\s+-m\s+pip)\b/i, 'pip'],
	[/^uvx?\b/i, 'uv'],
	[/^pipx\b/i, 'pipx'],
	[/^(conda|mamba|micromamba)\b/i, 'conda'],
	[/^go\s+(install|get)\b/i, 'go'],
	[/^gem\b/i, 'gem'],
	[/^nix(-env|\s+profile\s+install|\s+shell)?\b/i, 'nix'],
	[/^(docker|podman)\b/i, 'docker'],
	[/^(curl|wget)\b.*\|\s*(sudo\s+)?(sh|bash|zsh)\b/i, 'script'],
	[/^(sh|bash|zsh)\s+(-c\s+)?["']?\$\(\s*(curl|wget)\b/i, 'script'],
	[/^(sh|bash|zsh)\s+<\(\s*(curl|wget)\b/i, 'script'],
	[/^(powershell|pwsh)\b.*\b(irm|iwr|invoke-restmethod|invoke-webrequest)\b.*\|\s*(iex|invoke-expression)\b/i, 'powershell'],
	[/^(irm|iwr|invoke-restmethod|invoke-webrequest)\b.*\|\s*(iex|invoke-expression)\b/i, 'powershell'],
	[/^(powershell|pwsh)\b.*\b(iex|invoke-expression)\b/i, 'powershell'],
	[/^(curl|wget|iwr|invoke-webrequest)\b.*github\.com\/[^/\s]+\/[^/\s]+\/releases\//i, 'binary'],
	[/^eget\b/i, 'eget'],
	[/^snap\b/i, 'snap'],
	[/^flatpak\b/i, 'flatpak'],
	[/^port\b/i, 'port'],
	[/^pkgin\b/i, 'pkgin'],
	[/^pkg\b/i, 'pkg'],
	[/^scoop\b/i, 'scoop'],
	[/^choco(latey)?\b/i, 'choco'],
	[/^winget\b/i, 'winget'],
	[/^https?:\/\/\S+\/releases\b/i, 'binary'],
];

// Strips things people commonly paste in front of the real command: a shell
// prompt ("$ ", "> ", "PS> "), privilege escalation (sudo/doas), and env
// assignments ("env FOO=1", "FOO=1 ").
function normalizeCommand(command: string): string {
	let s = command.trim();
	let prev;
	do {
		prev = s;
		s = s
			.replace(/^(PS\s*[^>]*>|[$#>%])\s+/, '')
			.replace(/^(sudo|doas)(\s+-\S+)*\s+/i, '')
			.replace(/^env\s+/i, '')
			.replace(/^[A-Za-z_][A-Za-z0-9_]*=("[^"]*"|'[^']*'|\S*)\s+/, '');
	} while (s !== prev);
	return s;
}

function matchMethod(command: string): (typeof INSTALL_METHODS)[number] | undefined {
	const normalized = normalizeCommand(command);
	return INSTALL_METHOD_PATTERNS.find(([pattern]) => pattern.test(normalized))?.[1];
}

export function detectInstallMethod(command: string): (typeof INSTALL_METHODS)[number] | undefined {
	if (!command.trim()) return undefined;
	// Whole command first, so piped installers (curl ... | sh) are seen intact.
	const whole = matchMethod(command);
	if (whole) return whole;
	// Then each step of a multi-step command (newlines, &&, ;), skipping
	// comment lines; the first recognizable step wins.
	for (const step of command.split(/\r?\n|&&|;/)) {
		if (step.trim().startsWith('#')) continue;
		const method = matchMethod(step);
		if (method) return method;
	}
	return undefined;
}

// Wires the "+ add" button and a delegated remove-row click handler (so it
// works for both server-rendered and JS-created rows), then ensures at least
// one row exists. Also auto-selects each row's method from its command text
// as the user types, unless that row's method was already chosen (either
// server-rendered with a value, e.g. on the edit page, or picked manually via
// the dropdown) — a manual choice always wins over detection.
export function initInstallationRows(container: HTMLElement, addBtn: HTMLButtonElement): void {
	container.addEventListener('click', (event) => {
		const removeBtn = (event.target as HTMLElement).closest('.remove-row-btn');
		if (!removeBtn) return;
		removeBtn.closest('.install-row')?.remove();
		updateRemoveButtons(container);
	});

	addBtn.addEventListener('click', () => {
		container.appendChild(createInstallationRow());
		updateRemoveButtons(container);
	});

	container.addEventListener('change', (event) => {
		const select = event.target as HTMLElement;
		if (select instanceof HTMLSelectElement && select.name === 'installation_method') {
			select.dataset.userSet = 'true';
		}
	});

	container.addEventListener('input', (event) => {
		const input = event.target as HTMLElement;
		if (!(input instanceof HTMLInputElement) || input.name !== 'installation_command') return;
		const select = input.closest('.install-row')?.querySelector<HTMLSelectElement>('select[name="installation_method"]');
		if (!select || select.dataset.userSet === 'true') return;
		const detected = detectInstallMethod(input.value);
		if (detected) select.value = detected;
	});

	container.querySelectorAll<HTMLSelectElement>('select[name="installation_method"]').forEach((select) => {
		if (select.value) select.dataset.userSet = 'true';
	});

	if (container.querySelectorAll('.install-row').length === 0) {
		container.appendChild(createInstallationRow());
	}
	updateRemoveButtons(container);
}

export function splitList(value: string): string[] {
	return value
		.split(',')
		.map((item) => item.trim())
		.filter(Boolean);
}

export function optional(value: string): string | undefined {
	return value.trim() ? value.trim() : undefined;
}

export function getFieldSource(form: HTMLFormElement, field: UploadableField): 'url' | 'upload' {
	const checked = form.querySelector<HTMLInputElement>(`input[name="${field}_source"]:checked`);
	return checked?.value === 'upload' ? 'upload' : 'url';
}

// Pulls the selected File for each logo/media field currently toggled to
// "upload" — a field left in upload mode with nothing chosen simply
// contributes no file (readCandidate already sends `undefined` for its URL
// in that case, same as leaving it blank today).
export function extractUploadFiles(form: HTMLFormElement): Partial<Record<UploadableField, File>> {
	const result: Partial<Record<UploadableField, File>> = {};
	for (const field of UPLOADABLE_FIELDS) {
		if (getFieldSource(form, field) !== 'upload') continue;
		const input = form.elements.namedItem(`${field}_file`) as HTMLInputElement | null;
		const file = input?.files?.[0];
		if (file) result[field] = file;
	}
	return result;
}

// File uploads and repo autofill are reserved for the repo owner; everyone else
// can only link to an image/video URL. Owner-only controls ship hidden and are revealed once the
// signed-in user is confirmed to be the owner. When disallowed, both fields
// are forced back to "url" so no stale upload selection can be submitted.
export function setUploadsAllowed(form: HTMLFormElement, allowed: boolean): void {
	form.querySelectorAll<HTMLElement>('[data-owner-only]').forEach((el) => {
		el.hidden = !allowed;
	});
	if (allowed) return;
	for (const field of UPLOADABLE_FIELDS) {
		const urlRadio = form.querySelector<HTMLInputElement>(`input[name="${field}_source"][value="url"]`);
		if (urlRadio && !urlRadio.checked) {
			urlRadio.checked = true;
			urlRadio.dispatchEvent(new Event('change'));
		}
		const fileInput = form.elements.namedItem(`${field}_file`) as HTMLInputElement | null;
		if (fileInput) fileInput.value = '';
	}
}

// New submissions from anyone but the repo owner must include a logo and a
// screenshot/demo. Both fields ship marked optional; the submit page calls
// this once the signed-in user is known not to be the owner.
export function requireImages(form: HTMLFormElement): void {
	form.querySelectorAll<HTMLElement>('[data-image-field]').forEach((field) => {
		field.classList.remove('optional');
		field.querySelector('[data-optional-label]')?.remove();
	});
	for (const field of UPLOADABLE_FIELDS) {
		const input = form.elements.namedItem(field);
		if (input instanceof HTMLInputElement) input.required = true;
	}
}

// Wires the URL/Upload radio toggle for both media and logo: shows/hides the
// matching panel and validates a selected file immediately (clearing it and
// showing an error if it fails), so a bad file can never reach
// extractUploadFiles. Scoped per field via each radio's containing `.field`,
// since both fields share identical [data-source-panel] markup.
export function initUploadToggles(form: HTMLFormElement): void {
	const resetCallbacks: Array<() => void> = [];

	for (const field of UPLOADABLE_FIELDS) {
		const radios = form.querySelectorAll<HTMLInputElement>(`input[name="${field}_source"]`);
		if (radios.length === 0) continue;
		const container = radios[0].closest('.field');
		if (!container) continue;

		const urlPanel = container.querySelector<HTMLElement>('[data-source-panel="url"]');
		const uploadPanel = container.querySelector<HTMLElement>('[data-source-panel="upload"]');
		const fileInput = container.querySelector<HTMLInputElement>(`input[name="${field}_file"]`);
		const fileName = container.querySelector<HTMLElement>('[data-file-name]');
		const fileError = container.querySelector<HTMLElement>('[data-file-error]');

		const applyVisibility = () => {
			const source = getFieldSource(form, field);
			urlPanel?.toggleAttribute('hidden', source !== 'url');
			uploadPanel?.toggleAttribute('hidden', source !== 'upload');
		};

		radios.forEach((radio) => radio.addEventListener('change', applyVisibility));
		applyVisibility();

		fileInput?.addEventListener('change', () => {
			const file = fileInput.files?.[0];
			if (fileError) fileError.textContent = '';
			if (fileName) fileName.textContent = '';
			if (!file) return;

			const error = validateUploadFile(file);
			if (error) {
				fileInput.value = '';
				if (fileError) fileError.textContent = error;
				return;
			}
			if (fileName) fileName.textContent = file.name;
		});

		// `form.reset()` reverts the radios' checked state (native `checked`
		// attribute wins) without firing `change`, so panel visibility and any
		// stale filename/error text would otherwise be left stuck on a reset.
		resetCallbacks.push(() => {
			applyVisibility();
			if (fileName) fileName.textContent = '';
			if (fileError) fileError.textContent = '';
		});
	}

	form.addEventListener('reset', () => {
		// Native reset hasn't applied yet synchronously within the same tick in
		// every browser; deferring one microtask ensures radios have already
		// reverted to their default `checked` state before we re-read them.
		queueMicrotask(() => resetCallbacks.forEach((callback) => callback()));
	});
}

// Raw, unvalidated candidate built from the form — caller runs it through
// `toolFormSchema.safeParse`.
export function readCandidate(form: HTMLFormElement): Record<string, unknown> {
	const formData = new FormData(form);
	const installMethods = formData.getAll('installation_method').map(String);
	const installCommands = formData.getAll('installation_command').map(String);
	const installation = installMethods
		.map((method, i) => ({ method, command: (installCommands[i] ?? '').trim() }))
		.filter((entry) => entry.command);

	return {
		name: String(formData.get('name') ?? '').trim(),
		category: String(formData.get('category') ?? ''),
		short_description: String(formData.get('short_description') ?? '').trim(),
		description: String(formData.get('description') ?? '').trim(),
		repository_url: String(formData.get('repository_url') ?? '').trim(),
		website: optional(String(formData.get('website') ?? '')),
		author: String(formData.get('author') ?? '').trim(),
		license: String(formData.get('license') ?? '').trim(),
		language: String(formData.get('language') ?? '').trim(),
		installation,
		platforms: splitList(String(formData.get('platforms') ?? '')),
		tags: splitList(String(formData.get('tags') ?? '')),
		media: getFieldSource(form, 'media') === 'upload' ? undefined : optional(String(formData.get('media') ?? '')),
		logo: getFieldSource(form, 'logo') === 'upload' ? undefined : optional(String(formData.get('logo') ?? '')),
	};
}

function setFieldValue(form: HTMLFormElement, name: string, value: string | undefined): void {
	if (!value) return;
	const el = form.elements.namedItem(name);
	if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) el.value = value;
}

// Wires the "Preview" button: renders the form's current (possibly
// incomplete/invalid) values into the preview dialog using the same
// markup/classes as the real tool detail page. Object URLs created for any
// uploaded logo/media files are revoked on the *next* preview render (or
// never, if the user closes the tab first — acceptable, they're
// tab-scoped) so repeated clicks don't leak blobs.
export function initPreview(form: HTMLFormElement, dialog: HTMLDialogElement): void {
	const content = dialog.querySelector<HTMLElement>('#tool-preview-content');
	const previewBtn = document.getElementById('preview-btn');
	const closeBtn = dialog.querySelector<HTMLButtonElement>('#close-preview-btn');
	let currentObjectUrls: string[] = [];

	previewBtn?.addEventListener('click', () => {
		if (!content) return;
		const candidate = readCandidate(form);
		const files = extractUploadFiles(form);
		const { fragment, objectUrls } = renderToolPreview(candidate, files);

		currentObjectUrls.forEach((url) => URL.revokeObjectURL(url));
		currentObjectUrls = objectUrls;

		content.replaceChildren(fragment);
		dialog.showModal();
	});

	closeBtn?.addEventListener('click', () => dialog.close());
	dialog.addEventListener('click', (event) => {
		if (event.target === dialog) dialog.close();
	});
}

// Wires the "Autofill from repo" button: parses the repository URL field,
// fetches repo metadata (caller supplies `fetchInfo`, typically
// fetchRepoAutofill bound to the current auth token), and overwrites the
// fields the repo host can supply. `installation` and `platforms` have no
// reliable repo-host source and are left for the user to fill in. When
// `fetchSuggestion` is supplied, it then drafts `description` and `category`
// (returning null skips this); a category the user picked by hand is kept.
export function initAutofill(
	form: HTMLFormElement,
	fetchInfo: (host: RepoHost, owner: string, repo: string) => Promise<RepoAutofillData>,
	fetchSuggestion?: (host: RepoHost, owner: string, repo: string) => Promise<ListingSuggestion> | null,
): void {
	const btn = form.querySelector<HTMLButtonElement>('#autofill-btn');
	const status = form.querySelector<HTMLElement>('#autofill-status');
	const urlInput = form.elements.namedItem('repository_url');
	if (!btn || !(urlInput instanceof HTMLInputElement)) return;

	const category = form.elements.namedItem('category');
	const description = form.elements.namedItem('description');
	let categoryPicked = false;
	if (category instanceof HTMLSelectElement) category.addEventListener('change', () => (categoryPicked = true));
	form.addEventListener('reset', () => (categoryPicked = false));

	btn.addEventListener('click', async () => {
		const parsed = parseRepoUrl(urlInput.value);
		if (!parsed) {
			if (status) status.textContent = 'Enter a valid GitHub or Codeberg repository URL first.';
			return;
		}

		btn.disabled = true;
		if (status) status.textContent = 'Fetching repo info…';

		try {
			const data = await fetchInfo(parsed.host, parsed.owner, parsed.repo);
			setFieldValue(form, 'name', data.name);
			setFieldValue(form, 'short_description', data.short_description);
			setFieldValue(form, 'description', data.description);
			setFieldValue(form, 'website', data.website);
			setFieldValue(form, 'author', data.author);
			setFieldValue(form, 'license', data.license);
			setFieldValue(form, 'language', data.language);
			if (data.tags.length) setFieldValue(form, 'tags', data.tags.join(', '));

			const pending = fetchSuggestion?.(parsed.host, parsed.owner, parsed.repo);
			if (!pending) {
				if (status) status.textContent = 'Auto-filled from repository. Review before submitting.';
				return;
			}

			if (status) status.textContent = 'Writing a description and picking a category…';
			const draftedOver = description instanceof HTMLTextAreaElement ? description.value : '';
			try {
				const suggestion = await pending;
				// Keep anything the user typed or picked while waiting.
				if (description instanceof HTMLTextAreaElement && description.value === draftedOver) {
					description.value = suggestion.description;
				}
				if (category instanceof HTMLSelectElement && !categoryPicked) category.value = suggestion.category;
				if (status) status.textContent = 'Auto-filled, with an AI-written description and category. Review before submitting.';
			} catch {
				if (status) status.textContent = 'Auto-filled from repository, but the AI description failed. Fill in the description and category yourself.';
			}
		} catch (error) {
			if (status) status.textContent = error instanceof Error ? error.message : 'Could not fetch repository info.';
		} finally {
			btn.disabled = false;
		}
	});
}
