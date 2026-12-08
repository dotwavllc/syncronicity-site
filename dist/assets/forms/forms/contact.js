// SYNCRONICITY contact form. Started from the live Typeform (sJPN3D9t, copied 2026-11-28),
// then shortened on 2026-12-01 (AJ approved all eight changes):
//   1. each follow-up is asked only for the role or system that was picked
//   2. training no longer needs a résumé
//   3. no loop back: the gear branch has no "None" answer
//   4. company, "100% confirmed?" and "how did you find us?" are optional
//   5. no welcome screen, no "almost wrapped up" and no statement-only screens
//   6. date pickers (with "Not sure yet"), first and last day together, rent/buy as buttons
//   7. the rigs and studio pages preselect their service
//   8. drafts kept 7 days, and anonymous per-screen counts (see README)
// Also from before: the résumé question accepts a PDF, and an optional email sign-up box.
//
// Questions are listed in the order they can appear. A question's `when` says who sees it;
// the rules at the bottom are worked out from that, so the page and the server agree.
import { OTHER } from '../rules.js';

const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const choices = (ref, labels) => labels.map(label => ({ ref: `${ref}:${slug(label)}`, label }));
const pick = (ref, title, labels, extra = {}) => ({ ref, type: 'multiple_choice', title, required: true, choices: choices(ref, labels), ...extra });
const text = (ref, title, extra = {}) => ({ ref, type: 'long_text', title, required: true, ...extra });
const day = (ref, title, extra = {}) => ({ ref, type: 'date', title, required: true, flexible: true, ...extra });

const is = (q, label) => {
  const choice = q.choices.find(c => c.label === label);
  if (!choice) throw new Error(`"${label}" is not a choice of ${q.ref}`);
  return { op: 'is', vars: [{ type: 'field', value: q.ref }, { type: 'choice', value: choice.ref }] };
};
const isOther = q => ({ op: 'is', vars: [{ type: 'field', value: q.ref }, { type: 'choice', value: OTHER }] });
const any = (...vars) => ({ op: 'or', vars });
const all = (...vars) => ({ op: 'and', vars });
const ALWAYS = { op: 'always' };

const HOW = pick('how', 'How can we help?', ['Engineer services', 'Gear rentals and builds', 'Studio booking', 'Consultation/training', 'Work for SYNCRONICITY'], { other: true });

const ROLES = pick('roles', 'What roles are needed?', ['Playback engineer', 'Musical director', 'Producer/Mixer', 'FOH', 'Monitors', 'Backline tech'], { multiple: true });
const MANY = pick('many-engineers', 'Select the desired option regarding multiple engineers.', ['I need multiple engineers', 'I do not need multiple engineers'], { type: 'dropdown' });
const ENGINEER = { ref: 'engineer', type: 'inline_group', title: 'Tell us about your engineer needs.', fields: [ROLES, MANY] };

// Engineers can come with a rig or alone; the gear branch has no "None".
const GEAR_WITH_ENGINEER = pick('gear-needs', 'What are your gear needs?', ['Rig rental services', 'System design and build services', 'None, engineering services only']);
const GEAR_ONLY = pick('gear-kind', 'What are your gear needs?', ['Rig rental services', 'System design and build services']);

const ENG_FIRST = day('engineer-first', 'First day the engineer is needed');
const ENG_LAST = day('engineer-last', 'Last day the engineer is needed', { notBefore: 'engineer-first' });
const ENGINEER_DATES = { ref: 'engineer-dates', type: 'inline_group', layout: 'row', title: 'When do you need the engineer?', description: 'Pick the dates, or tick Not sure yet.', fields: [ENG_FIRST, ENG_LAST] };

const RIG_FIRST = day('rig-first', 'First day the rig is needed');
const RIG_LAST = day('rig-last', 'Last day the rig is needed', { notBefore: 'rig-first' });
const RIG_DATES = { ref: 'rig-dates', type: 'inline_group', layout: 'row', title: 'When do you need the rig?', description: 'Pick the dates, or tick Not sure yet.', fields: [RIG_FIRST, RIG_LAST] };
const BUILD_DATE = day('build-first', 'What is the first date the rig is needed?');

const SYSTEM = pick('system', 'What type of system do you need?', ['Playback', 'Autotune/VFX', 'Recording', 'MIDI Instruments', 'Wireless IEMs', 'Wireless Mics', 'Fly console package', 'Computer(s) (playback/recording)', 'Teleprompters'], { multiple: true });
const BUDGET = pick('budget', 'Select which best describes your needs', ['I need a budget friendly, modest channel count, analog rig', 'I need a robust, high channel count, analog/digital rig']);
const INSTRUMENTS = text('instruments', 'What instrument(s) are going to be played?', { description: 'Please also share any details regarding connectivity and/or backline.' });
const EXISTING = text('existing-package', 'Please share any details about your existing audio package, show concept, I/O, and operator/engineer.');
const COMPUTERS = pick('computers', 'Do you need to rent or buy the computer(s)?', ['Rent', 'Buy', 'Not sure yet']);
const OWN = pick('own-engineer', 'Do you have your own engineer to operate this system?', ['Yes', 'No']);

const ENG_FIRST_2 = day('engineer-first-2', 'First day the engineer is needed', { prefill: 'rig-first' });
const ENG_LAST_2 = day('engineer-last-2', 'Last day the engineer is needed', { notBefore: 'engineer-first-2', prefill: 'rig-last' });
const ENGINEER_DATES_2 = { ref: 'engineer-dates-2', type: 'inline_group', layout: 'row', title: 'When do you need the engineer?', description: 'We filled in the rig dates. Change them if the engineer needs different days.', fields: [ENG_FIRST_2, ENG_LAST_2] };

const SESSION = pick('playback-session', 'Is there a playback session built?', ["Yes, and it's built inside of Ableton Live", 'No, we need one built from scratch', 'No, we need one converted from a different DAW (other than Ableton Live)']);
const BACKLINE = text('backline-overview', 'Please give us a general overview of the gear and stage responsibilities');
const AUDIO = text('audio-package', 'Please share any details about the audio package including the consoles, show files, monitoring, staging, patch and I/O lists, etc.');
const DIRECTION = text('musical-direction', "*SYNCRONICITY specializes in offering Musical Direction services such as show programming, band/team leadership, rehearsing, audio/mix oversight for live, studio, broadcast, and beyond.*\n\nWe're excited to work together! Please tell us more about your project.");
const PRODUCER = text('producer-mixer', "*At SYNCRONICITY, we are comprised of and connected to many talented music producers, engineers, mixers, sound designers, and beyond. *\n\nWe'd love to help make your project amazing. Tell us more about it.");

const STUDIO_FIRST = day('studio-first', 'First day you need the studio');
const STUDIO_LAST = day('studio-last', 'Last day, if you need more than one', { required: false, flexible: false, notBefore: 'studio-first' });
const STUDIO_DATES = { ref: 'studio-dates', type: 'inline_group', layout: 'row', title: 'Tell us about your desired studio date(s)', description: "Dates are subject to the studio's availability.", fields: [STUDIO_FIRST, STUDIO_LAST] };
const STUDIO_GEAR = text('studio-gear', "What gear needs do you have? Let us know if there's anything you want to use in particular or if there's anything you'd like us to source.", { required: false, description: 'Feel free to review our *[gear list](https://brickhousehollywood.carrd.co/)*.' });

const KIND = pick('consult-or-training', 'Are you interested in consultation or training?', ['Consultation', 'Training']);
const CONSULT = text('consultation', 'What kind of consultation are you looking for?', { description: '*From guiding high-level productions to advising independent artists, we offer creative and technical consultation on all things music and audio.*\n\nPlease let us know all possible details and information to help us understand how we can help you.' });
const AREAS = "Whether you are an experienced pro, or need more training, let us know what areas are relevant and what services you'd like to offer. ";
const TRAINING = text('training', AREAS, { description: 'Examples include playback engineering, musical direction, rig building/design, tour etiquette, etc.' });
const WORK = text('work-areas', AREAS, { description: '*We are always accepting resumés for experienced playback engineers, mix engineers, backline technicians, and similar roles.*\n\nPlease note that we generally don\'t work with individuals who are just starting, nor those without a referral or recommendation. If you\'d like to explore training with us instead, use Back and choose "Consultation/training".\n\nExamples include playback engineering, musical direction, rig building/design, tour etiquette, etc.' });
const RESUME = { ref: 'resume', type: 'website', title: 'Please share your latest résumé', required: true, upload: true, description: 'Attach a PDF (10 MB or less) or paste a link.' };

const OTHER_TELL = text('tell-us-more', 'Please tell us more.', { required: false });
const CONFIRMED = text('confirmed', 'Is this information 100% confirmed on your end or are you waiting on any details? And are there any other details we should know?', { required: false, description: 'If waiting for confirmation, please clarify.' });

const CONTACT = {
  ref: 'contact', type: 'contact_info', layout: 'row', title: 'Please enter your contact information so we can get back to you.',
  description: "Instead of a company, you can put the artist you're representing. Or if not applicable or non-disclosed, please share some general information about who you are.",
  fields: [
    { ref: 'first-name', type: 'short_text', title: 'First name', required: true },
    { ref: 'last-name', type: 'short_text', title: 'Last name', required: true },
    { ref: 'phone', type: 'phone_number', title: 'Phone number', required: false },
    { ref: 'email', type: 'email', title: 'Email', required: true },
    { ref: 'company', type: 'short_text', title: 'Company', required: false },
  ],
};
const FOUND = pick('found-us', 'How did you find us?', ['Google', 'Instagram'], { required: false, other: true, description: 'If from a referral, please select "Other" and write their name.' });

// Who sees what.
const ENG = is(HOW, 'Engineer services');
const GEAR = is(HOW, 'Gear rentals and builds');
const STUDIO = is(HOW, 'Studio booking');
const CONSULTING = is(HOW, 'Consultation/training');
const WORKING = is(HOW, 'Work for SYNCRONICITY');
const RENT = any(all(ENG, is(GEAR_WITH_ENGINEER, 'Rig rental services')), all(GEAR, is(GEAR_ONLY, 'Rig rental services')));
const BUILD = any(all(ENG, is(GEAR_WITH_ENGINEER, 'System design and build services')), all(GEAR, is(GEAR_ONLY, 'System design and build services')));
const HAS_SYSTEM = any(RENT, BUILD);
const systems = (...labels) => all(HAS_SYSTEM, any(...labels.map(label => is(SYSTEM, label))));

const steps = [
  [HOW, ALWAYS],
  [ENGINEER, ENG],
  [GEAR_WITH_ENGINEER, ENG],
  [GEAR_ONLY, GEAR],
  [ENGINEER_DATES, all(ENG, is(GEAR_WITH_ENGINEER, 'None, engineering services only'))],
  [RIG_DATES, RENT],
  [BUILD_DATE, BUILD],
  [SYSTEM, HAS_SYSTEM],
  [BUDGET, systems('Playback', 'Autotune/VFX', 'Recording')],
  [INSTRUMENTS, systems('MIDI Instruments')],
  [EXISTING, systems('Wireless IEMs', 'Wireless Mics', 'Fly console package')],
  [COMPUTERS, systems('Computer(s) (playback/recording)')],
  [OWN, GEAR],
  [ENGINEER_DATES_2, any(all(ENG, HAS_SYSTEM), all(GEAR, is(OWN, 'No')))],
  [SESSION, any(all(ENG, is(ROLES, 'Playback engineer')), systems('Playback'))],
  [BACKLINE, all(ENG, is(ROLES, 'Backline tech'))],
  [AUDIO, all(ENG, any(is(ROLES, 'FOH'), is(ROLES, 'Monitors')))],
  [DIRECTION, all(ENG, is(ROLES, 'Musical director'))],
  [PRODUCER, all(ENG, is(ROLES, 'Producer/Mixer'))],
  [STUDIO_DATES, STUDIO],
  [STUDIO_GEAR, STUDIO],
  [KIND, CONSULTING],
  [CONSULT, all(CONSULTING, is(KIND, 'Consultation'))],
  [TRAINING, all(CONSULTING, is(KIND, 'Training'))],
  [WORK, WORKING],
  [RESUME, WORKING],
  [OTHER_TELL, isOther(HOW)],
  [CONFIRMED, any(ENG, GEAR, STUDIO, isOther(HOW))],
  [CONTACT, ALWAYS],
  [FOUND, ALWAYS],
];

// From each question, the first later question whose `when` is true comes next.
const logic = {};
steps.forEach(([field], i) => {
  const rules = [];
  for (const [next, when] of steps.slice(i + 1)) {
    rules.push({ to: next.ref, toType: 'field', if: when });
    if (when === ALWAYS) break;
  }
  if (rules.length) logic[field.ref] = rules;
});

export default {
  // Bump when the questions change so an old saved draft is not reused.
  version: '2026-12-01',
  // The sign-up wording is recorded with each yes: change its version when the words change.
  privacy: 'We use these details to reply to your inquiry.',
  optIn: { version: '2026-11-29', text: 'Email me SYNCRONICITY news, workshops and offers. I can unsubscribe at any time.' },
  mark: '<svg viewBox="0 0 92 80" aria-hidden="true"><path d="M0 0 46 27 0 54zM46 26l46 27-46 27z" fill="currentColor"/></svg>',
  // Pages that start with a service already chosen (the visitor can still change it).
  pageHints: { '/rigs': GEAR.vars[1].value, '/studio': STUDIO.vars[1].value },
  thanks: 'We got your message. Thanks!',
  thanksNote: "We'll get back to you at {email} as soon as possible.",
  fields: steps.map(([field]) => field),
  logic,
};
