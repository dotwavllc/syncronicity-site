// SYNCRONICITY shop: "notify me" sign-up, shown in place of checkout until a product is on sale
// (AJ, 2026-12-01). Two screens: which tools, then where to write. The shop page opens it with
// preselect="<product>" so the tool the visitor was looking at is already ticked.
//
// This is a dedicated, clearly described sign-up for one purpose: a note when the chosen tools
// go on sale. General news stays behind its own unticked box, as "Customer marketing and privacy"
// requires. Product names follow the lineup approved on 2026-12-01.
const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const ALWAYS = { op: 'always' };

// Master Template was the Advanced Template (AJ, 2026-12-11): new label, same stored ref.
const RENAMED = { 'Master Template': 'advanced-template', 'Set Architect + Master Template': 'set-architect-advanced-template' };
const TOOLS = ['Everything in the shop', 'Set Architect', 'Master Template', 'Set Architect + Master Template', 'Music Cue Rack', 'Stage Cue Rack', 'Click Rack', 'Tune Clip Collection', 'Bus Line Collection'];
const WHICH = {
  ref: 'tools', type: 'multiple_choice', title: 'Which tools should we tell you about?', required: true, multiple: true,
  choices: TOOLS.map(label => ({ ref: `tools:${RENAMED[label] || slug(label)}`, label })),
};
const CONTACT = {
  ref: 'contact', type: 'contact_info', layout: 'row', title: 'Where should we send it?',
  fields: [
    { ref: 'first-name', type: 'short_text', title: 'First name', required: true },
    { ref: 'last-name', type: 'short_text', title: 'Last name', required: false },
    { ref: 'email', type: 'email', title: 'Email', required: true },
  ],
};

export default {
  version: '2026-12-01',
  privacy: 'We use your email to tell you when the tools you picked are available, and for nothing else unless you tick the box above.',
  optIn: { version: '2026-11-29', text: 'Email me SYNCRONICITY news, workshops and offers. I can unsubscribe at any time.' },
  mark: '<svg viewBox="0 0 92 80" aria-hidden="true"><path d="M0 0 46 27 0 54zM46 26l46 27-46 27z" fill="currentColor"/></svg>',
  thanks: "You're on the list.",
  thanksNote: "We'll write to {email} when it's ready.",
  fields: [WHICH, CONTACT],
  logic: { tools: [{ to: 'contact', toType: 'field', if: ALWAYS }] },
};
