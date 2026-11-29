// Branching rules, kept apart from the page so they can be tested on their own.
(function (root) {
  const has = (answers, ref, choice) => [].concat(answers[ref] ?? []).includes(choice);

  function test(c, answers) {
    if (c.op === 'always') return true;
    if (c.op === 'and') return c.vars.every(v => test(v, answers));
    if (c.op === 'or') return c.vars.some(v => test(v, answers));
    const [field, choice] = c.vars;
    const match = has(answers, field.value, choice.value);
    return c.op === 'is_not' ? !match : match;
  }

  // The next top-level question after `ref`, or null when the form is finished.
  function nextRef(form, ref, answers) {
    const rule = (form.logic[ref] || []).find(r => test(r.if, answers));
    if (rule) return rule.toType === 'thankyou' ? null : rule.to;
    const i = form.fields.findIndex(f => f.ref === ref);
    return form.fields[i + 1]?.ref ?? null;
  }

  // Only answers to questions on the current path count, so changing an earlier
  // choice cannot leave a hidden answer steering the form.
  function pathAnswers(form, path, answers) {
    const out = {};
    for (const ref of path) {
      const f = form.fields.find(x => x.ref === ref);
      for (const q of [f, ...(f.fields || [])]) if (q.ref in answers) out[q.ref] = answers[q.ref];
    }
    return out;
  }

  const api = { test, nextRef, pathAnswers };
  if (typeof module !== 'undefined') module.exports = api;
  else root.FormEngine = api;
})(this);
