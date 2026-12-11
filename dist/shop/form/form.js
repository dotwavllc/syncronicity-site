// <web-form form="contact"> — any form in ./forms/ as one self-contained element.
// Shadow DOM keeps the site's page styles and the form's styles apart.
//   form="contact"                     which file in ./forms/ to show
//   endpoint="https://…/api/forms/contact"   without it, the form is a preview and sends nothing
//   turnstile-sitekey="…"              shows the spam check before sending
//   theme="light"                      for use on a white section
// A brand sets --web-form-accent, --web-form-on-accent and --web-form-font on the element.
import { OTHER, NOT_SURE, MAX_FILE_BYTES, earliestDay, latestDay, questionsOf, nextRef, pathAnswers, problem, checkSubmission } from './rules.js';

const DRAFT_DAYS = 7;

const AUTOCOMPLETE = { 'Your name': 'name', 'First name': 'given-name', 'Last name': 'family-name', 'Phone number': 'tel', Email: 'email', Company: 'organization' };

const CSS = `
:host{display:block;width:100%}
/* Colour and type live on .frame, inside the shadow root, where page styles cannot reach them. */
*{box-sizing:border-box}
[hidden]{display:none!important}
.frame{color-scheme:dark;--accent:var(--web-form-accent,#D2A641);--on-accent:var(--web-form-on-accent,#000);--muted:color-mix(in srgb,#f5f5f5 68%,transparent);--line:color-mix(in srgb,#f5f5f5 38%,transparent);
 font-family:var(--web-form-font,area-normal,"Helvetica Neue",Arial,sans-serif);font-size:18px;font-weight:400;font-style:normal;line-height:1.45;letter-spacing:.008em;text-transform:none;color:#f5f5f5;-webkit-text-fill-color:currentColor;text-align:left;
 max-width:720px;margin:0 auto;padding:8px 4px 24px;min-height:520px;display:flex;flex-direction:column;scroll-margin-top:140px}
.progress{height:2px;background:color-mix(in srgb,currentColor 14%,transparent);margin:0 0 40px}
.progress i{display:block;height:100%;width:0;background:var(--accent);transition:width .35s ease}
.stage{flex:1;display:flex;flex-direction:column;justify-content:center}
.step{animation:in .32s ease both}
@keyframes in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
h2,h3{margin:0;font-weight:800;text-wrap:balance}
h2{font-size:clamp(24px,calc(1.4vw + 18px),36px);line-height:1.14;letter-spacing:-.03em;margin-bottom:24px}
h3{font-size:clamp(19px,calc(.5vw + 16px),22px);font-weight:500;line-height:1.28;letter-spacing:-.018em;margin-bottom:12px}
h2.long{font-size:clamp(20px,calc(.7vw + 16px),26px);font-weight:500;line-height:1.32;letter-spacing:-.018em}
h2:focus,h3:focus{outline:none}
strong{font-weight:inherit}
a{color:var(--accent)}
p{margin:0}
.desc{color:var(--muted);margin:-12px 0 24px}
.note,.hint,.opt{color:var(--muted);font-size:14px;font-weight:400;letter-spacing:.008em}
.hint{margin:-4px 0 12px}
.q+.q{margin-top:32px}
.choices{display:grid;gap:8px}
.choices.two{grid-template-columns:repeat(2,minmax(0,1fr))}
.choice{display:flex;align-items:center;gap:14px;min-height:56px;width:100%;font-family:inherit;font-size:17px;font-weight:500;line-height:1.3;letter-spacing:inherit;color:inherit;text-align:left;background:color-mix(in srgb,currentColor 4%,transparent);border:1px solid var(--line);border-radius:0;padding:14px 18px;cursor:pointer;transition:border-color .15s,background-color .15s,color .15s}
.choice::before{content:"";flex:none;width:0;height:0;border-style:solid;border-width:5px 0 5px 8px;border-color:transparent transparent transparent var(--line);transition:border-color .15s}
.choice:hover{border-color:currentColor}
.choice[aria-checked=true]{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.choice[aria-checked=true]::before{border-left-color:var(--on-accent)}
input[type=text],input[type=email],input[type=tel],input[type=url],input[type=date],textarea{display:block;width:100%;font-family:inherit;font-size:19px;font-weight:400;line-height:1.4;letter-spacing:inherit;color:inherit;background:transparent;border:0;border-bottom:1px solid var(--line);border-radius:0;padding:10px 0;transition:border-color .15s}
textarea{resize:vertical;min-height:104px}
.date{display:flex;flex-wrap:wrap;align-items:center;gap:10px 24px}.date input[type=date]{flex:1 1 11em;min-width:0;min-height:44px}.date input:disabled{opacity:.4}
.tbd{display:flex;align-items:center;gap:10px;font-size:16px;cursor:pointer;min-height:44px}.tbd input{width:20px;height:20px;margin:0;accent-color:var(--accent);cursor:pointer}
input:focus,textarea:focus{outline:none;border-color:var(--accent);box-shadow:0 1px 0 var(--accent)}
input::placeholder,textarea::placeholder{color:var(--muted);opacity:.75}
.other{margin-top:12px}
.group{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 32px}
.group .q{margin:0}
.group h3{font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;margin:0;color:var(--muted)}
.drop{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;border:1px dashed var(--line);padding:18px;margin-bottom:16px}
.drop.over{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 10%,transparent)}
.file{position:absolute;width:1px;height:1px;opacity:0}
.file:focus-visible+label{outline:3px solid var(--accent);outline-offset:3px}
.error{color:var(--web-form-error,var(--accent));font-size:15px;margin-top:8px}
.error:empty{margin:0}
.actions{display:flex;align-items:center;gap:24px;margin-top:36px;flex-wrap:wrap}
.primary,.secondary,.back{font-family:inherit;font-size:13px;font-weight:700;line-height:1;text-transform:uppercase;letter-spacing:.07em;border-radius:0;cursor:pointer}
.primary{background:var(--accent);border:1px solid var(--accent);color:var(--on-accent);min-height:56px;padding:0 40px;transition:background-color .15s,border-color .15s,color .15s}
.primary:hover{background:#fff;border-color:#fff;color:#000}
:host([theme=light]) .frame{color-scheme:light;--accent:var(--web-form-accent,#2A7470);--on-accent:var(--web-form-on-accent,#fff);--muted:color-mix(in srgb,#111 68%,transparent);--line:color-mix(in srgb,#111 38%,transparent);color:#111}
:host([theme=light]) .primary:hover{background:#111;border-color:#111;color:#fff}
.primary:disabled{opacity:.55;cursor:progress}
.secondary{background:transparent;border:1px solid currentColor;color:inherit;padding:13px 20px;display:inline-block}
.back{background:none;border:0;color:var(--muted);padding:12px 0}
.back:hover{color:inherit}
:host([sticky-actions]) .actions.stick{position:sticky;bottom:var(--web-form-stick-bottom,0);z-index:1;margin-top:24px;padding:12px 0;background:var(--web-form-bg,#222)}
button:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.center{text-align:center}
.center svg{width:92px;height:80px;margin:0 auto 32px;display:block}
.lead{overflow-wrap:anywhere;font-size:clamp(19px,calc(.5vw + 16px),22px);line-height:1.5;max-width:560px;margin:0 auto 36px;text-wrap:balance}
.center .actions{justify-content:center}
.optin{display:flex;gap:14px;align-items:flex-start;margin-top:28px;cursor:pointer;font-size:16px;line-height:1.4}
.optin input{flex:none;width:22px;height:22px;margin:0;accent-color:var(--accent);cursor:pointer}
.optin input:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.privacy{margin-top:16px}
.trap{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.check{margin-top:24px}
dl{margin:0}
dt{color:var(--muted);font-size:14px;margin-top:18px}
dd{margin:4px 0 0;overflow-wrap:anywhere;white-space:pre-wrap}
@media(max-width:600px){
 .choices.two,.group{grid-template-columns:minmax(0,1fr)}
 .frame{min-height:480px;padding:4px 0 16px}
 .progress{margin-bottom:28px}
 .actions{gap:16px}
 .primary{flex:1;padding:0 20px}
 input[type=text],input[type=email],input[type=tel],input[type=url],input[type=date],textarea{font-size:17px}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

function el(tag, attrs = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (value !== false && value != null) node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...kids.filter(kid => kid != null && kid !== false));
  return node;
}

// The form text marks bold with *asterisks* and links with [label](url).
function rich(text) {
  const out = document.createDocumentFragment();
  String(text).split(/(\*[^*]+\*|\[[^\]]+\]\([^)]+\)|\u2028|\n)/).forEach(part => {
    if (!part) return;
    if (part === '\n' || part === '\u2028') return out.append(el('br'));
    if (/^\*[^*]+\*$/.test(part)) return out.append(el('strong', {}, rich(part.slice(1, -1))));
    const link = part.match(/^\[([^\]]+)\]\((https:[^)]+)\)$/);
    out.append(link ? el('a', { href: link[2], target: '_blank', rel: 'noopener' }, rich(link[1])) : part);
  });
  return out;
}

const newId = () => crypto.randomUUID ? crypto.randomUUID()
  : '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));

class WebForm extends HTMLElement {
  async connectedCallback() {
    const name = this.getAttribute('form') || '';
    if (this.shadowRoot || this.loading || !/^[a-z0-9-]+$/.test(name)) return;
    this.loading = true;
    try { this.form = (await import(`./forms/${name}.js`)).default; }
    catch { this.loading = false; this.textContent = 'This form could not be loaded. Please refresh the page.'; return; }
    this.textContent = '';
    this.store = `web-form-draft-${name}`;
    const root = this.attachShadow({ mode: 'open' });
    this.bar = el('i');
    this.stage = el('div', { class: 'stage' });
    this.progress = el('div', { class: 'progress', role: 'progressbar', 'aria-label': 'Form progress', 'aria-valuemin': 0, 'aria-valuemax': 100 }, this.bar);
    this.live = el('p', { class: 'trap', role: 'status' });
    this.frame = el('div', { class: 'frame' }, this.progress, this.stage, this.live);
    root.append(el('style', {}, CSS), this.frame);
    this.reset();
    this.restore();
    if (this.path.length && this.addPreselect()) this.path.length = 1;
    this.path.length ? this.show(this.path.at(-1), false, true) : this.begin(false);
  }

  reset() {
    this.answers = {};
    this.other = {};
    this.path = [];
    this.file = null;
    this.marketing = false;
    this.trap = '';
    this.id = newId();
  }

  // A draft lives in the visitor's own browser for a week, so a half-finished form
  // is still there on the next visit. Contact details are never kept in it.
  save() {
    const answers = { ...this.answers };
    for (const field of this.form.fields) if (field.type === 'contact_info') for (const q of field.fields) delete answers[q.ref];
    try { localStorage.setItem(this.store, JSON.stringify({ version: this.form.version, savedAt: Date.now(), answers, other: this.other, path: this.path, id: this.id, marketing: this.marketing })); } catch {}
  }

  forget() {
    try { localStorage.removeItem(this.store); sessionStorage.removeItem(this.store); } catch {}
  }

  restore() {
    const form = this.form;
    try {
      const draft = JSON.parse(localStorage.getItem(this.store) || 'null');
      if (!draft || draft.version !== form.version || !(Date.now() - draft.savedAt < DRAFT_DAYS * 86_400_000)) return this.forget();
      if (draft.path?.[0] !== form.fields[0].ref) return;
      // Keep only the part of the path the rules still agree with.
      const path = [draft.path[0]];
      for (const ref of draft.path.slice(1)) {
        if (nextRef(form, path.at(-1), pathAnswers(form, path, draft.answers || {})) !== ref) break;
        path.push(ref);
      }
      Object.assign(this, { answers: draft.answers || {}, other: draft.other || {}, path, id: draft.id || this.id, marketing: draft.marketing === true });
    } catch {}
  }

  swap(node, focus) {
    clearTimeout(this.timer);
    this.stage.replaceChildren(node);
    if (!focus) return;
    node.querySelector('h2,h3,[tabindex]')?.focus({ preventScroll: true });
    if (this.frame.getBoundingClientRect().top < 0) this.frame.scrollIntoView({ block: 'start' });
  }

  setProgress(percent) {
    this.progress.hidden = percent == null;
    if (percent == null) return;
    this.bar.style.width = percent + '%';
    this.progress.setAttribute('aria-valuenow', percent);
  }

  addPreselect() {
    const first = this.form.fields[0];
    const hint = this.getAttribute('preselect');
    const choice = hint && first.multiple && first.choices?.find(c => c.ref === hint || c.ref.endsWith(':' + hint));
    const picked = [].concat(this.answers[first.ref] ?? []);
    if (!choice || picked.includes(choice.ref)) return false;
    this.answers[first.ref] = [...picked, choice.ref];
    return true;
  }

  begin(focus = true) { this.form.welcome ? this.intro(focus) : this.start(focus); }

  // The service the visitor most likely wants: set by the page they are on, or by the
  // element's `preselect` attribute. It is only highlighted; they still press Next.
  start(focus = true) {
    const form = this.form;
    const first = form.fields[0];
    this.path = [first.ref];
    const hint = this.getAttribute('preselect') || Object.entries(form.pageHints || {}).find(([path]) => location.pathname.startsWith(path))?.[1];
    const choice = hint && first.choices?.find(c => c.ref === hint || c.ref.endsWith(':' + hint));
    if (choice && this.answers[first.ref] == null) this.answers[first.ref] = first.multiple ? [choice.ref] : choice.ref;
    this.show(first.ref, focus);
  }

  intro(focus = true) {
    const form = this.form;
    this.path = [];
    this.setProgress(null);
    const mark = el('div');
    mark.innerHTML = this.form.mark || '';
    this.swap(el('div', { class: 'step center' }, mark,
      el('p', { class: 'lead', tabindex: -1 }, form.welcome.title),
      el('div', { class: 'actions' }, el('button', { type: 'button', class: 'primary', onclick: () => this.start() }, form.welcome.button))), focus);
  }

  nextOf(ref) { return nextRef(this.form, ref, pathAnswers(this.form, this.path, this.answers)); }

  choices(q, labelledBy, advance) {
    const options = q.other ? [...q.choices, { ref: OTHER, label: 'Other' }] : q.choices;
    const list = el('div', { class: 'choices' + (options.length > 3 && options.every(o => o.label.length < 32) ? ' two' : ''), role: q.multiple ? 'group' : 'radiogroup', 'aria-labelledby': labelledBy });
    const other = el('input', { type: 'text', class: 'other', maxlength: 300, placeholder: 'Tell us what you mean', 'aria-label': 'Other', value: this.other[q.ref] || '', oninput: e => { this.other[q.ref] = e.target.value; this.save(); } });
    if (q.multiple && this.answers[q.ref] != null) this.answers[q.ref] = [].concat(this.answers[q.ref]).filter(ref => options.some(o => o.ref === ref));
    const sync = () => {
      const picked = [].concat(this.answers[q.ref] ?? []);
      list.querySelectorAll('button').forEach((b, i) => {
        const on = picked.includes(b.dataset.ref);
        b.setAttribute('aria-checked', on);
        if (!q.multiple) b.tabIndex = on || (!picked.length && i === 0) ? 0 : -1;
      });
      other.hidden = !picked.includes(OTHER);
    };
    options.forEach(option => list.append(el('button', {
      type: 'button', class: 'choice', role: q.multiple ? 'checkbox' : 'radio', 'data-ref': option.ref,
      onclick: event => {
        if (q.multiple) {
          const set = new Set(this.answers[q.ref] || []);
          set.has(option.ref) ? set.delete(option.ref) : set.add(option.ref);
          this.answers[q.ref] = [...set];
        } else this.answers[q.ref] = option.ref;
        sync();
        this.save();
        if (option.ref === OTHER) return other.focus();
        // A mouse or touch pick moves on by itself; keyboard users press Next.
        if (advance && !q.multiple && event.detail > 0) { clearTimeout(this.timer); this.timer = setTimeout(advance, 260); }
      }
    }, option.label)));
    if (!q.multiple) list.addEventListener('keydown', e => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const buttons = [...list.querySelectorAll('button')];
      const next = buttons[(buttons.indexOf(e.target) + step + buttons.length) % buttons.length];
      next.click();
      if (next.dataset.ref !== OTHER) next.focus();
    });
    sync();
    return el('div', {}, q.multiple ? el('p', { class: 'hint' }, 'Choose as many as you like') : null, list, other);
  }

  upload(q) {
    const name = el('span', { class: 'note' });
    const error = el('p', { class: 'error', role: 'alert' });
    const input = el('input', { type: 'file', class: 'file', id: 'resume', accept: 'application/pdf,.pdf' });
    const remove = el('button', { type: 'button', class: 'back', onclick: () => { this.file = null; input.value = ''; sync(); } }, 'Remove');
    const sync = () => {
      name.textContent = this.file ? `${this.file.name} (${(this.file.size / 1048576).toFixed(1)} MB)` : 'or drop a PDF here';
      remove.hidden = !this.file;
    };
    const take = file => {
      if (!file) return;
      error.textContent = !/\.pdf$/i.test(file.name) ? 'Please attach a PDF.' : file.size > MAX_FILE_BYTES ? 'That file is over 10 MB.' : '';
      if (!error.textContent) {
        this.file = file;
        input.closest('.q').querySelector(':scope > .error').textContent = '';
      }
      sync();
    };
    input.addEventListener('change', () => take(input.files[0]));
    const drop = el('div', {
      class: 'drop',
      ondragover: e => { e.preventDefault(); drop.classList.add('over'); },
      ondragleave: () => drop.classList.remove('over'),
      ondrop: e => { e.preventDefault(); drop.classList.remove('over'); take(e.dataTransfer.files[0]); }
    }, input, el('label', { for: 'resume', class: 'secondary' }, 'Attach PDF'), name, remove);
    sync();
    return el('div', {}, drop, error);
  }

  // A native date picker, which phones show as a wheel or calendar. "Not sure yet"
  // keeps the form moving when the dates are not fixed.
  date(q, labelledBy) {
    if (q.prefill && this.answers[q.ref] === undefined && this.answers[q.prefill] !== undefined) this.answers[q.ref] = this.answers[q.prefill];
    const unsure = this.answers[q.ref] === NOT_SURE;
    const input = el('input', { type: 'date', min: earliestDay(), max: latestDay(), 'aria-labelledby': labelledBy, value: unsure ? '' : this.answers[q.ref] || '',
      oninput: e => { this.answers[q.ref] = e.target.value; this.save(); } });
    input.disabled = unsure;
    const box = el('input', { type: 'checkbox', 'aria-label': 'Not sure yet', onchange: e => {
      if (e.target.checked) { this.answers[q.ref] = NOT_SURE; input.value = ''; } else delete this.answers[q.ref];
      input.disabled = e.target.checked;
      this.save();
    } });
    box.checked = unsure;
    return el('div', { class: 'date' }, input, q.flexible ? el('label', { class: 'tbd' }, box, 'Not sure yet') : null);
  }

  control(q, labelledBy, advance) {
    if (q.type === 'multiple_choice' || q.type === 'dropdown') return this.choices(q, labelledBy, advance);
    if (q.type === 'date') return this.date(q, labelledBy);
    const types = { email: 'email', phone_number: 'tel', website: 'url' };
    const set = e => { this.answers[q.ref] = e.target.value; this.save(); };
    const node = q.type === 'long_text'
      ? el('textarea', { rows: 3, maxlength: 5000, 'aria-labelledby': labelledBy, placeholder: 'Type your answer', oninput: set })
      : el('input', { type: types[q.type] || 'text', inputmode: q.type === 'website' ? 'url' : null, maxlength: 300, autocomplete: AUTOCOMPLETE[q.title], 'aria-labelledby': labelledBy, oninput: set, placeholder: q.type === 'website' ? 'https://' : AUTOCOMPLETE[q.title] ? null : 'Type your answer' });
    node.value = this.answers[q.ref] || '';
    return q.upload ? el('div', {}, this.upload(q), node) : node;
  }

  show(ref, focus = true, restored = false) {
    const form = this.form;
    const field = form.fields.find(f => f.ref === ref);
    const questions = questionsOf(field);
    const grouped = Boolean(field.fields);
    const contact = field.type === 'contact_info';
    const errors = [];
    const next = () => step.requestSubmit();
    // Picking an answer never sends the form: the last step has the sign-up box
    // and a Send button.
    const advance = () => { if (this.nextOf(ref)) next(); };
    const step = el('form', {
      class: 'step', novalidate: true,
      // A message goes away as soon as the visitor starts fixing it.
      oninput: e => { const box = e.target.closest('.q')?.querySelector(':scope > .error'); if (box) box.textContent = ''; },
      onclick: e => { const box = e.target.closest('.choice') && e.target.closest('.q')?.querySelector(':scope > .error'); if (box) box.textContent = ''; },
      onkeydown: e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && e.target.tagName === 'TEXTAREA') { e.preventDefault(); next(); } },
      onsubmit: e => {
        e.preventDefault();
        clearTimeout(this.timer);
        let bad = -1;
        questions.forEach((q, i) => {
          const message = problem(q, this.answers[q.ref], this.other[q.ref], q.upload && Boolean(this.file), this.answers);
          errors[i].textContent = message;
          errors[i].closest('.q').querySelectorAll('input:not([type=file]),textarea').forEach(n => n.setAttribute('aria-invalid', Boolean(message)));
          if (message && bad < 0) bad = i;
        });
        if (bad >= 0) return errors[bad].closest('.q').querySelector('input:not([hidden]),textarea,button')?.focus();
        const target = this.nextOf(ref);
        if (!target) return this.send(step);
        const seen = this.path.indexOf(target);
        this.path = seen >= 0 ? this.path.slice(0, seen + 1) : [...this.path, target];
        this.save();
        this.show(target);
      }
    });
    if (grouped || field.type === 'statement') {
      step.append(el('h2', { tabindex: -1, class: field.title.length > 90 ? 'long' : null }, rich(field.title)));
      if (field.description) step.append(el('p', { class: 'desc' }, rich(field.description)));
    }
    const holder = el('div', { class: contact || field.layout === 'row' ? 'group' : null });
    questions.forEach(q => {
      const id = 'l-' + q.ref;
      const heading = el(grouped ? 'h3' : 'h2', { id, tabindex: -1, class: !grouped && q.title.length > 90 ? 'long' : null }, rich(q.title), q.required ? null : el('span', { class: 'opt' }, ' (optional)'));
      const error = el('p', { class: 'error', role: 'alert' });
      errors.push(error);
      holder.append(el('div', { class: 'q' }, heading, !grouped && q.description ? el('p', { class: 'desc' }, rich(q.description)) : null, this.control(q, id, grouped ? null : advance), error));
    });
    step.append(holder);
    const last = !this.nextOf(ref);
    if (last) {
      step.append(el('input', { type: 'text', class: 'trap', tabindex: -1, autocomplete: 'off', 'aria-hidden': 'true', name: 'referral_code', oninput: e => { this.trap = e.target.value; } }),
        this.optIn(),
        this.form.privacy ? el('p', { class: 'note privacy' }, this.form.privacy) : '');
      this.challenge = this.getAttribute('turnstile-sitekey') ? el('div', { class: 'check' }) : null;
      if (this.challenge) step.append(this.challenge);
    }
    const submit = el('button', { type: 'submit', class: 'primary' }, last ? 'Send' : field.button || 'Next');
    this.failure = el('p', { class: 'error', role: 'alert' });
    step.append(el('div', { class: last ? 'actions' : 'actions stick' }, submit,
      this.path.length > 1 || form.welcome ? el('button', { type: 'button', class: 'back', onclick: () => { this.path.pop(); this.save(); this.path.length ? this.show(this.path.at(-1)) : this.intro(); } }, 'Back') : null), this.failure);
    // How far through is unknown on a branching form, so the bar eases towards full.
    this.setProgress(last ? 92 : Math.min(85, Math.round(100 * (1 - Math.pow(0.78, this.path.length)))));
    this.swap(step, focus);
    if (!restored) this.track(ref);
    if (last && this.challenge) this.mountChallenge(this.challenge);
  }

  // Counts how many visitors reach each screen, so the questions that lose people can be
  // found. Only the screen's name is sent, once per visit: no answers, no cookies, no id.
  track(ref) {
    const endpoint = this.getAttribute('endpoint');
    if (!endpoint || navigator.doNotTrack === '1') return;
    const key = `web-form-seen-${this.getAttribute('form')}`;
    let seen = [];
    try { seen = JSON.parse(sessionStorage.getItem(key) || '[]'); } catch {}
    if (seen.includes(ref)) return;
    try { sessionStorage.setItem(key, JSON.stringify([...seen, ref])); } catch {}
    // text/plain keeps this a simple request, so the browser sends it without a preflight.
    fetch(`${endpoint}/step`, { method: 'POST', body: JSON.stringify({ ref }), headers: { 'Content-Type': 'text/plain' }, keepalive: true }).catch(() => {});
  }

  // Optional and never ticked in advance.
  optIn() {
    if (!this.form.optIn) return '';
    const box = el('input', { type: 'checkbox', onchange: e => { this.marketing = e.target.checked; this.save(); } });
    box.checked = this.marketing === true;
    return el('label', { class: 'optin' }, box, el('span', {}, this.form.optIn.text));
  }

  mountChallenge(box) {
    // Turnstile cannot draw inside a shadow root, so it renders in a slotted
    // element that lives in the page.
    this.token = '';
    this.querySelector('[slot=turnstile]')?.remove();
    const host = el('div', { slot: 'turnstile' });
    this.append(host);
    box.append(el('slot', { name: 'turnstile' }));
    const render = () => this.widget = window.turnstile.render(host, { sitekey: this.getAttribute('turnstile-sitekey'), theme: this.getAttribute('theme') === 'light' ? 'light' : 'dark', callback: t => { this.token = t; }, 'expired-callback': () => { this.token = ''; } });
    if (window.turnstile) return render();
    const script = el('script', { src: 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit', async: true, onload: render });
    document.head.append(script);
  }

  async send(step) {
    const form = this.form;
    const payload = { id: this.id, path: this.path, answers: pathAnswers(form, this.path, this.answers), other: this.other, page: location.pathname, marketing: this.marketing === true, optInVersion: this.form.optIn?.version };
    const check = checkSubmission(form, payload, Boolean(this.file));
    // A file left over from a path the visitor backed out of is not sent.
    if (check.errors.includes('file')) { this.file = null; return this.send(step); }
    if (check.errors.length) { this.failure.textContent = 'Something is missing. Use Back to check your answers.'; return; }
    const endpoint = this.getAttribute('endpoint');
    if (!endpoint) return this.preview([...check.rows, ...(form.optIn ? [{ question: 'Email sign-up', answer: payload.marketing ? 'Yes' : 'No' }] : [])]);
    if (this.challenge && !this.token) { this.failure.textContent = 'Please complete the check above, then send.'; return; }
    const button = step.querySelector('.primary');
    if (button.disabled) return;
    button.disabled = true;
    button.textContent = 'Sending…';
    this.failure.textContent = '';
    const body = new FormData();
    body.set('submission', JSON.stringify(payload));
    body.set('referral_code', this.trap);
    if (this.token) body.set('turnstile', this.token);
    if (this.file) body.set('resume', this.file, this.file.name);
    try {
      const response = await fetch(endpoint, { method: 'POST', body, signal: AbortSignal.timeout(45000) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.message || '');
      this.done();
    } catch (error) {
      button.disabled = false;
      button.textContent = 'Try again';
      this.failure.textContent = error.message && !/fetch|abort|timed?\s?out|network|load failed/i.test(error.message) ? error.message : 'We couldn’t send that. Check your connection and try again; your answers are still here.';
      // A spam-check token works once, so ask for a fresh one before a retry.
      if (this.challenge && window.turnstile) { this.token = ''; window.turnstile.reset(this.widget); }
    }
  }

  finished(...extra) {
    const form = this.form;
    this.forget();
    this.setProgress(null);
    const mark = el('div');
    mark.innerHTML = this.form.mark || '';
    this.swap(el('div', { class: 'step center' }, mark, el('h2', { tabindex: -1 }, form.thanks), ...extra), true);
    this.live.textContent = form.thanks;
  }

  done() {
    // Repeat the address back, as the Typeform did, so a typo can be spotted.
    const field = this.form.fields.flatMap(questionsOf).find(q => q.type === 'email');
    const email = String((field && this.answers[field.ref]) || '').trim();
    const note = this.form.thanksNote;
    this.finished(...(note && email ? [el('p', { class: 'lead' }, note.replace('{email}', () => email))] : []));
    this.reset();
    this.dispatchEvent(new CustomEvent('web-form-sent', { bubbles: true, detail: { form: this.getAttribute('form') } }));
  }

  preview(rows) {
    this.finished(
      el('p', { class: 'note' }, 'Preview: nothing was sent or saved. This is what the team would receive.'),
      el('dl', { style: 'text-align:left;margin-top:12px' }, ...rows.flatMap(r => [el('dt', {}, r.question), el('dd', {}, r.answer)]), ...(this.file ? [el('dt', {}, 'Résumé file'), el('dd', {}, this.file.name)] : [])),
      el('div', { class: 'actions' }, el('button', { type: 'button', class: 'primary', onclick: () => { this.reset(); this.begin(); } }, 'Start again')));
    this.reset();
  }
}

if (!customElements.get('web-form')) customElements.define('web-form', WebForm);
