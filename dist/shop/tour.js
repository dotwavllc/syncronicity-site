// Product tour demos on the shop page. Illustrations only: nothing here plays audio, reads files or talks to a server.
// Names, counts and lists come from the product manuals and the Product Suite cue lists (Notion, read 2026-12-01).
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const cueSets = {
    music: '1|1 BAR|2|2 BARS|3|3 BARS|4|4 BARS|5|6|7|8|8 BARS|A|ACAPELLA|ACOUSTIC|ALL|AND|B|BAND|BARS|BASS|BIG|BREAK|BREAKDOWN|BRIDGE|BUILD|C|CHOIR|CHORDS|CHORUS|CODA|CRASH|CUT|D|DOUBLE TIME|DOWN|DROP|DRUMS|E|ENCORE|ENDING|F|FADE|FILL|FULL BAND|G|GO|GUITAR|HALF TIME|HARMONIES|HATS|HITS|HOLD|HOOK|HORNS|IN|INSTRUMENTAL|INTERLUDE|INTRO|KEY CHANGE|KEYS|KICK|LAST TIME|LEAD|LINE|LOOP|NEXT|ON|ONLY|OPEN|OUT|OUTRO|PAD|PAUSE|PERCUSSION|PIANO|PICKUP|POST|PRE|PUSH|REPEAT|RIDE|RIFF|SECTION|SET|SHOW INTRO|SING|SLOW DOWN|SNARE|SOFT|SOLO|SPECIAL|SPEED UP|STOP|STRINGS|STRIPPED|SWELL|SYNTH|TAG|TEMPO CHANGE|TOMS|TOP|TRANSITION|TURNAROUND|UNISON|UP|VAMP|VERSE|VOCALS|WAIT|WATCH'.split('|'),
    stage: '1 MINUTE|2 MINUTES|3 MINUTES|4 MINUTES|5 MINUTES|5 SECONDS|10 MINUTES|10 SECONDS|15 MINUTES|15 SECONDS|20 MINUTES|25 MINUTES|30 MINUTES|30 SECONDS|45 MINUTES|45 SECONDS|60 MINUTES|ABORT|ALL CALL|ARMED|ARTIST|AUDIENCE|AUTOMATION|BACK|BACKSTAGE|BAND|BAND CALL|BLACKOUT|BLINDERS|BOWS|CAST|CATWALK|CAUTION|CENTER STAGE|CHECK|CLEAR|CO2|CONFETTI|CREW|CROSS|CURTAIN DOWN|CURTAIN UP|DANCERS|DISARMED|DOORS|DOWN STAGE|DRUMMER|ELEVATOR|FEATURE|FENCE|FLAMES|FLY RAIL|FOLLOW SPOT|FREEZE|FRONT OF HOUSE|GERBS|GOODNIGHT|GRID|HAVE A GOOD SHOW|HAZE|HOT|HOUSE LEFT|HOUSE LIGHTS|HOUSE RIGHT|IMAG|INTERMISSION|KABUKI|LASERS|LIFT|LIGHTS|LINE CHECK|MOVE|MUTE|OFF STAGE|ON STAGE|PLACES|PLAYER|PROPS|PYRO|QUICK CHANGE|READY|RISER|RUN|SAFE|SCREENS|SECURITY|SFX|SINGERS|SPARKS|SPLIT|STAGE|STAGE LEFT|STAGE RIGHT|STANDBY|STREAMERS|STROBES|TALENT|THRUST|TOP OF SHOW|TURNTABLE|UNMUTE|UP STAGE|VIDEO|WALK|WALK IN|WALK OUT|WALL|WARDROBE|WARNING|WASH|WATERFALL|WINGS'.split('|')
  };
  // Sound: one audio context and one volume for the cue and click previews.
  // Files in /shop/audio are short compressed copies of the product's own recordings.
  const audio = { ctx: null, out: null, vol: 0.8, muted: false, cache: new Map() };
  function ctx() {
    if (!audio.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audio.ctx = new AC(); audio.out = audio.ctx.createGain(); audio.out.connect(audio.ctx.destination); setVol();
    }
    if (audio.ctx.state === 'suspended') audio.ctx.resume();
    return audio.ctx;
  }
  function setVol() {
    if (audio.out) audio.out.gain.value = audio.muted ? 0 : audio.vol * audio.vol;
    $$('.tr-vol').forEach(v => {
      const m = $('button', v), r = $('input', v);
      m.setAttribute('aria-pressed', String(audio.muted)); m.textContent = audio.muted ? 'Muted' : 'Sound on';
      r.value = Math.round(audio.vol * 100);
    });
  }
  setVol();
  function load(path) {
    if (!audio.cache.has(path)) {
      audio.cache.set(path, fetch('/shop/audio/' + path).then(r => { if (!r.ok) throw new Error(path); return r.arrayBuffer(); })
        .then(d => new Promise((ok, no) => audio.ctx.decodeAudioData(d, ok, no))));
    }
    return audio.cache.get(path);
  }
  function fire(buf, when, gainDb) {
    const s = audio.ctx.createBufferSource(), g = audio.ctx.createGain();
    s.buffer = buf; g.gain.value = Math.pow(10, gainDb / 20); s.connect(g); g.connect(audio.out); s.start(when);
    return s;
  }
  const slug = t => t.toLowerCase().replace(/ /g, '-');
  // Runs once for the page, and again for each product opened over the page.
  function init(R) {
  const $ = (s, r = R) => r.querySelector(s);
  const $$ = (s, r = R) => [...r.querySelectorAll(s)];
  $$('.tr-vol').forEach(v => {
    $('button', v).addEventListener('click', () => { audio.muted = !audio.muted; setVol(); });
    $('input', v).addEventListener('input', e => { audio.vol = e.target.value / 100; audio.muted = false; setVol(); });
  });
  setVol();
  // ---------- 01 Set Architect ----------
  const steps = $$('#tour-architect .tr-step');
  const panes = $$('#tour-architect .tr-pane');
  const crumb = $('#sa-crumb');
  const crumbs = ['Edit template / Auto stem mapping', 'Build settings / Preflight'];
  function showStep(i) {
    steps.forEach((b, n) => b.setAttribute('aria-selected', String(n === i)));
    panes.forEach((p, n) => { p.hidden = n !== i; });
    if (crumb) crumb.textContent = crumbs[i];
    if (i === 0) drawMatches();
  }
  steps.forEach((b, i) => b.addEventListener('click', () => showStep(i)));
  $$('#tour-architect [data-next]').forEach(b => b.addEventListener('click', () => showStep(Number(b.dataset.next))));

  // Match
  const matches = [
    ['01 Kick.wav', 'KICK', '#b5654a'],
    ['04 Drums Hats.wav', 'HAT', '#b5654a', 'Rule: “hats” is more specific than “drums”'],
    ['07 Bass Synth.wav', 'SYNTHS/PADS/ARPS', '#8c8a3f', 'Rule: a bass synth is a synth, not the bass'],
    ['09 Piano.wav', 'KEYS/PIANO/ORGAN', '#8c8a3f'],
    ['12 BGVs.wav', 'BGVS', '#4c7f8a'],
    ['14 Riser.wav', null, '#7a62a0']
  ];
  const rows = $('#sa-rows');
  const approve = $('#sa-approve');
  const matchSay = $('#sa-match output');
  let riser = '';
  function drawMatches() {
    if (!rows) return;
    rows.textContent = '';
    matches.forEach(([file, dest, colour, note], i) => {
      const r = el('div', 'tr-row'); r.style.setProperty('--i', i);
      r.append(el('span', 'f tr-mono', file), el('span', 'a', '→'));
      const d = el('span', 'd');
      if (dest) {
        const pill = el('span', 'tr-dest', dest); pill.style.setProperty('--c', colour); d.append(pill);
        if (note) d.append(el('span', 'n', note));
      } else {
        const sel = el('select'); sel.setAttribute('aria-label', 'Destination for 14 Riser.wav');
        ['Choose a destination', 'SFX TONAL', 'SFX ATONAL', 'SFX IMPACTS'].forEach((t, n) => { const o = el('option', null, t); o.value = n ? t : ''; sel.append(o); });
        sel.value = riser;
        sel.addEventListener('change', () => { riser = sel.value; matchState(); });
        d.append(sel, el('span', 'n', 'No sure match. Your call.'));
      }
      r.append(d); rows.append(r);
    });
    matchState();
  }
  function matchState() {
    approve.disabled = !riser;
    matchSay.textContent = riser
      ? `6 of 6 stems have a destination. Riser goes to ${riser}.`
      : '5 of 6 stems matched by filename. One needs you before the next step.';
  }
  if (approve) approve.addEventListener('click', () => showStep(1));

  // Build
  const confs = $$('#sa-build .tr-conf');
  const build = $('#sa-go');
  const buildSay = $('#sa-build output');
  function buildState() {
    const left = confs.filter(c => c.getAttribute('aria-pressed') !== 'true').length;
    build.disabled = left > 0;
    if (left) buildSay.textContent = `Confirm ${left === 3 ? 'tempo, key and time signature' : left + ' more'} before the build.`;
    else if (!build.dataset.done) buildSay.textContent = 'Ready to build.';
  }
  confs.forEach(c => c.addEventListener('click', () => {
    const on = c.getAttribute('aria-pressed') !== 'true';
    c.setAttribute('aria-pressed', String(on));
    $('i', c).textContent = on ? 'Confirmed' : 'Tap to confirm';
    delete build.dataset.done; build.textContent = 'Build the set';
    buildState();
  }));
  if (build) build.addEventListener('click', () => {
    build.dataset.done = '1'; build.textContent = 'Built';
    buildSay.textContent = 'Set built. Open it in Live and you are ready to rehearse.';
  });
  if (build) { showStep(0); buildState(); }

  // ---------- 02 Core template ----------
  const groups = [
    { n: 'MUSIC', c: '#b5654a', at: [0], t: 'Delivered music stems', p: 'One track for each kind of stem. When a delivery has several of the same kind, add another track with the same name.',
      tags: ['2TRACK', 'KICK', 'SNARE', 'CLAP', 'TOM', 'HAT', 'CYMB', 'PERC', 'LOOPS/KIT', 'DRUMS TO RESTEM', '808', 'BASS', 'KEYS/PIANO/ORGAN', 'SYNTHS/PADS/ARPS', 'HITS/STABS/HORNS', 'GUITARS ELEC', 'GUITARS ACO', 'STRINGS/ORCH', 'SFX TONAL', 'SFX ATONAL', 'SFX IMPACTS'] },
    { n: 'VOCALS', c: '#4c7f8a', at: [0], t: 'Vocal stems', p: 'Background vocals, ad-libs and choir stay on their own tracks and meet at one shared bus. Lead doubles and the full lead reference are kept apart so they never stack by accident.',
      tags: ['VOX FX', 'BGVS', 'ADLIBS', 'CHOIR/GANG', 'GUEST LEADS', 'LEAD DOUBLES', 'LEAD REF FULL'] },
    { n: '@ ADD PROD', c: '#8c8a3f', at: [0], t: 'Additional production', p: 'Anything you add for the show lives here, apart from what the artist delivered, and still feeds the matching musical bus.', tags: [] },
    { n: 'BAND PARTS / MIXES', c: '#5d8a4c', at: [0, 1], t: 'Parts the band will play', p: 'When a musician is playing a part that is in the stems, it moves here instead of being muted somewhere you will forget. The same area makes a practice mix for each player.',
      tags: ['DRUMS', 'BASS', 'KEYS', 'GUITAR', 'OTHER', 'BGV'] },
    { n: '~ BUSES', c: '#D2A641', at: [1], t: 'Buses', p: 'Tracks sum into buses before they leave the computer. 808 and bass, keys and synths, electric and acoustic guitars each have their own. To change the output layout you reroute a few buses, not every stem.',
      tags: ['~BGVS/CHOIR/ADLIBS'] },
    { n: '* OUTPUTS', c: '#c9c9c9', at: [2, 3], t: 'Physical outputs', p: 'The last stop before your interface. The session comes in 4, 8, 12, 16, 24 and 32 channel sizes; only these outputs and the buses feeding them change.', tags: [] },
    { n: 'CLICK + CUES', c: '#a05f7a', at: [0, 1], t: 'Click and spoken cues', p: 'Separate click paths for the artist and the band, music cues for the players, and a stage and crew cue bus of their own.',
      tags: ['CLICK RACK', 'MUSIC CUE RACK', 'STAGE CUE RACK'] },
    { n: 'RETURNS', c: '#7a62a0', at: [1], t: 'Monitor and reference mixes', p: 'Each return is named for what is in it: with or without outputs 1–2, band click or artist click, the full lead or the lead doubles. Pick the one that fits the ears or the bounce.', tags: [] },
    { n: 'NAV', c: '#5f73a0', at: [], t: 'Finding your place', p: 'Arrangement markers with song and section names, a bar visualizer, a bar counter that includes the count-off, plus a set ID and notes for telling shows apart.', tags: [] },
    { n: 'MIDI AUTOMATION', c: '#5f73a0', at: [], t: 'Tuning and program changes', p: 'Tracks ready for Auto-Tune automation, target notes and program changes 1–128, and stop clips that reach Live over the Mac’s IAC bus.',
      tags: ['TUNE CLIPS', 'TARGET NOTES', 'PROGRAM CHANGE', 'STOP'] },
    { n: 'CHECKS', c: '#8a8a8a', at: [], t: 'Before doors', p: 'Tune-check patterns that move every mapped Auto-Tune setting so you can watch it respond, and a printed tone track for the rig.', tags: [] },
    { n: 'REFS + TIMECODE', c: '#8a8a8a', at: [], t: 'References and timecode', p: 'Reference tracks to compare against your stem mix, and a timecode and mix group for the bounces that lighting, video and content ask for.', tags: [] },
    { n: 'GRAVEYARD', c: '#5a5a5a', at: [], t: 'Not in tonight’s show', p: 'Older and half-finished songs, kept out of the way of the approved show.', tags: [] }
  ];
  const tracks = $('#ct-tracks');
  const detail = $('#ct-detail');
  const path = $$('#ct-path div');
  function showGroup(i) {
    const g = groups[i];
    $$('button', tracks).forEach((b, n) => b.setAttribute('aria-selected', String(n === i)));
    path.forEach((d, n) => d.classList.toggle('on', g.at.includes(n)));
    detail.textContent = '';
    detail.append(el('h3', null, g.t), el('p', null, g.p));
    if (g.tags.length) {
      const box = el('div', 'tr-tags');
      g.tags.forEach((t, n) => { const s = el('span', null, t); s.style.setProperty('--i', n); box.append(s); });
      detail.append(box);
    }
  }
  if (tracks) {
    groups.forEach((g, i) => {
      const li = el('li'); const b = el('button', null, g.n); b.type = 'button'; b.style.setProperty('--c', g.c);
      b.addEventListener('click', () => showGroup(i)); li.append(b); tracks.append(li);
    });
    showGroup(0);
  }


  // ---------- Master Template: follow a stem ----------
  // Track and bus names from the Master Template Manual (Notion, 2026-12-11). Outputs shown for the 8-channel size.
  const flow = $('#flow');
  if (flow) {
    const stems = [
      { f: '07 Bass Synth.wav', t: 'SYNTHS/PADS/ARPS', b: '~KEYS/SYNTHS', o: '* MUSIC L/R', n: 'A bass synth lands with the synths, not on the bass track.' },
      { f: '05 808.wav', t: '808', b: '~808/BASS', o: '* MUSIC L/R', n: '808 and bass share a bus, so they move together.' },
      { f: '12 BGVs.wav', t: 'BGVS', b: '~BGVS/CHOIR/ADLIBS', o: '* VOCALS L/R', n: 'BGVs, choir and ad-libs keep their own tracks and meet on one bus.' },
      { f: '10 Gtr Acoustic.wav', t: 'GUITARS ACO', b: '~GUITARS', o: '* MUSIC L/R', n: 'Electric and acoustic guitars sum together before they leave.' },
      { f: 'Our extra riser.wav', t: '@ SFX TONAL', b: '~SFX', o: '* MUSIC L/R', n: 'What you add for the show sits on @ tracks but feeds the same buses.' },
      { f: 'Song 2TRACK.wav', t: '2TRACK', b: '~2TRACK', o: '* TRACKS L/R', n: 'The full stereo track has its own bus and its own pair.' }
    ];
    const pick = $('#flow-pick'), cells = $$('#flow-path [data-k]'), note = $('#flow-note');
    let timers = [];
    function show(i) {
      const s = stems[i];
      $$('button', pick).forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
      timers.forEach(clearTimeout); timers = [];
      cells.forEach((c, n) => {
        c.classList.remove('on');
        $('b', c).textContent = s[c.dataset.k];
        timers.push(setTimeout(() => c.classList.add('on'), 140 * n));
      });
      note.textContent = s.n;
    }
    stems.forEach((s, i) => { const b = el('button', null, s.t.replace('@ ', '')); b.type = 'button'; b.addEventListener('click', () => show(i)); pick.append(b); });
    show(0);
  }

  const cueBox = $('#cue-list');
  if (cueBox) {
    const heard = {
      music: ['INTRO', 'VERSE', 'CHORUS', 'BRIDGE', 'LAST TIME', 'VAMP'],
      stage: ['STANDBY', '30 SECONDS', 'PLACES', 'BLACKOUT', 'PYRO', 'HAVE A GOOD SHOW']
    };
    const state = { set: cueBox.dataset.set || 'music', voice: '1', cue: '' };
    const count = $('#cue-count');
    const names = { music: 'Music Cue Rack', stage: 'Stage Cue Rack' };
    let playing = null;
    function playCue() {
      if (!state.cue || !ctx()) return;
      const cue = state.cue, voice = state.voice;
      load(`${state.set}/${slug(cue)}-v${voice}.mp3`).then(buf => {
        if (cue !== state.cue || voice !== state.voice) return;
        if (playing) { try { playing.stop(); } catch (e) {} }
        playing = fire(buf, 0, 0);
      }).catch(() => { count.textContent = 'That preview did not load. Try again.'; });
    }
    function drawCues() {
      cueBox.textContent = '';
      heard[state.set].forEach(c => {
        const b = el('button', 'play', c); b.type = 'button';
        b.setAttribute('aria-pressed', String(state.cue === c)); b.setAttribute('aria-label', `Play ${c}`);
        b.addEventListener('click', () => { state.cue = c; drawCues(); playCue(); });
        cueBox.append(b);
      });
      count.textContent = `6 of ${cueSets[state.set].length} cues`;
      const all = $('#cue-all');
      if (all && !all.childElementCount) cueSets[state.set].forEach((c, n) => { const t = el('span', null, c); t.style.setProperty('--i', n % 24); all.append(t); });
    }
    $$('[data-cueset]').forEach(b => b.addEventListener('click', () => {
      state.set = b.dataset.cueset; state.cue = '';
      if (playing) { try { playing.stop(); } catch (e) {} }
      $$('[data-cueset]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      const open = $('#cue-open'); if (open) open.href = `/shop/${slug(names[state.set])}/`;
      $('#cue-notify').dataset.notify = slug(names[state.set]);
      drawCues();
    }));
    $$('[data-voice]').forEach(b => b.addEventListener('click', () => {
      state.voice = b.dataset.voice;
      $$('[data-voice]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      drawCues(); playCue();
    }));
    drawCues();
  }

  // Click Rack: plays the chosen sound, high sample on the downbeat and low on the rest, as the rack does.
  const beats = $('#click-beats');
  if (beats) {
    const sounds = ['STICK', 'BEEP', 'WOOD', 'RIM', 'DIGITAL'];
    const go = $('#click-play'), bank = $('#click-sounds');
    const cells = $$('i', beats);
    const acc = { hi: 2, lo: -1 };
    const db = v => `${v > 0 ? '+' : ''}${v} dB`;
    const pick = { value: 'STICK' };
    sounds.forEach(s => {
      const b = el('button', null, s.charAt(0) + s.slice(1).toLowerCase()); b.type = 'button'; b.setAttribute('aria-pressed', String(s === pick.value));
      b.addEventListener('click', () => {
        pick.value = s; $$('button', bank).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        if (audio.ctx) pair().then(p => { bufs = p; }).catch(() => {});
        if (!timer) start();
      });
      bank.append(b);
    });
    $$('.tr-fader input[data-accent]').forEach(inp => {
      const out = inp.parentElement.querySelector('output');
      const set = () => { acc[inp.dataset.accent] = Number(inp.value); beats.style.setProperty('--' + inp.dataset.accent, inp.value); out.textContent = db(acc[inp.dataset.accent]); };
      inp.addEventListener('input', set); set();
    });
    let timer = null, next = 0, beat = 0, bufs = null, marks = [];
    const pair = () => Promise.all([load(`click/${slug(pick.value)}-hi.mp3`), load(`click/${slug(pick.value)}-lo.mp3`)]);
    function tick() {
      while (next < audio.ctx.currentTime + 0.12) {
        const n = beat % 8, hi = n % 4 === 0;
        if (bufs) fire(hi ? bufs[0] : bufs[1], next, hi ? acc.hi : acc.lo);
        marks.push(setTimeout(() => cells.forEach((c, k) => c.classList.toggle('now', k === n)), Math.max(0, (next - audio.ctx.currentTime) * 1000)));
        next += 0.5; beat++;
      }
    }
    function stop() {
      clearInterval(timer); timer = null; marks.forEach(clearTimeout); marks = [];
      cells.forEach(c => c.classList.remove('now'));
      go.textContent = 'Play click'; go.setAttribute('aria-pressed', 'false');
    }
    function start() {
      if (!ctx()) return;
      go.textContent = 'Stop'; go.setAttribute('aria-pressed', 'true');
      pair().then(b => {
        bufs = b;
        if (go.getAttribute('aria-pressed') !== 'true' || timer) return;
        next = audio.ctx.currentTime + 0.06; beat = 0; tick(); timer = setInterval(tick, 25);
      }).catch(() => { stop(); go.textContent = 'Could not load. Try again'; });
    }
    go.addEventListener('click', () => (timer || go.getAttribute('aria-pressed') === 'true' ? stop() : start()));
    document.addEventListener('visibilitychange', () => { if (document.hidden && timer) stop(); });
  }

  // ---------- Master Template output sizes ----------
  // 4 and 8 channel layouts: AJ, 2026-12-11. Larger layouts are listed before launch.
  const sizeBox = $('#mt-sizes');
  if (sizeBox) {
    const outs = $('#mt-outs'), say = $('#mt-say');
    const sizes = {
      4: { o: ['TRACKS L', 'TRACKS R', 'CLICK', 'TIMECODE'], s: 'The whole show on one stereo pair, plus click and timecode. For fly dates and small rigs.' },
      8: { o: ['TRACKS L', 'TRACKS R', 'MUSIC L', 'MUSIC R', 'VOCALS L', 'VOCALS R', 'CLICK', 'TIMECODE'], s: 'Tracks, music and vocals on their own pairs, so front of house can ride the vocals.' },
      12: { o: [], s: 'Layout listed here before launch.' },
      16: { o: [], s: 'Layout listed here before launch.' },
      24: { o: [], s: 'Kicks get their own pair, and snares and percussion share another. Full layout listed here before launch.' },
      32: { o: [], s: 'Layout listed here before launch.' }
    };
    function showSize(n) {
      $$('button', sizeBox).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.size === String(n))));
      const z = sizes[n]; outs.textContent = '';
      for (let i = 0; i < n; i++) {
        const c = el('span', z.o[i] ? 'named' : null); c.style.setProperty('--i', i);
        c.append(el('b', null, String(i + 1)), el('small', null, z.o[i] || ''));
        outs.append(c);
      }
      outs.dataset.n = n;
      say.textContent = `${n} outputs. ${z.s}`;
    }
    Object.keys(sizes).forEach(n => {
      const b = el('button', null, `${n} ch`); b.type = 'button'; b.dataset.size = n;
      b.addEventListener('click', () => showSize(Number(n))); sizeBox.append(b);
    });
    showSize(8);
  }

  }
  init(document);
  window.syncroInit = init;
  // ---------- Links into the product list and the notify form ----------
  const notify = $('#notify'), slot = $('#notify-form');
  function openNotify(choice) {
    if (!notify) return;
    const d = $('#dialog'); if (d && d.open) d.close();
    slot.textContent = '';
    const f = document.createElement('web-form');
    f.setAttribute('form', 'notify'); f.setAttribute('sticky-actions', '');
    f.setAttribute('endpoint', 'https://syncro-forms.aj-261.workers.dev/api/forms/notify');
    f.setAttribute('turnstile-sitekey', '0x4AAAAAAGZG9A0hUsbRPNxm'); if (choice) f.setAttribute('preselect', choice);
    slot.append(f); notify.showModal();
  }
  if (notify) $('.close', notify).addEventListener('click', () => notify.close());
  document.addEventListener('click', e => {
    const ask = e.target.closest('[data-notify]');
    if (ask) { openNotify(ask.dataset.notify); return; }
    const open = e.target.closest('[data-product]');
    if (open && typeof openProduct === 'function') {
      const p = products.find(x => x.name === open.dataset.product);
      if (p) openProduct(p);
      return;
    }
    const jump = e.target.closest('[data-show]');
    if (jump) {
      const f = document.querySelector(`.filter[data-filter="${jump.dataset.show}"]`);
      if (f) f.click();
      document.querySelector('#tools').scrollIntoView({ behavior: 'instant' });
    }
  });

  // Page index: mark the section in view
  const links = $$('.tr-nav a');
  if ('IntersectionObserver' in window && links.length) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(a => { const t = document.querySelector(a.getAttribute('href')); if (t) io.observe(t); });
  }
})();