// Preview of an in-house contact form. Nothing is sent or stored.
(() => {
  const { nextRef, pathAnswers } = FormEngine;
  const OTHER = '__other__';
  const stage = document.querySelector('#stage');
  const bar = document.querySelector('#bar');
  const byRef = Object.fromEntries(FORM.fields.map(f => [f.ref, f]));
  const answers = {};
  const otherText = {};
  let path = [];

  const el = (tag, attrs = {}, ...kids) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) node.setAttribute(k, v === true ? '' : v);
    }
    node.append(...kids.filter(k => k != null));
    return node;
  };

  // The form text marks bold with *asterisks* and links with [label](url).
  function rich(text) {
    const frag = document.createDocumentFragment();
    String(text).split(/(\*[^*]+\*|\[[^\]]+\]\([^)]+\)|\u2028|\n)/).forEach(part => {
      if (!part) return;
      if (part === '\n' || part === '\u2028') frag.append(el('br'));
      else if (/^\*[^*]+\*$/.test(part)) frag.append(el('strong', {}, rich(part.slice(1, -1))));
      else {
        const link = part.match(/^\[([^\]]+)\]\((https:[^)]+)\)$/);
        frag.append(link ? el('a', { href: link[2], target: '_blank', rel: 'noopener' }, rich(link[1])) : part);
      }
    });
    return frag;
  }

  function control(q, labelId) {
    if (q.type === 'multiple_choice') {
      const list = el('div', { class: 'choices', role: q.multiple ? 'group' : 'radiogroup', 'aria-labelledby': labelId });
      const choices = q.other ? [...q.choices, { ref: OTHER, label: 'Other' }] : q.choices;
      const other = el('input', { type: 'text', class: 'other', placeholder: 'Tell us what you mean', 'aria-label': 'Other', value: otherText[q.ref] || '', oninput: e => { otherText[q.ref] = e.target.value; } });
      const sync = () => {
        const picked = [].concat(answers[q.ref] ?? []);
        list.querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', picked.includes(b.dataset.ref)));
        other.hidden = !picked.includes(OTHER);
      };
      choices.forEach(c => list.append(el('button', {
        type: 'button', class: 'choice', role: q.multiple ? 'checkbox' : 'radio', 'data-ref': c.ref,
        onclick: () => {
          if (q.multiple) {
            const set = new Set(answers[q.ref] || []);
            set.has(c.ref) ? set.delete(c.ref) : set.add(c.ref);
            answers[q.ref] = [...set];
          } else answers[q.ref] = c.ref;
          sync();
          if (c.ref === OTHER) other.focus();
        }
      }, c.label)));
      const wrap = el('div', {}, q.multiple ? el('p', { class: 'hint' }, 'Choose as many as you like') : null, list, other);
      sync();
      return wrap;
    }
    const set = e => { answers[q.ref] = e.target.value.trim(); };
    if (q.type === 'dropdown') {
      const sel = el('select', { 'aria-labelledby': labelId, onchange: set }, el('option', { value: '' }, 'Select an option'),
        ...q.choices.map(c => el('option', { value: c.ref }, c.label)));
      sel.value = answers[q.ref] || '';
      return sel;
    }
    const types = { email: 'email', phone_number: 'tel', website: 'url' };
    const auto = { 'First name': 'given-name', 'Last name': 'family-name', 'Phone number': 'tel', Email: 'email', Company: 'organization' };
    const node = q.type === 'long_text'
      ? el('textarea', { rows: 4, 'aria-labelledby': labelId, oninput: set })
      : el('input', { type: types[q.type] || 'text', autocomplete: auto[q.title], 'aria-labelledby': labelId, oninput: set, placeholder: q.type === 'website' ? 'https://' : null });
    node.value = answers[q.ref] || '';
    return node;
  }

  function problem(q) {
    const v = answers[q.ref];
    const empty = v == null || v === '' || (Array.isArray(v) && !v.length);
    if (empty) return q.required ? 'Please answer this one.' : '';
    if ([].concat(v).includes(OTHER) && !(otherText[q.ref] || '').trim()) return 'Please fill in the Other box.';
    if (q.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'That email address looks incomplete.';
    if (q.type === 'website' && !/^(https?:\/\/)?[^\s]+\.[^\s]{2,}$/i.test(v)) return 'That link looks incomplete.';
    return '';
  }

  function show(ref) {
    const f = byRef[ref];
    const questions = f.fields || (f.type === 'statement' ? [] : [f]);
    const errors = [];
    const form = el('form', {
      novalidate: true,
      onsubmit: e => {
        e.preventDefault();
        let bad = null;
        questions.forEach((q, i) => { const msg = problem(q); errors[i].textContent = msg; if (msg && bad == null) bad = i; });
        if (bad != null) { form.querySelectorAll('.q')[bad].querySelector('input,textarea,select,button')?.focus(); return; }
        const next = nextRef(FORM, ref, pathAnswers(FORM, path, answers));
        if (!next) return finish();
        const seen = path.indexOf(next);
        path = seen >= 0 ? path.slice(0, seen + 1) : [...path, next];
        show(next);
      }
    });
    if (f.fields || f.type === 'statement') form.append(el('h1', { tabindex: -1 }, rich(f.title)));
    if (f.fields && f.description) form.append(el('p', { class: 'desc' }, rich(f.description)));
    questions.forEach(q => {
      const id = 'l-' + q.ref;
      const title = el(f.fields ? 'h2' : 'h1', { id, tabindex: -1 }, rich(q.title), q.required ? null : el('span', { class: 'opt' }, ' (optional)'));
      const error = el('p', { class: 'error', role: 'alert' });
      errors.push(error);
      form.append(el('div', { class: 'q' }, title, !f.fields && q.description ? el('p', { class: 'desc' }, rich(q.description)) : null, control(q, id), error));
    });
    const last = !nextRef(FORM, ref, pathAnswers(FORM, path, answers));
    form.append(el('div', { class: 'actions' },
      el('button', { type: 'submit', class: 'primary' }, f.button || (last ? 'Finish' : 'Next')),
      el('button', { type: 'button', class: 'back', onclick: () => { path.pop(); path.length ? show(path.at(-1)) : welcome(); } }, 'Back')));
    stage.replaceChildren(form);
    bar.style.width = Math.round((FORM.fields.findIndex(x => x.ref === ref) / FORM.fields.length) * 100) + '%';
    form.querySelector('h1,h2').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function welcome() {
    path = [];
    bar.style.width = '0';
    stage.replaceChildren(el('div', { class: 'welcome' },
      el('h1', {}, 'Contact us'), el('p', { class: 'desc' }, FORM.welcome.title),
      el('button', { type: 'button', class: 'primary', onclick: () => { path = [FORM.fields[0].ref]; show(path[0]); } }, FORM.welcome.button)));
  }

  function finish() {
    bar.style.width = '100%';
    const rows = [];
    const given = pathAnswers(FORM, path, answers);
    path.forEach(ref => {
      const f = byRef[ref];
      (f.fields || [f]).forEach(q => {
        const v = given[q.ref];
        if (v == null || v === '' || (Array.isArray(v) && !v.length)) return;
        const text = [].concat(v).map(x => x === OTHER ? otherText[q.ref] : q.choices?.find(c => c.ref === x)?.label ?? x).join(', ');
        rows.push(el('dt', {}, rich(q.title)), el('dd', {}, text));
      });
    });
    stage.replaceChildren(el('div', {},
      el('h1', { tabindex: -1 }, FORM.thanks),
      el('p', { class: 'notice' }, 'This is a preview. Nothing was sent or saved. Here is what the live form would receive:'),
      el('dl', {}, ...rows),
      el('div', { class: 'actions' }, el('button', { type: 'button', class: 'primary', onclick: () => { Object.keys(answers).forEach(k => delete answers[k]); welcome(); } }, 'Start again'))));
    stage.querySelector('h1').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  welcome();
})();
