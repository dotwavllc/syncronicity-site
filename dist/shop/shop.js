// Renders the product cards and the product dialog from products.js
function openProduct(p){const img=document.querySelector('#modalimage');img.hidden=!p.image;if(p.image){img.src=p.image;img.alt=p.imageAlt||p.name}else{img.removeAttribute('src');img.alt=''};document.querySelector('#modaltype').textContent=p.label;document.querySelector('#modaltitle').textContent=p.name;document.querySelector('#modaldesc').textContent=p.description;document.querySelector('#modalprice').textContent=p.price;const nb=document.querySelector('#modalnotify');nb.hidden=!p.slug;nb.dataset.notify=p.slug||'';document.querySelector('#modalformat').textContent=p.format||p.label;for(const [id,key] of [['availability','availability'],['compat','compat'],['included','included'],['delivery','delivery'],['license','license']])document.querySelector('#modal'+id).textContent=p[key]||'To be confirmed';document.querySelector('#dialog').showModal()}

const grid=document.querySelector('#boxgrid');
const SUB={'set-architect':'Playback stem mapper and set builder','advanced-template':'Full playback session for Ableton Live','music-cue-rack':'Spoken cues for the band','stage-cue-rack':'Spoken cues for stage and crew','click-rack':'Selectable click sounds','tune-clip-collection':'Auto-Tune automation clips','bus-line-collection':'Line-count and bus cues','set-architect-advanced-template':'Set Architect plus Master Template'};
// Shop home: the laptop showcases (.sc, data-type) and the free-tool band follow the filter; the boxes are a quiet grid of their own.
function render(filter='all'){
  document.querySelectorAll('.sc,#bundle,#ltc').forEach(s=>{s.hidden=!(filter==='all'||s.dataset.type===filter)});const bxs=document.querySelector('#boxes');if(bxs)bxs.hidden=!(filter==='all'||filter==='asset');
  if(!grid)return;
  grid.innerHTML='';
  products.filter(p=>p.type==='asset').sort((x,y)=>(y.slug==='tune-clip-collection')-(x.slug==='tune-clip-collection')).forEach(p=>{
    const c=document.createElement('article');c.className='bx'+(p.slug==='tune-clip-collection'?' bx-feat':'');
    const art=p.image?`<div class="bx-art"><img src="${p.image}" alt="${p.imageAlt||p.name}" loading="lazy"></div>`:`<div class="bx-art bx-plain" aria-hidden="true"><strong>${p.name}</strong></div>`;
    c.innerHTML=`${art}<h3>${p.name}</h3><p class="bx-sub">${SUB[p.slug]||''}</p><p class="bx-meta">${p.label} · ${p.price}</p><div class="bx-acts">${p.page?`<a class="tr-link" href="${p.page}">${p.cta||'Full details'}</a>`:'<button class="more" type="button">Details</button>'}${p.slug?`<button class="tr-link" type="button" data-notify="${p.slug}">Notify me</button>`:''}</div>`;
    if(c.classList.contains('bx-feat')){c.querySelector('h3').insertAdjacentHTML('beforebegin','<p class="bx-bold">A full suite of ready-made clips to automate your Auto-Tune, whether VST or UAD.</p>');c.querySelector('.bx-meta').insertAdjacentHTML('afterend','<p class="bx-desc">Never manually make a MIDI clip again. Pairs with the Master Template or any session you already have.</p>')}
    if(p.name==='Master Template'){const w=document.createElement('div');w.className='bx-in';w.innerHTML='<div class="bx-in-row">'+products.filter(q=>q.type==='asset'&&q.image).map(q=>`<img src="${q.image}" alt="${q.name}" title="${q.name}" loading="lazy">`).join('')+'</div><p>Comes loaded with both Cue Racks, Click Rack, Tune Clips and Bus Line clips.</p>';c.appendChild(w)}
    c.querySelector('button.more')?.addEventListener('click',()=>openProduct(p));grid.appendChild(c)})}
render();
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false')});b.classList.add('active');b.setAttribute('aria-pressed','true');render(b.dataset.filter)}));
document.querySelector('#dialog .close')?.addEventListener('click',()=>document.querySelector('#dialog').close());

// Product pages: facts come from the same catalog as the cards
(() => {
  const p = products.find(x => x.page === location.pathname);
  if (p) document.querySelectorAll('[data-fact]').forEach(n => { n.textContent = p[n.dataset.fact]; });
})();

// Phone menu, as on the live site
(() => {
  const button = document.querySelector('.burger');
  const menu = document.querySelector('.mobile-menu');
  if (!button || !menu) return;
  const header = document.querySelector('.site-header');
  function toggle(open) {
    if (open) menu.style.top = `${Math.max(0, header.getBoundingClientRect().bottom)}px`;
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  button.addEventListener('click', () => toggle(menu.hidden));
  menu.addEventListener('click', e => { if (e.target.closest('a')) toggle(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { toggle(false); button.focus(); } });
  matchMedia('(min-width: 800px)').addEventListener('change', e => { if (e.matches) toggle(false); });
})();

// Full details open over the page you are on (AJ, 2026-12-11). On the Shop page, a product's own page loads into a
// panel over it; a click outside the panel, Esc, the close button or Back returns to the Shop. Direct links still work.
(() => {
  if (!document.body.classList.contains('shop-home') || !window.fetch || !window.DOMParser) return;
  const home = location.pathname;
  const pages = new Set(products.filter(p => p.page && p.type !== 'free').map(p => p.page));
  const dlg = document.createElement('dialog');
  dlg.className = 'takeover'; dlg.setAttribute('aria-label', 'Product details');
  dlg.innerHTML = '<div class="takeover-panel"><button class="takeover-close" type="button" aria-label="Close details">×</button><main class="takeover-body pp"></main></div>';
  document.body.append(dlg);
  const body = dlg.querySelector('.takeover-body');
  const cache = new Map();
  const homeTitle = document.title;
  let pushed = false;

  function quiet() {
    body.querySelectorAll('#click-play[aria-pressed="true"]').forEach(b => b.click());
  }
  async function open(path, push) {
    let html = cache.get(path);
    try {
      if (!html) { const r = await fetch(path); if (!r.ok) throw 0; html = await r.text(); cache.set(path, html); }
    } catch (e) { location.href = path; return; }
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const main = doc.querySelector('main');
    if (!main) { location.href = path; return; }
    quiet();
    body.innerHTML = main.innerHTML;
    const p = products.find(x => x.page === path);
    if (p) body.querySelectorAll('[data-fact]').forEach(n => { n.textContent = p[n.dataset.fact] || ''; });
    body.querySelectorAll('.pp-back').forEach(a => { a.textContent = '← Back to the shop'; });
    if (window.syncroInit) window.syncroInit(body);
    document.title = doc.title;
    if (push) {
      // One history entry for the whole visit to the panel, so Back always returns to the Shop.
      if (dlg.open && pushed) history.replaceState({ takeover: path }, '', path);
      else { history.pushState({ takeover: path }, '', path); pushed = true; }
    }
    if (!dlg.open) dlg.showModal();
    dlg.querySelector('.takeover-panel').scrollTop = 0;
    dlg.scrollTop = 0;
  }
  function close() {
    if (!dlg.open) return;
    quiet(); dlg.close();
  }
  dlg.addEventListener('close', () => {
    document.title = homeTitle;
    if (location.pathname !== home) { if (pushed) { pushed = false; history.back(); } else history.replaceState(null, '', home); }
  });
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('.takeover-close') || e.target.closest('.pp-back')) { e.preventDefault(); close(); }
  });
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.closest('.pp-back')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !pages.has(url.pathname)) return;
    e.preventDefault();
    open(url.pathname, true);
  });
  window.addEventListener('popstate', () => {
    if (pages.has(location.pathname)) { pushed = false; open(location.pathname, false); }
    else if (dlg.open) { pushed = false; quiet(); dlg.close(); }
  });
})();
