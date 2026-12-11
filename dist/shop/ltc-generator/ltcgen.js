// Copy of mac-studio-local-ai/server/dashboard_web/ltcgen.js (the master, tested by server/test_ltc.py). Edit there, then copy here.
'use strict';
// LTC Generator page: the form around ltc.js. The file is made here, in pieces, and saved as a download.
(function () {
  const $ = id => document.getElementById(id), L = window.LTC;
  const KEEP = 'syncro-ltc-choices';
  let working = null;

  for (const [key, r] of Object.entries(L.RATES)) $('rate').append(new Option(r.label + ' fps', key));
  $('rate').value = '30';   // the house default (Input lists and timecode procedure)
  try { const kept = JSON.parse(localStorage.getItem(KEEP)) || {};
    for (const [id, v] of Object.entries(kept)) if ($(id) && id !== 'until') $(id).value = v;
    if (kept.until) document.querySelector(`input[name=until][value=${kept.until === 'end' ? 'end' : 'length'}]`).checked = true;
  } catch {}

  // Start and end are slot reels over hidden inputs (ltcreel.js).
  const reel = {start: window.LTCReels($('start'), 'Start'), end: window.LTCReels($('end'), 'End')};
  document.getElementById('start-label').after(reel.start.element);

  const until = () => document.querySelector('input[name=until]:checked').value;
  function choices() {
    const o = {start: $('start').value, rate: $('rate').value, sampleRate: +$('sr').value, bits: +$('bits').value, dbfs: +$('level').value};
    if (until() === 'end') o.end = $('end').value;
    else o.seconds = (+$('hours').value || 0) * 3600 + (+$('minutes').value || 0) * 60 + (+$('seconds').value || 0);
    return o;
  }
  const mb = b => b >= 1e9 ? (b / 1e9).toFixed(2) + ' GB' : b >= 1e6 ? (b / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1e3)) + ' KB';
  function clock(s) {
    const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, sec = s % 60;
    return (h ? h + ' h ' : '') + (h || m ? m + ' min ' : '') + (Number.isInteger(sec) ? sec : sec.toFixed(3)) + ' s';
  }

  // Check the choices and show what the file will be; returns the plan, or null with the reason on screen.
  function check() {
    const endMode = until() === 'end';
    $('length-row').hidden = endMode; $('end-row').hidden = !endMode;
    const keep = {start: $('start').value, rate: $('rate').value, until: until(), end: $('end').value, hours: $('hours').value,
                  minutes: $('minutes').value, seconds: $('seconds').value, sr: $('sr').value, bits: $('bits').value, level: $('level').value};
    try { localStorage.setItem(KEEP, JSON.stringify(keep)); } catch {}
    const r = L.RATES[$('rate').value];
    reel.start.rate(r.fps, r.drop); reel.end.rate(r.fps, r.drop);
    let p = null, why = '';
    try { p = L.plan(choices()); } catch (e) { why = e.message; }
    reel.start.invalid(!!why && /start/i.test(why)); reel.end.invalid(!!why && /\bend\b/i.test(why));
    $('problem').hidden = !why; $('problem').textContent = why;
    $('make').disabled = !p || !!working;
    if (!p) { for (const id of ['runs', 'real', 'size', 'name']) $(id).textContent = '—'; return null; }
    $('runs').textContent = `${L.show(p.start, p.rate)} to ${L.show(p.last, p.rate)} (${p.frames.toLocaleString()} frames)`;
    $('real').textContent = clock(Math.round(p.seconds * 1000) / 1000);
    $('size').textContent = mb(p.bytes) + (p.bytes > 1.5e9 ? ' — large: a phone may run out of memory' : '');
    $('name').textContent = p.name;
    return p;
  }

  const pause = () => new Promise(done => setTimeout(done, 0));
  async function download(e) {
    e.preventDefault();
    const p = check(); if (!p || working) return;
    working = {cancelled: false};
    $('make').disabled = true; $('make').textContent = 'Making the file…';
    $('stop').hidden = false; $('progress').hidden = false;
    const parts = [], w = L.writer(p, Math.max(60, Math.round(p.rate.fps * 20)));
    let shown = 0;
    try {
      for (let b; (b = w.next()); ) {
        parts.push(b.slice());   // its own copy: the writer reuses nothing, but a Blob part must not change
        if (working.cancelled) throw new Error('cancelled');
        if (performance.now() - shown > 80) { shown = performance.now(); const f = w.progress(); $('bar').value = f; $('pct').textContent = Math.floor(f * 100) + ' %'; await pause(); }
      }
      const url = URL.createObjectURL(new Blob(parts, {type: 'audio/wav'}));
      parts.length = 0;
      const a = Object.assign(document.createElement('a'), {href: url, download: p.name});
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
      $('bar').value = 1; $('pct').textContent = 'Saved';
    } catch (err) {
      $('pct').textContent = err.message === 'cancelled' ? 'Cancelled' : 'Failed';
      if (err.message !== 'cancelled') { $('problem').hidden = false; $('problem').textContent = 'The file could not be made: ' + err.message + '. A shorter file, or 16-bit, needs less memory.'; }
    } finally {
      working = null; $('stop').hidden = true; $('make').textContent = 'Download WAV';
      setTimeout(() => { if (!working) $('progress').hidden = true; }, 2500);
      if (!$('problem').textContent.startsWith('The file')) check(); else $('make').disabled = false;
    }
  }


  $('form').addEventListener('input', check);
  $('form').addEventListener('change', check);
  $('form').addEventListener('submit', download);
  $('stop').addEventListener('click', () => { if (working) working.cancelled = true; });
  check();
})();
