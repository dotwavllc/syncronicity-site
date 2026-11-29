// Branching and validation, shared by the page and the Worker so both agree.
export const OTHER = '__other__';
// The wording shown beside the optional sign-up box. The server records it with
// each yes, so change the version whenever the words change.
export const PRIVACY = 'We use these details to reply to your inquiry.';
export const OPT_IN = { version: '2026-11-29', text: 'Email me SYNCRONICITY news, workshops and offers. I can unsubscribe at any time.' };
export const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_LENGTH = { long_text: 5000, default: 300 };

const list = v => [].concat(v ?? []);
const isEmpty = v => v == null || v === '' || (Array.isArray(v) && !v.length);

export const questionsOf = field => field.fields || (field.type === 'statement' ? [] : [field]);
export const plain = text => String(text ?? '')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*/g, '').replace(/\u2028/g, ' ').trim();

export function test(condition, answers) {
  if (condition.op === 'always') return true;
  if (condition.op === 'and') return condition.vars.every(v => test(v, answers));
  if (condition.op === 'or') return condition.vars.some(v => test(v, answers));
  const [field, choice] = condition.vars;
  const match = list(answers[field.value]).includes(choice.value);
  return condition.op === 'is_not' ? !match : match;
}

// The next top-level field after `ref`, or null when the form is finished.
export function nextRef(form, ref, answers) {
  const rule = (form.logic[ref] || []).find(r => test(r.if, answers));
  if (rule) return rule.toType === 'thankyou' ? null : rule.to;
  const i = form.fields.findIndex(f => f.ref === ref);
  return form.fields[i + 1]?.ref ?? null;
}

// Only answers to questions on the current path count, so changing an earlier
// choice cannot leave a hidden answer steering the form.
export function pathAnswers(form, path, answers) {
  const out = {};
  for (const ref of path) {
    const field = form.fields.find(x => x.ref === ref);
    if (!field) continue;
    for (const q of [field, ...(field.fields || [])]) {
      if (Object.hasOwn(answers, q.ref)) out[q.ref] = answers[q.ref];
    }
  }
  return out;
}

export function normalizeUrl(value) {
  const text = String(value || '').trim();
  if (!text || /\s/.test(text)) return null;
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(text) ? text : 'https://' + text);
    return /^https?:$/.test(url.protocol) && url.hostname.includes('.') ? url.href : null;
  } catch { return null; }
}

// Returns a message for the visitor, or '' when the answer is acceptable.
export function problem(q, value, otherText = '', hasFile = false) {
  if (q.upload && hasFile && isEmpty(value)) return '';
  if (isEmpty(value)) {
    if (!q.required) return '';
    return q.upload ? 'Attach a PDF or paste a link.' : q.type === 'multiple_choice' || q.type === 'dropdown' ? 'Please choose an option.' : 'Please answer this one.';
  }
  if (q.type === 'multiple_choice' || q.type === 'dropdown') {
    const allowed = new Set(q.choices.map(c => c.ref));
    if (q.other) allowed.add(OTHER);
    if (Array.isArray(value) !== Boolean(q.multiple)) return 'Please choose from the options.';
    if (!list(value).every(v => allowed.has(v))) return 'Please choose from the options.';
    if (list(value).includes(OTHER)) {
      if (!String(otherText || '').trim()) return 'Please fill in the Other box.';
      if (String(otherText).length > MAX_LENGTH.default) return 'That is a little too long.';
    }
    return '';
  }
  if (typeof value !== 'string') return 'Please answer this one.';
  if (!value.trim()) return q.required ? 'Please answer this one.' : '';
  if (value.length > (MAX_LENGTH[q.type] || MAX_LENGTH.default)) return 'That is a little too long.';
  if (q.type === 'email' && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(value.trim())) return 'That email address looks incomplete.';
  if (q.type === 'phone_number' && !/^\+?[\d\s().-]{7,24}$/.test(value.trim())) return 'That phone number looks incomplete.';
  if (q.type === 'website' && !normalizeUrl(value)) return 'That link looks incomplete.';
  return '';
}

// Checks a whole submission: the path must follow the branching rules from the
// first field to the end, and every question on it must be acceptable.
export function checkSubmission(form, { path, answers = {}, other = {} }, hasFile = false) {
  const errors = [];
  if (!Array.isArray(path) || !path.length || path.length > form.fields.length) return { errors: ['path'] };
  if (path[0] !== form.fields[0].ref || new Set(path).size !== path.length) return { errors: ['path'] };
  for (let i = 0; i < path.length; i++) {
    const expected = nextRef(form, path[i], pathAnswers(form, path.slice(0, i + 1), answers));
    if (expected !== (path[i + 1] ?? null)) return { errors: ['path'] };
  }
  const given = pathAnswers(form, path, answers);
  const rows = [];
  let uploadAsked = false;
  for (const ref of path) {
    const field = form.fields.find(f => f.ref === ref);
    for (const q of questionsOf(field)) {
      if (q.upload) uploadAsked = true;
      const value = given[q.ref];
      const message = problem(q, value, other[q.ref], q.upload && hasFile);
      if (message) { errors.push(q.ref); continue; }
      if (isEmpty(value) || (typeof value === 'string' && !value.trim())) continue;
      const answer = list(value).map(v => v === OTHER ? `Other: ${String(other[q.ref]).trim()}` : q.choices?.find(c => c.ref === v)?.label ?? String(v).trim()).join(', ');
      rows.push({ ref: q.ref, type: q.type, question: plain(q.title), answer });
    }
  }
  if (hasFile && !uploadAsked) errors.push('file');
  return { errors, rows };
}
