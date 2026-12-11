// Copy of mac-studio-local-ai/server/dashboard_web/ltc.js (the master, tested by server/test_ltc.py). Edit there, then copy here.
'use strict';
// LTC (SMPTE 12M linear timecode) as a WAV file, made in the browser (AJ, 2026-12-10). Nothing is stored on a server:
// every file is built on request from start, length, frame rate, sample rate, bit depth and level. Standalone on purpose
// (no dashboard code), so the same file can later serve a free download page on the SYNCRONICITY website.
// Also loads in Node (module.exports), which is how test_ltc.py checks it against a separate decoder.
(function (root) {
  // Frame rates: labels count `fps` frames a second; real time is num/den frames a second.
  const RATES = {
    '23.976': {label: '23.976', fps: 24, num: 24000, den: 1001, drop: false},
    '24':     {label: '24',     fps: 24, num: 24,    den: 1,    drop: false},
    '25':     {label: '25',     fps: 25, num: 25,    den: 1,    drop: false},
    '29.97df':{label: '29.97 drop', fps: 30, num: 30000, den: 1001, drop: true},
    '29.97':  {label: '29.97 non-drop', fps: 30, num: 30000, den: 1001, drop: false},
    '30':     {label: '30',     fps: 30, num: 30,    den: 1,    drop: false},
  };
  const WAV_LIMIT = 0xFFFFFFFF;   // a WAV's size fields are 32-bit
  const MAX_HOURS = 3;            // longest file offered (AJ, 2026-12-10): shows use one file an hour; phones handle this size
  const RISE = 50e-6;             // edge rise time in seconds (SMPTE 12M: 40 ± 10 µs between 10 and 90 %)

  const perDay = r => r.drop ? 24 * 6 * 17982 : 24 * 3600 * r.fps;

  // "01:00:00:00" (or ;  .  - _ and runs of digits) to [h, m, s, f]; null if it is not a valid address at this rate.
  function parse(text, r) {
    const digits = String(text).trim().split(/[:;.\-_ ]+/).filter(Boolean);
    let parts;
    if (digits.length === 4) parts = digits.map(Number);
    else if (digits.length === 1 && /^\d{8}$/.test(digits[0])) parts = digits[0].match(/../g).map(Number);
    else return null;
    const [h, m, s, f] = parts;
    if (parts.some(n => !Number.isInteger(n)) || h > 23 || m > 59 || s > 59 || f >= r.fps) return null;
    if (r.drop && s === 0 && f < 2 && m % 10 !== 0) return null;   // these addresses do not exist in drop frame
    return parts;
  }
  // Address to a frame count from 00:00:00:00, and back.
  function toCount([h, m, s, f], r) {
    const n = ((h * 3600 + m * 60 + s) * r.fps) + f;
    if (!r.drop) return n;
    const minutes = h * 60 + m;
    return n - 2 * (minutes - Math.floor(minutes / 10));
  }
  function fromCount(n, r) {
    n = ((n % perDay(r)) + perDay(r)) % perDay(r);
    if (r.drop) {
      const tens = Math.floor(n / 17982), rest = n % 17982;
      n += 18 * tens + (rest > 1 ? 2 * Math.floor((rest - 2) / 1798) : 0);
    }
    const f = n % r.fps, secs = Math.floor(n / r.fps);
    return [Math.floor(secs / 3600), Math.floor(secs / 60) % 60, secs % 60, f];
  }
  const show = (a, r) => a.map(n => String(n).padStart(2, '0')).join(':').replace(/:(\d\d)$/, (r && r.drop ? ';' : ':') + '$1');

  // The 80 bits of one frame, bit 0 first.
  function frameBits([h, m, s, f], r) {
    const b = new Uint8Array(80);
    const put = (at, width, value) => { for (let i = 0; i < width; i++) b[at + i] = (value >> i) & 1; };
    put(0, 4, f % 10); put(8, 2, Math.floor(f / 10)); b[10] = r.drop ? 1 : 0;
    put(16, 4, s % 10); put(24, 3, Math.floor(s / 10));
    put(32, 4, m % 10); put(40, 3, Math.floor(m / 10));
    put(48, 4, h % 10); put(56, 2, Math.floor(h / 10));
    put(64, 16, 0xBFFC);   // sync word 0011 1111 1111 1101, read from bit 64
    const polarity = r.fps === 25 ? 59 : 27;   // so that every frame starts with the same edge
    let ones = 0; for (let i = 0; i < 80; i++) ones += b[i];
    b[polarity] = ones % 2;
    return b;
  }

  // Everything about a file before it is made. opts: start, rate (a RATES key), frames or seconds or end, sampleRate, bits, dbfs.
  function plan(opts) {
    const r = RATES[opts.rate];
    if (!r) throw new Error('Pick a frame rate.');
    const start = parse(opts.start, r);
    if (!start) throw new Error(`The start is not a timecode address at ${r.label}` + (r.drop ? ' (in drop frame, frames 00 and 01 are skipped at each minute except every tenth).' : '.'));
    let frames;
    if (opts.end != null && opts.end !== '') {
      const end = parse(opts.end, r);
      if (!end) throw new Error(`The end is not a timecode address at ${r.label}.`);
      frames = ((toCount(end, r) - toCount(start, r)) % perDay(r) + perDay(r)) % perDay(r);   // across midnight too
    } else if (opts.frames != null) frames = Math.round(opts.frames);
    else {
      // A length is timecode time: the file ends at start + length on the clock, as an end address would.
      const secs = Math.round(Number(opts.seconds));
      if (!(secs >= 0)) throw new Error('Give a length in hours, minutes and seconds.');
      const [h, m, s, f] = start, total = h * 3600 + m * 60 + s + secs;
      let end = [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60, f];
      let count = toCount([end[0] % 24, end[1], end[2], f], r);
      if (r.drop && end[2] === 0 && f < 2 && end[1] % 10 !== 0) count = toCount([end[0] % 24, end[1], 0, 2], r);   // a skipped address: the next one
      frames = count - toCount(start, r) + perDay(r) * Math.floor(end[0] / 24);
    }
    if (!(frames >= 1)) throw new Error('The length is zero: give a length, or an end after the start.');
    const sampleRate = Number(opts.sampleRate), bits = Number(opts.bits), dbfs = Number(opts.dbfs);
    if (![44100, 48000, 88200, 96000].includes(sampleRate)) throw new Error('Sample rate must be 44.1, 48, 88.2 or 96 kHz.');
    if (![16, 24].includes(bits)) throw new Error('Bit depth must be 16 or 24.');
    if (!(dbfs <= 0 && dbfs >= -40)) throw new Error('Level must be between -40 and 0 dBFS.');
    if (frames / r.fps > MAX_HOURS * 3600) throw new Error(`The longest file is ${MAX_HOURS} hours. For a longer show, make one file per hour or per set.`);
    const samples = Math.round(frames * sampleRate * r.den / r.num);   // whole file, rounded once, so nothing drifts
    const bytes = 44 + samples * bits / 8;
    if (bytes > WAV_LIMIT) {
      const most = Math.floor((WAV_LIMIT - 44) / (bits / 8) / sampleRate);
      throw new Error(`Too long for one WAV file (4 GB limit): at ${sampleRate / 1000} kHz ${bits}-bit the most is ${Math.floor(most / 3600)} h ${Math.floor(most / 60) % 60} min.`);
    }
    const last = fromCount(toCount(start, r) + frames - 1, r);
    return {rate: r, rateKey: opts.rate, start, frames, sampleRate, bits, dbfs, samples, bytes, seconds: samples / sampleRate, last,
            name: fileName(start, frames, r, opts.rate, sampleRate, bits)};
  }
  // House style, like the team's LTC folder: LTC_01_00_00_00__10mins_30.wav, plus the sample rate and depth.
  function fileName(start, frames, r, key, sampleRate, bits) {
    // The length on the timecode clock: whole seconds when the end address has the start's frame number.
    const end = fromCount(toCount(start, r) + frames, r), clock = a => a[0] * 3600 + a[1] * 60 + a[2];
    let t = (clock(end) - clock(start) + 86400) % 86400 || (frames ? 86400 : 0);
    const skipped = r.drop && end[2] === 0 && end[3] === 2 && start[3] < 2;   // ended on the address after a skipped one
    const whole = end[3] === start[3] || skipped;
    const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, s = t % 60;
    const len = !whole ? `${frames}fr` : [h && `${h}hr`, m && `${m}mins`, s && `${s}secs`].filter(Boolean).join('');
    const rate = key.replace('.', '-').replace('df', 'DF').replace(/^29-97$/, '29-97ND');
    return `LTC_${start.map(n => String(n).padStart(2, '0')).join('_')}__${len}_${rate}_${sampleRate / 1000}k_${bits}bit.wav`;
  }

  function header(p) {
    const h = new DataView(new ArrayBuffer(44)), word = (at, s) => { for (let i = 0; i < 4; i++) h.setUint8(at + i, s.charCodeAt(i)); };
    const data = p.samples * p.bits / 8, block = p.bits / 8;
    word(0, 'RIFF'); h.setUint32(4, 36 + data, true); word(8, 'WAVE');
    word(12, 'fmt '); h.setUint32(16, 16, true); h.setUint16(20, 1, true); h.setUint16(22, 1, true);
    h.setUint32(24, p.sampleRate, true); h.setUint32(28, p.sampleRate * block, true); h.setUint16(32, block, true); h.setUint16(34, p.bits, true);
    word(36, 'data'); h.setUint32(40, data, true);
    return new Uint8Array(h.buffer);
  }

  // Makes the audio a piece at a time: next() gives the next bytes (header first), or null at the end.
  function writer(p, chunkFrames = 300) {
    const r = p.rate, block = p.bits / 8;
    const step = p.sampleRate * r.den / r.num / 160;          // samples per half bit
    const ramp = Math.max(1, RISE * p.sampleRate * 1.25);     // edge width in samples (10–90 % is 0.8 of it)
    const peak = Math.pow(10, p.dbfs / 20) * (p.bits === 16 ? 32767 : 8388607);
    const first = toCount(p.start, r);
    let frame = 0, n = 0, level = -1, sentHeader = false, buf = null, at = 0;
    const put = v => {
      const x = Math.round(v * peak);
      buf[at] = x & 255; buf[at + 1] = (x >> 8) & 255; if (block === 3) buf[at + 2] = (x >> 16) & 255;
      at += block; n++;
    };
    // Write every sample before an edge at position e (in samples), the edge itself shaped as a raised cosine.
    function edge(e, to) {
      const from = level, a = e - ramp / 2, z = Math.min(e + ramp / 2, p.samples);
      while (n < a && n < p.samples) put(from);
      while (n < z) { const t = (n - a) / ramp; put(from + (to - from) * (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, t)))) / 2); }
      level = to;
    }
    return {
      done: () => n >= p.samples && sentHeader,
      progress: () => n / p.samples,
      next() {
        if (!sentHeader) { sentHeader = true; return header(p); }
        if (n >= p.samples) return null;
        const until = Math.min(p.frames, frame + chunkFrames);
        const most = Math.ceil(((until - frame) * 160 + 4) * step + ramp + 4);   // plus the gap left by the last piece
        buf = new Uint8Array(Math.min(most, p.samples - n) * block); at = 0;
        for (; frame < until; frame++) {
          const bits = frameBits(fromCount(first + frame, r), r), base = frame * 160;
          for (let i = 0; i < 80; i++) {
            edge((base + 2 * i) * step, -level);                    // every bit starts with an edge
            if (bits[i]) edge((base + 2 * i + 1) * step, -level);   // a 1 has another in the middle
          }
        }
        if (frame >= p.frames) while (n < p.samples) put(level);   // hold the last half bit to the end of the file
        return buf.subarray(0, at);
      },
    };
  }

  const api = {RATES, parse, toCount, fromCount, show, frameBits, plan, writer, header, WAV_LIMIT, MAX_HOURS};
  if (typeof module === 'object' && module.exports) module.exports = api; else root.LTC = api;
})(typeof self !== 'undefined' ? self : this);
