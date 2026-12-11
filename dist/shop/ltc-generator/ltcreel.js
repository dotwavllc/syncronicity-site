// Copy of mac-studio-local-ai/server/dashboard_web/ltcreel.js (the master, tested by server/test_ltc.py). Edit there, then copy here.
'use strict';
// Slot-machine reels for a timecode address (LTC Generator, AJ 2026-12-10). Four reels (hours, minutes, seconds, frames)
// that roll to their value. Each reel is a numeric text box (a spinbutton): type the digits (two fill a reel and move on, so
// 01000000 typed from the first reel sets 01:00:00:00), arrow keys, Page Up/Down by 10, the mouse wheel, dragging, or its
// own up and down buttons. Paste a whole address anywhere on the reels. The value lives in a plain
// input (kept in the form, hidden), and every change fires 'input' on it so the page reacts as if it were typed.
// Standalone, like ltc.js, so it can move to the website with it.
(function (root) {
  const NAMES = ['Hours', 'Minutes', 'Seconds', 'Frames'], SHORT = ['HRS', 'MIN', 'SEC', 'FRM'];
  const COPIES = 3;   // the strip holds the numbers three times, so a roll past the end keeps rolling, then snaps back
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const two = n => String(n).padStart(2, '0');

  function make(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) { if (k === 'text') n.textContent = v; else n.setAttribute(k, v); }
    n.append(...kids.filter(Boolean));
    return n;
  }

  // input: the hidden field holding "HH:MM:SS:FF"; label: what the reels are, for screen readers ("Start").
  function reels(input, label) {
    const box = make('div', {class: 'slot', role: 'group', 'aria-label': label + ' timecode'});
    const marks = [];
    let max = [23, 59, 59, 29], value = [0, 0, 0, 0], frameSep = ':';
    const CHEVRON = d => `<svg viewBox="0 0 20 12" aria-hidden="true" focusable="false"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;
    const parts = NAMES.map((name, i) => {
      const what = `${label} ${name.toLowerCase()}`;
      const strip = make('div', {class: 'slot-strip', 'aria-hidden': 'true'});
      // The reel is a real text box, so a phone shows its number pad; its own text is hidden behind the rolling strip.
      const field = make('input', {class: 'slot-field-input', type: 'text', inputmode: 'numeric', autocomplete: 'off', spellcheck: 'false',
                                   enterkeyhint: i < 3 ? 'next' : 'done', role: 'spinbutton', 'aria-label': what});
      const win = make('div', {class: 'slot-window'}, strip, field);
      const up = make('button', {type: 'button', class: 'slot-step', tabindex: '-1', 'aria-label': `${what} up`});
      const down = make('button', {type: 'button', class: 'slot-step', tabindex: '-1', 'aria-label': `${what} down`});
      up.innerHTML = CHEVRON('M2 10 L10 2 L18 10'); down.innerHTML = CHEVRON('M2 2 L10 10 L18 2');
      const reel = make('div', {class: 'slot-reel'}, up, win, down, make('span', {class: 'slot-name', 'aria-hidden': 'true', text: SHORT[i]}));
      box.append(reel);
      if (i < 3) { const sep = make('span', {class: 'slot-sep', 'aria-hidden': 'true', text: ':'}); marks.push(sep); box.append(sep); }
      return {strip, win, field, up, down, pos: 0, typed: '', typedAt: 0};
    });

    function fill(i) {   // the numbers on reel i, three times over
      const p = parts[i], count = max[i] + 1;
      p.strip.replaceChildren(...Array.from({length: count * COPIES}, (_, k) => make('span', {text: two(k % count)})));
      p.pos = count + value[i];
      place(i, false);
    }
    function place(i, roll) {
      const p = parts[i];
      p.strip.style.transition = roll && !still() ? '' : 'none';
      p.strip.style.transform = `translateY(calc(${-p.pos} * var(--slot-cell) + var(--slot-peek)))`;
      p.field.setAttribute('aria-valuenow', value[i]); p.field.setAttribute('aria-valuemin', 0); p.field.setAttribute('aria-valuemax', max[i]);
      p.field.setAttribute('aria-valuetext', two(value[i]));
    }
    // After a roll ends outside the middle copy, jump back into it without animating; nothing visible changes.
    parts.forEach((p, i) => p.strip.addEventListener('transitionend', () => {
      const count = max[i] + 1, home = count + value[i];
      if (p.pos !== home) { p.pos = home; place(i, false); }
    }));

    function publish() {
      input.value = value.slice(0, 3).map(two).join(':') + frameSep + two(value[3]);
      input.dispatchEvent(new Event('input', {bubbles: true}));
    }
    function step(i, by) {   // roll by a number of steps, wrapping around
      const count = max[i] + 1;
      value[i] = ((value[i] + by) % count + count) % count;
      parts[i].pos += by;
      if (parts[i].pos < count / 2 || parts[i].pos > count * COPIES - count / 2) parts[i].pos = count + value[i];   // far off: re-centre
      place(i, true); publish();
    }
    function setAll(next, roll = true) {   // every reel rolls forward to its new number, like a slot machine
      next.forEach((v, i) => {
        const count = max[i] + 1, p = parts[i];
        v = Math.min(Math.max(0, v | 0), max[i]);
        const ahead = ((v - value[i]) % count + count) % count;
        value[i] = v;
        p.pos = roll && ahead && p.pos + ahead < count * COPIES ? p.pos + ahead : count + v;
        place(i, roll && ahead > 0);
      });
    }

    // A typed digit: two fill a reel (a pause of 1.5 s starts over), then the next reel takes the typing.
    // Returns the reel the next digit goes to.
    function typeDigit(i, d) {
      const p = parts[i], now = Date.now();
      p.typed = now - p.typedAt < 1500 ? (p.typed + d).slice(-2) : d; p.typedAt = now;
      step(i, Math.min(+p.typed, max[i]) - value[i]);
      if (p.typed.length < 2) return i;
      p.typed = '';
      if (i < 3) { parts[i + 1].field.focus(); return i + 1; }
      p.field.blur(); return -1;
    }

    parts.forEach((p, i) => {
      p.up.addEventListener('click', () => step(i, 1));
      p.down.addEventListener('click', () => step(i, -1));
      p.field.addEventListener('focus', () => { p.typed = ''; p.win.classList.add('typing'); });
      p.field.addEventListener('blur', () => p.win.classList.remove('typing'));
      p.field.addEventListener('keydown', e => {
        const keys = {ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10};
        if (e.key in keys) { e.preventDefault(); step(i, keys[e.key]); return; }
        if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); step(i, (e.key === 'Home' ? 0 : max[i]) - value[i]); return; }
        if ((e.key === 'ArrowRight' || e.key === ':' || e.key === ';' || e.key === '.') && i < 3) { e.preventDefault(); parts[i + 1].field.focus(); return; }
        if ((e.key === 'ArrowLeft' || e.key === 'Backspace') && i > 0 && !p.typed) { e.preventDefault(); parts[i - 1].field.focus(); return; }
        if (e.key === 'Enter') { e.preventDefault(); if (i < 3) parts[i + 1].field.focus(); else p.field.blur(); return; }
        if (/^\d$/.test(e.key)) { e.preventDefault(); typeDigit(i, e.key); }
      });
      // Phones may not report the key: take what landed in the box, then empty it.
      p.field.addEventListener('input', () => {
        const digits = p.field.value.replace(/\D/g, ''); p.field.value = '';
        let at = i;
        for (const d of digits) { if (at < 0) break; at = typeDigit(at, d); }
      });
      p.win.addEventListener('wheel', e => {
        e.preventDefault();
        p.wheel = (p.wheel || 0) + e.deltaY;
        while (Math.abs(p.wheel) >= 90) { step(i, p.wheel > 0 ? 1 : -1); p.wheel -= Math.sign(p.wheel) * 90; }
      }, {passive: false});
      // Drag a reel up or down (one cell of travel is one step); a tap without a drag opens it for typing.
      p.win.addEventListener('pointerdown', e => {
        if (e.button) return;
        e.preventDefault();
        p.win.setPointerCapture(e.pointerId);
        let last = e.clientY, moved = false;
        const cell = p.strip.firstChild ? p.strip.firstChild.getBoundingClientRect().height : 50;
        const move = ev => { const d = ev.clientY - last; if (Math.abs(d) >= cell * 0.6) { moved = true; step(i, d < 0 ? 1 : -1); last = ev.clientY; } };
        const end = ev => {
          p.win.removeEventListener('pointermove', move); p.win.removeEventListener('pointerup', end); p.win.removeEventListener('pointercancel', end);
          if (!moved && ev.type === 'pointerup') p.field.focus();
        };
        p.win.addEventListener('pointermove', move); p.win.addEventListener('pointerup', end); p.win.addEventListener('pointercancel', end);
      });
    });
    box.addEventListener('paste', e => {
      const digits = (e.clipboardData.getData('text').match(/\d+/g) || []);
      const four = digits.length === 4 ? digits.map(Number) : digits.length === 1 && digits[0].length === 8 ? digits[0].match(/../g).map(Number) : null;
      if (four) { e.preventDefault(); setAll(four); publish(); }
    });

    input.after(box);
    const read = () => (input.value.match(/\d+/g) || []).slice(0, 4).map(Number);
    const api = {
      // fps: frames a second of the rate; drop: whether the last separator is ';'
      rate(fps, drop) {
        frameSep = drop ? ';' : ':'; marks[2].textContent = frameSep;
        if (max[3] !== fps - 1) { max[3] = fps - 1; value[3] = Math.min(value[3], max[3]); fill(3); publish(); }
      },
      set(text, roll = true) { input.value = text; const v = read(); if (v.length === 4) { setAll(v, roll); publish(); } },
      invalid(bad) { box.classList.toggle('bad', !!bad); },
      element: box,
    };
    const start = read();
    value = start.length === 4 ? start : [0, 0, 0, 0];
    for (let i = 0; i < 4; i++) fill(i);
    return api;
  }

  root.LTCReels = reels;
})(typeof self !== 'undefined' ? self : this);
