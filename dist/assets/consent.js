// Analytics and ad cookies load only after the visitor accepts. Nothing from Google Analytics or Meta is
// requested before that. A browser privacy signal (Global Privacy Control or Do Not Track) counts as "decline".
(() => {
  const GA_ID = 'G-LPDKV5MCJB';
  const PIXEL_ID = '1731521704208345';
  const KEY = 'syncro-consent';
  const signal = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const write = value => { try { localStorage.setItem(KEY, value); } catch {} };
  let loaded = false;

  const script = src => {
    const s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  };

  function load() {
    if (loaded || signal) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('set', 'developer_id.dZjQwMz', true);
    window.gtag('config', GA_ID);
    script(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);

    const fbq = window.fbq = function () {
      fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
    };
    window._fbq = fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
    script('https://connect.facebook.net/en_US/fbevents.js');
  }

  function clearCookies() {
    const parts = location.hostname.split('.');
    const domains = ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)];  // browsers ignore the ones that don't apply
    document.cookie.split(';').map(c => c.split('=')[0].trim())
      .filter(name => /^(_ga|_gid|_fbp|_fbc)/.test(name))
      .forEach(name => {
        for (const domain of domains)
          document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
      });
  }

  const el = (tag, style, text) => {
    const node = document.createElement(tag);
    node.style.cssText = style;
    if (text) node.textContent = text;
    return node;
  };

  const FONT = 'font:14px/1.5 area-normal,Arial,sans-serif';
  const BUTTON = `${FONT};cursor:pointer;min-width:112px;padding:10px 18px;background:#fff;color:#111;border:1px solid #fff`;
  let banner = null;

  function close() {
    if (banner) banner.remove();
    banner = null;
  }

  function choose(value) {
    const before = read();
    write(value);
    close();
    if (value === 'yes') return load();
    clearCookies();
    if (before === 'yes' || loaded) location.reload();  // stop scripts that are already running
  }

  function ask() {
    close();
    banner = el('div', `position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:640px;margin:0 auto;padding:18px;background:#111;color:#eee;border:1px solid #555;${FONT}`);
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie choice');
    const words = el('p', 'margin:0 0 12px', signal
      ? 'Your browser sends a privacy signal, so analytics and advertising cookies stay off. '
      : 'May we use cookies from Google Analytics and Meta to measure visits and our ads? ');
    const link = el('a', 'color:#D2A641;text-decoration:underline', 'Privacy');
    link.href = '/privacy/';
    words.appendChild(link);
    const row = el('div', 'display:flex;gap:10px;flex-wrap:wrap');
    const buttons = signal ? [['Close', close]] : [['Accept', () => choose('yes')], ['Decline', () => choose('no')]];
    for (const [label, action] of buttons) {
      const button = el('button', BUTTON, label);
      button.type = 'button';
      button.onclick = action;
      row.appendChild(button);
    }
    banner.append(words, row);
    document.body.appendChild(banner);
  }

  function footer() {
    const bar = el('div', `display:flex;gap:20px;justify-content:center;padding:14px;background:#111;position:relative;z-index:1;${FONT}`);
    const privacy = el('a', 'color:#ccc;text-decoration:underline', 'Privacy');
    privacy.href = '/privacy/';
    const settings = el('button', `${FONT};background:none;border:0;padding:0;color:#ccc;text-decoration:underline;cursor:pointer`, 'Cookie settings');
    settings.type = 'button';
    settings.onclick = ask;
    const linked = document.querySelector('a[href="/privacy/"], a[href="/privacy"]');  // the page's own footer may have one
    bar.append(...(linked ? [settings] : [privacy, settings]));
    document.body.appendChild(bar);
  }

  function start() {
    footer();
    if (signal) return clearCookies();
    if (read() === 'yes') load();
    else if (read() !== 'no') ask();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
