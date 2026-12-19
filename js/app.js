/* ==========================================================================
   OUR 2026 — app.js
   Reads window.COUPLE (data/couple.js) and builds every chapter.
   No dependencies. Each chapter is a small function, so one failing
   chapter can never take the rest of the page down.
   ========================================================================== */
(function () {
  'use strict';
  const D = window.COUPLE;
  if (!D) { document.body.textContent = 'Missing data/couple.js'; document.body.classList.remove('is-locked'); return; }

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const pd = s => new Date(s + 'T00:00:00');
  const fmt = s => pd(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const fmtShort = s => pd(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const A = D.couple.a.name, B = D.couple.b.name;
  const list = k => Array.isArray(D[k]) ? D[k] : [];
  const memories = list('memories').slice().sort((x, y) => x.date.localeCompare(y.date));
  const YEAR = memories.length ? pd(memories[0].date).getFullYear() : 2026;
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('[' + name + ']', e); } };
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('is-on'), 3200); };

  function seen(el, fn) {
    if (!el) return;
    if (!('IntersectionObserver' in window)) return fn();
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: .25 });
    io.observe(el);
  }
  function countUp(el, to, dur = 1600) {
    if (reduce) { el.textContent = to.toLocaleString('en-IN'); return; }
    const t0 = performance.now();
    (function tick(t) {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e).toLocaleString('en-IN');
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  /* ---------- generated placeholder "film stills" (used until real photos are added) ---------- */
  const PAL = [['#2b1466', '#ff7fb0', '#ffd0a8'], ['#0f2a6b', '#6aa8ff', '#ffe0f0'], ['#10304f', '#38c9a8', '#ffe9b8'], ['#3a1a7a', '#c3a6ff', '#ffc0dc'], ['#4a1250', '#ff6f9c', '#ffd3a0'], ['#0b3a52', '#7fd6e6', '#d9c4ff']];
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { let a = seed; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const phCache = {};
  function ph(seed) {
    if (phCache[seed]) return phCache[seed];
    const h = hash(String(seed)), r = rng(h), p = PAL[h % PAL.length];
    const sx = 140 + r() * 520, sy = 260 + r() * 320, y1 = 640 + r() * 120, y2 = 780 + r() * 90;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice"><defs>
<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset=".62" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[2]}"/></linearGradient>
<radialGradient id="s"><stop offset="0" stop-color="#fff2d2" stop-opacity=".95"/><stop offset=".25" stop-color="${p[2]}" stop-opacity=".55"/><stop offset="1" stop-color="${p[2]}" stop-opacity="0"/></radialGradient>
<filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${h % 99}"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 .95 0 0 0 0 .9 0 0 0 .11 0"/></filter></defs>
<rect width="800" height="1000" fill="url(#g)"/><circle cx="${sx}" cy="${sy}" r="300" fill="url(#s)"/><circle cx="${sx}" cy="${sy}" r="${48 + r() * 24}" fill="#fff4dc" opacity=".92"/>
<path d="M0 ${y1} Q200 ${y1 - 90} 420 ${y1 - 10} T800 ${y1 - 40} V1000 H0Z" fill="${p[0]}" opacity=".5"/>
<path d="M0 ${y2} Q260 ${y2 - 80} 480 ${y2 - 5} T800 ${y2 - 30} V1000 H0Z" fill="${p[0]}" opacity=".85"/>
<rect width="800" height="1000" filter="url(#n)"/></svg>`;
    return phCache[seed] = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }
  function photo(src, seed, alt) {
    return `<div class="photo"><img src="${esc(src || ph(seed))}" data-seed="${esc(seed)}" alt="${esc(alt || '')}" loading="lazy" decoding="async"></div>`;
  }
  // a broken or missing image file never shows a broken icon
  document.addEventListener('error', e => {
    const i = e.target;
    if (i.tagName === 'IMG' && i.dataset.seed && !i.dataset.fb) { i.dataset.fb = 1; i.src = ph(i.dataset.seed); }
  }, true);

  /* ---------- dialogs ---------- */
  function openDlg(d) { if (!d.open) d.showModal(); document.body.classList.add('is-modal'); }
  $$('dialog').forEach(d => {
    d.addEventListener('close', () => { if (!$('dialog[open]')) document.body.classList.remove('is-modal'); });
    d.addEventListener('click', e => { if (e.target === d || e.target.classList.contains('lb__img')) d.close(); });
  });
  const closeBtn = '<button class="dlg__x" data-close aria-label="Close">&times;</button>';
  document.addEventListener('click', e => { const c = e.target.closest('[data-close]'); if (c) c.closest('dialog').close(); });

  /* ---------- meta / theme ---------- */
  document.title = D.site.title;
  $('meta[name=description]').content = D.site.description;
  $('meta[property="og:title"]').content = D.site.title;
  $('meta[property="og:description"]').content = D.site.description;
  const qTheme = new URLSearchParams(location.search).get('theme');
  function setTheme(t) { document.documentElement.dataset.theme = t; const m = $('meta[name=theme-color]'); m.content = getComputedStyle(document.documentElement).getPropertyValue('--c-night').trim() || '#cfe3ff'; $$('.themer button').forEach(b => b.classList.toggle('is-on', b.dataset.t === t)); }
  document.documentElement.dataset.theme = ['bloom', 'ocean', 'twilight'].includes(qTheme) ? qTheme : D.site.theme;

  /* ==========================================================================
     Chapter 1 — opening
     ========================================================================== */
  let dustCtl;
  safe('intro', () => {
    $('#introKicker').textContent = D.intro.kicker;
    $('#introNames').innerHTML = `<span class="ln">${esc(A)}</span><span class="ln amp" aria-hidden="true">&amp;</span><span class="ln">${esc(B)}</span>`;
    $('#introNames').setAttribute('aria-label', A + ' and ' + B);
    $('#introHeadline').textContent = D.intro.headline;
    $('#enterBtn').textContent = D.intro.button;
    $('#barMark').innerHTML = `${esc(A[0])}<b>&amp;</b>${esc(B[0])}`;
    const bg = $('#introBg');
    if (D.couple.coverVideo) bg.innerHTML = `<video src="${esc(D.couple.coverVideo)}" muted loop autoplay playsinline></video>`;
    else { const g = list('gallery'), srcs = [[D.couple.cover, 'cover-scene'], ...[0, 1, 2].map(i => [g[i] && g[i].src, 'g' + i])]; bg.innerHTML = srcs.map(s => `<div class="slide"><img src="${esc(s[0] || ph(s[1]))}" data-seed="${esc(s[1])}" alt=""></div>`).join(''); }
    dustCtl = dust($('#dust'));
  });

  function dust(c) {
    const x = c.getContext('2d'); let w, h, ps = [], raf, on = true;
    const cols = ['255,157,191', '195,166,255', '143,195,255', '139,224,195'];
    const mk = init => ({ x: Math.random() * w, y: init ? Math.random() * h : h + 10, r: Math.random() * 1.8 + .5, v: Math.random() * .3 + .08, s: Math.random() * 6, c: cols[Math.random() * cols.length | 0] });
    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(40, Math.min(120, Math.round(w * h / 14000))); ps = Array.from({ length: n }, () => mk(true));
    }
    function frame() {
      x.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.y -= p.v; p.s += .012; p.x += Math.sin(p.s) * .25;
        if (p.y < -10) Object.assign(p, mk(false));
        const a = .2 + .55 * Math.abs(Math.sin(p.s * 1.4));
        x.fillStyle = `rgba(${p.c},${a * .16})`; x.beginPath(); x.arc(p.x, p.y, p.r * 4, 0, 6.3); x.fill();
        x.fillStyle = `rgba(${p.c},${a})`; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.3); x.fill();
      }
      if (on && !reduce) raf = requestAnimationFrame(frame);
    }
    size(); addEventListener('resize', size);
    return { start() { on = true; cancelAnimationFrame(raf); frame(); }, stop() { on = false; cancelAnimationFrame(raf); } };
  }

  /* ---------- loader -> optional passcode -> intro ---------- */
  function ready() { document.body.classList.add('is-ready'); dustCtl && dustCtl.start(); }
  (function boot() {
    const num = $('#loaderNum'); let n = 0, loaded = document.readyState === 'complete';
    addEventListener('load', () => loaded = true);
    const fonts = document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]) : Promise.resolve();
    let fontsOk = false; fonts.then(() => fontsOk = true);
    const t0 = performance.now();
    (function tick() {
      const cap = (loaded && fontsOk) ? 100 : 92;
      n = Math.min(cap, (performance.now() - t0) / 1500 * 100); num.textContent = Math.floor(n);
      if (n < 100) return requestAnimationFrame(tick);
      $('#loader').classList.add('is-done');
      const code = String(D.site.passcode || '');
      if (code && sessionStorage.getItem('o26') !== code) {
        const g = $('#gate'); g.hidden = false; $('#gateHint').textContent = D.site.passcodeHint || '';
        $('#gateForm').addEventListener('submit', e => {
          e.preventDefault();
          if ($('#gateInput').value.trim() === code) { sessionStorage.setItem('o26', code); g.hidden = true; ready(); }
          else { $('#gateErr').textContent = 'That passcode is not right. Try again.'; }
        });
        $('#gateInput').focus();
      } else ready();
    })();
  })();

  function enter(ev) {
    const r = $('#enterBtn').getBoundingClientRect();
    const intro = $('#intro');
    intro.style.setProperty('--ox', ((r.left + r.width / 2) / innerWidth * 100) + '%');
    intro.style.setProperty('--oy', ((r.top + r.height / 2) / innerHeight * 100) + '%');
    document.body.classList.remove('is-locked'); document.body.classList.add('is-in');
    scrollTo({ top: 0, behavior: 'instant' });
    go(location.hash.slice(1) || 'story', true);
    intro.classList.add('is-open');
    setTimeout(() => { if (intro.classList.contains('is-open')) { intro.hidden = true; dustCtl && dustCtl.stop(); } }, 1700);
  }
  $('#enterBtn').addEventListener('click', enter);
  function replay() {
    const intro = $('#intro');
    intro.hidden = false; go('story', true); history.replaceState(null, '', location.pathname + location.search); scrollTo({ top: 0, behavior: 'instant' });
    document.body.classList.add('is-locked'); document.body.classList.remove('is-in');
    requestAnimationFrame(() => { intro.classList.remove('is-open'); dustCtl && dustCtl.start(); });
    pauseMusic();
  }

  /* ---------- progress, chapters sheet ---------- */
  const CH = [
    ['story', 'How it began'], ['timeline', '365 days of us'], ['places', 'Every place has a story'], ['gallery', 'Our photographs'], ['scrapbook', 'Our scrapbook'],
    ['videos', 'Moments in motion'], ['little', 'Little things about us'], ['days', 'Our special days'], ['relive', 'If I could relive one day'],
    ['messages', 'Messages we want to remember'], ['openwhen', 'Open when...'], ['soundtrack', 'Our soundtrack'], ['dreams', 'Dreams for 2027'], ['recap', 'Our 2026 in numbers'], ['ending', 'One last thing']
  ];
  let ticking = false;
  addEventListener('scroll', () => {
    if (window.__paged || ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const m = document.documentElement.scrollHeight - innerHeight;
      $('#progress').style.transform = `scaleX(${m > 0 ? Math.min(1, scrollY / m) : 0})`; ticking = false;
    });
  }, { passive: true });
  const sheet = $('#sheet');
  function sheetToggle(open) { sheet.hidden = !open; $('#menuBtn').setAttribute('aria-expanded', open); document.body.classList.toggle('is-modal', open); if (open) $('#sheetClose').focus(); }
  $('#menuBtn').addEventListener('click', () => sheetToggle(sheet.hidden));
  $('#sheetClose').addEventListener('click', () => sheetToggle(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) sheetToggle(false); });
  sheet.addEventListener('click', e => { if (e.target.closest('a')) sheetToggle(false); });

  /* ==========================================================================
     Chapter 2 — story
     ========================================================================== */
  safe('story', () => {
    const S = D.story, c = D.couple, el = $('#story');
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const since = pd(c.together);
    const days = Math.max(0, Math.round((today - since) / 864e5));
    let next = new Date(today.getFullYear(), since.getMonth(), since.getDate());
    if (next < today) next.setFullYear(next.getFullYear() + 1);
    const toNext = Math.round((next - today) / 864e5);
    el.innerHTML = `
    <div class="story__grid">
      <figure class="story__photo">
        ${photo(c.couplePhoto, 'couple-portrait', A + ' and ' + B)}
        <div class="stamp">Together since ${esc(fmt(c.together))}</div>
        <figcaption>${esc(A)} and ${esc(B)}, ${YEAR}</figcaption>
      </figure>
      <div class="story__text">
        <h2 id="storyTitle">${esc(S.title)}</h2>
        <div class="prose">${(S.paragraphs || []).map(p => `<p>${esc(p)}</p>`).join('')}</div>
        <dl class="story__facts">
          <div><dt>Together since</dt><dd>${esc(fmt(c.together))}</dd></div>
          ${S.firstMeeting ? `<div><dt>First met</dt><dd>${esc(fmt(S.firstMeeting.date))}</dd></div>
          <div><dt>Where</dt><dd>${esc(S.firstMeeting.place)}${S.firstMeeting.note ? '. ' + esc(S.firstMeeting.note) : ''}</dd></div>` : ''}
        </dl>
      </div>
    </div>
    <div class="loves">
      <div><h3>What ${esc(A)} loves about ${esc(B)}</h3><ul>${(S.lovesAboutB || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
      <div><h3>What ${esc(B)} loves about ${esc(A)}</h3><ul>${(S.lovesAboutA || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
    </div>
    <div class="counter"><strong id="daysTogether">0</strong>
      <span>days together. ${toNext === 0 ? 'Happy anniversary, today.' : `Our next anniversary is in ${toNext} ${toNext === 1 ? 'day' : 'days'}.`}</span></div>`;
    seen($('#daysTogether'), () => countUp($('#daysTogether'), days, 2000));
  });

  /* ==========================================================================
     Memory window (shared by timeline, calendar, Surprise me)
     ========================================================================== */
  function openMemory(m) {
    const d = $('#memoryDlg');
    const photos = (m.photos && m.photos.length ? m.photos : [null]);
    d.innerHTML = `${closeBtn}<article class="mem">
      <div class="mem__photos">${photos.map((p, i) => photo(p, (m.id || m.title) + i, m.title)).join('')}</div>
      <div class="mem__body">
        <time datetime="${esc(m.date)}">${esc(fmt(m.date))}</time>
        <h2 id="memTitle">${esc(m.title)}</h2>
        ${m.place ? `<p class="muted small">${esc(m.place)}</p>` : ''}
        <p>${esc(m.text)}</p>
        ${m.message ? `<p class="mem__msg">${esc(m.message)}</p>` : ''}
        ${m.video ? `<a class="btn btn--gold vbtn" href="${esc(m.video)}" target="_blank" rel="noopener">Watch the clip</a>` : ''}
      </div></article>`;
    d.setAttribute('aria-labelledby', 'memTitle');
    openDlg(d); d.scrollTop = 0;
  }
  $('#surpriseBtn').addEventListener('click', () => {
    if (!memories.length) return;
    let m; do { m = memories[Math.random() * memories.length | 0]; } while (memories.length > 1 && m.id === openMemory.last);
    openMemory.last = m.id; openMemory(m);
  });

  /* ==========================================================================
     Chapter 3 — timeline
     ========================================================================== */
  safe('timeline', () => {
    const el = $('#timeline');
    if (!memories.length) return el.remove();
    const by = m => memories.filter(x => pd(x.date).getMonth() === m);
    let cur = pd(memories[0].date).getMonth();
    el.innerHTML = `<div class="sec-head"><h2 id="timelineTitle">${esc(YEAR)}, one month at a time</h2>
      <p class="lede">Pick a month. Tap a frame to step back inside that day.</p></div>
      <div class="tl__months" role="tablist" aria-label="Months">${MONTHS.map((n, i) => `<button class="tl__m ${by(i).length ? '' : 'is-empty'}" role="tab" data-m="${i}" aria-label="${n}, ${by(i).length} memories"><b>${n.slice(0, 3)}</b><small>${by(i).length || '-'}</small></button>`).join('')}</div>
      <div class="tl__stage" role="tabpanel"><div><div class="tl__big" id="tlBig"></div><p id="tlCount"></p><div class="tl__nav"><button data-s="-1" aria-label="Slide to earlier frames">&#8249;</button><button data-s="1" aria-label="Slide to later frames">&#8250;</button></div></div><div class="strip" id="strip"></div></div>`;
    function draw() {
      const ms = by(cur);
      $$('.tl__m', el).forEach(b => { const on = +b.dataset.m === cur; b.setAttribute('aria-selected', on); if (on) { const sc = b.parentNode; sc.scrollTo({ left: b.offsetLeft - sc.clientWidth / 2 + b.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' }); } });
      $('#tlBig').textContent = MONTHS[cur];
      $('#tlCount').textContent = ms.length ? `${ms.length} ${ms.length === 1 ? 'memory' : 'memories'} saved` : '';
      $('#strip').innerHTML = ms.length ? ms.map((m, i) => `<button class="frame" style="animation-delay:${i * 110}ms" data-id="${esc(m.id)}" aria-label="Open memory: ${esc(m.title)}">
          ${photo(m.photos && m.photos[0], m.id + '0', m.title)}
          <div class="frame__meta"><time datetime="${esc(m.date)}">${esc(fmtShort(m.date))}</time><h3>${esc(m.title)}</h3><p>${esc(m.place || '')}</p></div></button>`).join('')
        : `<p class="tl__empty">Nothing saved for ${MONTHS[cur]} yet. Try another month.</p>`;
      $('#strip').scrollLeft = 0;
    }
    el.addEventListener('click', e => {
      const t = e.target.closest('.tl__m'); if (t) { cur = +t.dataset.m; draw(); return; }
      const sb = e.target.closest('.tl__nav [data-s]'); if (sb) { const st = $('#strip'); st.scrollBy({ left: +sb.dataset.s * st.clientWidth * .7, behavior: reduce ? 'auto' : 'smooth' }); return; }
      const f = e.target.closest('.frame'); if (f) openMemory(memories.find(m => m.id === f.dataset.id));
    });
    draw();
  });

  /* ==========================================================================
     Chapter 4 — places (star chart)
     ========================================================================== */
  safe('places', () => {
    const el = $('#places'), P = list('places').slice().sort((a, b) => a.date.localeCompare(b.date));
    if (!P.length) return el.remove();
    const cats = [...new Set(P.map(p => p.category))];
    const COL = ['--c-gold', '--c-mint', '--c-lav', '--c-sky', '--c-peach', '--c-cream'];
    const colOf = c => `var(${COL[cats.indexOf(c) % COL.length]})`;
    // equal-scale projection so shapes are not stretched
    const W = 1000, H = 700, M = 110, la = P.map(p => p.lat), ln = P.map(p => p.lng);
    const midLat = (Math.min(...la) + Math.max(...la)) / 2, k = Math.cos(midLat * Math.PI / 180);
    const spanX = Math.max((Math.max(...ln) - Math.min(...ln)) * k, .01), spanY = Math.max(Math.max(...la) - Math.min(...la), .01);
    const sc = Math.min((W - 2 * M) / spanX, (H - 2 * M) / spanY);
    const ox = (W - spanX * sc) / 2, oy = (H - spanY * sc) / 2;
    P.forEach((p, i) => { p.i = i; p.x = ox + (p.lng - Math.min(...ln)) * k * sc; p.y = oy + (Math.max(...la) - p.lat) * sc; });
    let grid = ''; for (let x = 50; x < W; x += 50) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`; for (let y = 50; y < H; y += 50) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`;
    const route = P.map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join('');
    el.innerHTML = `<div class="sec-head"><h2 id="placesTitle">Every place has a story</h2><p class="lede">${P.length} places, joined in the order we found them. Tap a star to go back.</p></div>
      <div class="chips" id="plChips" style="margin-bottom:24px"><button class="chip is-on" data-c="">All</button>${cats.map(c => `<button class="chip" data-c="${esc(c)}"><span class="dot" style="background:${colOf(c)}"></span>${esc(c)}</button>`).join('')}</div>
      <div class="places__grid"><div class="map"><svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Map of places"><g class="grid">${grid}</g><path class="route" d="${route}"/>
        ${P.map(p => `<g class="pin" tabindex="0" role="button" data-i="${p.i}" aria-label="${esc(p.name)}"><circle class="halo" cx="${p.x}" cy="${p.y}" r="10"/><circle cx="${p.x}" cy="${p.y}" r="20" fill="transparent"/><circle class="core" cx="${p.x}" cy="${p.y}" r="7" style="fill:${colOf(p.category)}"/><text x="${p.x}" y="${p.y - 18}" text-anchor="${p.x < 160 ? 'start' : p.x > W - 160 ? 'end' : 'middle'}">${esc(p.name)}</text></g>`).join('')}</svg></div>
      <aside class="pl__panel" id="plPanel" aria-live="polite"></aside></div>`;
    let sel = 0, filt = '';
    function show(i, swap = true) {
      sel = i; const p = P[i], pn = $('#plPanel');
      $$('.pin', el).forEach(g => g.classList.toggle('is-on', +g.dataset.i === i));
      pn.innerHTML = `${photo(p.photos && p.photos[0], 'pl' + i, p.name)}<div class="pl__body"><h3>${esc(p.name)}</h3>
        <p class="tag"><span class="dot" style="background:${colOf(p.category)}"></span>${esc(p.category)}</p><p class="tag">${esc(fmt(p.date))}</p>
        <dl><dt>What it was like</dt><dd>${esc(p.experience)}</dd></dl>
        ${p.favourite ? `<blockquote>${esc(p.favourite)}</blockquote>` : ''}</div>`;
      if (swap) { pn.classList.remove('is-swap'); void pn.offsetWidth; pn.classList.add('is-swap'); }
    }
    el.addEventListener('click', e => {
      const c = e.target.closest('#plChips .chip');
      if (c) {
        filt = c.dataset.c; $$('#plChips .chip').forEach(b => b.classList.toggle('is-on', b === c));
        $$('.pin', el).forEach(g => { const ok = !filt || P[+g.dataset.i].category === filt; g.style.opacity = ok ? 1 : .15; g.style.pointerEvents = ok ? '' : 'none'; });
        const f = P.find(p => !filt || p.category === filt); if (f) show(f.i); return;
      }
      const g = e.target.closest('.pin'); if (g) show(+g.dataset.i);
    });
    el.addEventListener('keydown', e => { const g = e.target.closest && e.target.closest('.pin'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(+g.dataset.i); } });
    show(0, false);
  });

  /* ==========================================================================
     Chapter 5 — gallery
     ========================================================================== */
  safe('gallery', () => {
    const el = $('#gallery'), G = list('gallery').map((g, i) => ({ ...g, i }));
    if (!G.length) return el.remove();
    const months = [...new Set(G.map(g => g.month))].sort((a, b) => a - b);
    el.innerHTML = `<div class="sec-head"><h2 id="galleryTitle">The photographs we kept</h2><p class="lede">Tap any print to see it full screen. Swipe or use the arrows to move through them.</p></div>
      ${G.length > 3 ? `<div class="reel" aria-label="Sliding photo reel">${[G, G.slice().reverse()].map((row, ri) => `<div class="reel__row ${ri ? 'reel__row--r' : ''}">${[...row, ...row].map((g, n) => `<div class="reel__item" style="--r:${esc(g.ratio || '3/4')}" aria-hidden="true"><img src="${esc(g.src || ph('g' + g.i))}" data-seed="g${g.i}" alt="" loading="lazy" decoding="async"></div>`).join('')}</div>`).join('')}</div>` : ''}
      <div class="gal__bar chips" id="galBar"><button class="chip is-on" data-f="all">All ${G.length}</button><button class="chip" data-f="fav">Favourites</button>${months.map(m => `<button class="chip" data-f="${m}">${MONTHS[m - 1]}</button>`).join('')}</div>
      <div class="gal__cols" id="galCols"></div>`;
    let view = G, shown = G, idx = 0;
    function draw(f) {
      view = shown = G.filter(g => f === 'all' || (f === 'fav' ? g.fav : g.month === +f));
      $('#galCols').innerHTML = view.length ? view.map((g, n) => `<button class="print" data-n="${n}" aria-label="Open photo: ${esc(g.caption)}">
        ${g.fav ? '<span class="fav" title="Favourite" aria-label="Favourite">&#9733;</span>' : ''}
        <div class="photo" style="aspect-ratio:${esc(g.ratio || '3/4')}"><img src="${esc(g.src || ph('g' + g.i))}" data-seed="g${g.i}" alt="${esc(g.caption)}" loading="lazy" decoding="async"></div>
        <span class="cap">${esc(g.caption)}</span></button>`).join('') : '<p class="gal__empty">No photos here yet.</p>';
    }
    function lb(n) {
      idx = (n + view.length) % view.length; const g = view[idx], d = $('#lightbox');
      d.innerHTML = `${closeBtn}<div class="lb__img">${g.src ? `<img src="${esc(g.src)}" alt="${esc(g.caption)}">` : `<div class="photo" style="--r:${esc(g.ratio || '3/4')}"><img src="${ph('g' + g.i)}" alt="${esc(g.caption)}"></div>`}</div>
        <div class="lb__cap">${esc(g.caption)}<small>${MONTHS[g.month - 1]} ${YEAR}, photo ${idx + 1} of ${view.length}</small></div>
        ${view.length > 1 ? '<button class="lb__nav lb__nav--p" data-nav="-1" aria-label="Previous photo">&#8249;</button><button class="lb__nav lb__nav--n" data-nav="1" aria-label="Next photo">&#8250;</button>' : ''}`;
      openDlg(d);
    }
    el.addEventListener('click', e => {
      const c = e.target.closest('#galBar .chip'); if (c) { $$('#galBar .chip').forEach(b => b.classList.toggle('is-on', b === c)); return draw(c.dataset.f); }
      const p = e.target.closest('.print'); if (p) { view = shown; lb(+p.dataset.n); }
    });
    const d = $('#lightbox'); let sx = 0;
    d.addEventListener('click', e => { const n = e.target.closest('[data-nav]'); if (n) lb(idx + +n.dataset.nav); });
    d.addEventListener('keydown', e => { if (e.key === 'ArrowRight') lb(idx + 1); if (e.key === 'ArrowLeft') lb(idx - 1); });
    d.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
    d.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) lb(idx + (dx < 0 ? 1 : -1)); });
    draw('all');
  });

  /* ==========================================================================
     Chapter 6 — videos
     ========================================================================== */
  safe('videos', () => {
    const el = $('#videos'), V = list('videos');
    if (!V.length) return el.remove();
    const card = (v, i, main) => `<button class="vid ${main ? 'vid--main' : ''}" data-v="${i}" aria-label="Play video: ${esc(v.title)}">${v.src && !v.poster ? `<div class="photo"><video src="${esc(v.src)}#t=0.8" muted loop playsinline preload="metadata" aria-hidden="true"></video></div>` : photo(v.poster, 'v' + i, v.title)}<span class="vid__play" aria-hidden="true"></span>
      <span class="vid__cap"><b>${esc(v.title)}</b><span>${esc(v.kind)}, ${esc(fmtShort(v.date))}</span></span></button>`;
    el.innerHTML = `<div class="sec-head"><h2 id="videosTitle">Moments in motion</h2><p class="lede">The clips we replay when we need a smile.</p></div>
      <div class="vids">${card(V[0], 0, true)}<div class="vids__more">${V.slice(1).map((v, i) => card(v, i + 1)).join('')}</div></div>`;
    // thumbnails preview themselves on hover (desktop)
    el.addEventListener('mouseover', e => { const v = e.target.closest('.vid'); const m = v && $('video', v); if (m && !reduce) m.play().catch(() => { }); });
    el.addEventListener('mouseout', e => { const v = e.target.closest('.vid'); const m = v && $('video', v); if (m && !v.contains(e.relatedTarget)) m.pause(); });
    const d = $('#videoDlg');
    el.addEventListener('click', e => {
      const b = e.target.closest('.vid'); if (!b) return;
      const v = V[+b.dataset.v];
      d.innerHTML = `${closeBtn}<div class="player">${v.src ? `<video playsinline preload="metadata" ${v.poster ? `poster="${esc(v.poster)}"` : ''} src="${esc(v.src)}"></video>
        <div class="player__ctl"><button data-p aria-label="Play">&#9654;</button><input type="range" min="0" max="1000" value="0" aria-label="Seek"><time>0:00</time><button data-m aria-label="Mute">&#128266;</button><button data-f aria-label="Full screen">&#9974;</button></div>`
        : `<div class="player__none">This clip has not been added yet.<br>Put the video file in assets/videos and add its path in data/couple.js.</div>`}
        <div class="player__title"><b>${esc(v.title)}</b><p>${esc(v.note || '')}</p></div></div>`;
      openDlg(d);
      const vid = $('video', d); if (!vid) return;
      const pb = $('[data-p]', d), rg = $('input', d), tm = $('time', d);
      const t = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
      pb.onclick = () => vid.paused ? vid.play() : vid.pause();
      vid.onclick = pb.onclick;
      vid.onplay = () => pb.innerHTML = '&#10074;&#10074;'; vid.onpause = () => pb.innerHTML = '&#9654;';
      vid.ontimeupdate = () => { rg.value = vid.duration ? vid.currentTime / vid.duration * 1000 : 0; tm.textContent = t(vid.currentTime) + ' / ' + t(vid.duration || 0); };
      rg.oninput = () => vid.currentTime = rg.value / 1000 * vid.duration;
      $('[data-m]', d).onclick = e2 => { vid.muted = !vid.muted; e2.currentTarget.innerHTML = vid.muted ? '&#128263;' : '&#128266;'; };
      $('[data-f]', d).onclick = () => (vid.requestFullscreen || vid.webkitEnterFullscreen || (() => { })).call(vid);
      vid.play().catch(() => { });
    });
    d.addEventListener('close', () => { const v = $('video', d); if (v) v.pause(); d.innerHTML = ''; });
  });

  /* ==========================================================================
     Chapter 7 — little things (flip cards)
     ========================================================================== */
  safe('little', () => {
    const el = $('#little'), L = list('little');
    if (!L.length) return el.remove();
    const who = x => x === 'a' ? A : x === 'b' ? B : 'Both of us';
    el.innerHTML = `<div class="sec-head"><h2 id="littleTitle">Little things about us</h2><p class="lede">Guess first. Then find out who was right.</p></div>
      <div class="little__grid">${L.map((c, i) => `<div class="flip" data-i="${i}"><div class="flip__in">
        <div class="face face--front"><q>${esc(c.q)}</q>${c.type === 'who'
          ? `<div class="guess" role="group" aria-label="Your guess"><button data-g="a">${esc(A)}</button><button data-g="b">${esc(B)}</button><button data-g="both">Both</button></div>`
          : `<button class="guess" style="justify-content:flex-start"><span class="tap" style="text-decoration:underline;font-weight:600" data-g="x">Tap to find out</span></button>`}</div>
        <div class="face face--back" inert><div class="verdict"></div><div class="ans">${esc(c.type === 'who' ? who(c.answer) : c.answer)}</div><div class="note">${esc(c.note || '')}</div><button class="tap" data-back style="text-align:left;text-decoration:underline">Flip back</button></div>
      </div></div>`).join('')}</div>`;
    el.addEventListener('click', e => {
      const f = e.target.closest('.flip'); if (!f) return; const c = L[+f.dataset.i];
      const g = e.target.closest('[data-g]'), back = e.target.closest('[data-back]');
      if (g) {
        const v = $('.verdict', f);
        v.textContent = c.type === 'who' ? (g.dataset.g === c.answer ? 'You guessed right.' : 'Not quite.') : '';
        f.classList.add('is-flipped'); $('.face--front', f).inert = true; $('.face--back', f).inert = false;
      }
      if (back) { f.classList.remove('is-flipped'); $('.face--front', f).inert = false; $('.face--back', f).inert = true; }
    });
  });

  /* ==========================================================================
     Chapter 8 — special days + calendar
     ========================================================================== */
  safe('days', () => {
    const el = $('#days'), S = list('specialDays').slice().sort((a, b) => a.date.localeCompare(b.date));
    if (!S.length && !memories.length) return el.remove();
    el.innerHTML = `<div class="sec-head"><h2 id="daysTitle">The days we circled</h2><p class="lede">Birthdays, firsts and festivals, one tear-off leaf each.</p></div>
      <div class="leaves">${S.map(s => { const d = pd(s.date); return `<article class="leaf"><div class="leaf__top"><span>${MONTHS[d.getMonth()]}</span><span>${d.getFullYear()}</span></div>
        <div class="leaf__day">${d.getDate()}</div>${photo(s.photo, 'sd' + s.date, s.title)}<div class="leaf__body"><h3>${esc(s.title)}</h3><p>${esc(s.note)}</p></div></article>`; }).join('')}</div>
      <div class="cal"><div><h3 class="display" style="font-size:clamp(1.8rem,3.4vw,2.6rem);color:var(--c-gold)">Open any pink or purple date</h3><p class="muted prose" style="margin-top:12px">Every date with a saved memory is marked in the calendar. Tap one to read it.</p></div>
      <div><div class="cal__head"><button id="calP" aria-label="Previous month">&#8249;</button><b id="calT"></b><button id="calN" aria-label="Next month">&#8250;</button></div><div class="cal__grid" id="calG"></div></div></div>`;
    const marks = {};
    S.forEach(s => (marks[s.date] = marks[s.date] || {}).special = { id: 's' + s.date, date: s.date, title: s.title, text: s.note, photos: [s.photo] });
    memories.forEach(m => (marks[m.date] = marks[m.date] || {}).memory = m);
    const first = Object.keys(marks).sort()[0];
    let cm = first ? pd(first).getMonth() : 0;
    function cal() {
      $('#calT').textContent = MONTHS[cm] + ' ' + YEAR;
      $('#calP').disabled = cm === 0; $('#calN').disabled = cm === 11;
      const start = new Date(YEAR, cm, 1).getDay(), n = new Date(YEAR, cm + 1, 0).getDate();
      let h = ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => `<span class="dow" aria-hidden="true">${d}</span>`).join('') + '<span></span>'.repeat(start);
      for (let d = 1; d <= n; d++) {
        const key = `${YEAR}-${String(cm + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`, m = marks[key];
        h += m ? `<button class="d ${m.memory ? '' : 'is-special'}" data-d="${key}" aria-label="${esc(fmtShort(key))}: ${esc((m.memory || m.special).title)}">${d}</button>` : `<span class="d">${d}</span>`;
      }
      $('#calG').innerHTML = h;
    }
    $('#calP').onclick = () => { cm = Math.max(0, cm - 1); cal(); }; $('#calN').onclick = () => { cm = Math.min(11, cm + 1); cal(); };
    $('#calG').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { const m = marks[b.dataset.d]; openMemory(m.memory || m.special); } });
    cal();
  });

  /* ==========================================================================
     Extra — if I could relive one day (sky slider)
     ========================================================================== */
  safe('relive', () => {
    const el = $('#relive'), R = D.reliveDay;
    if (!R || !R.moments || !R.moments.length) return el.remove();
    const mo = R.moments.slice().sort((a, b) => a.time - b.time);
    const min = Math.max(0, mo[0].time - 1), max = Math.min(24, mo[mo.length - 1].time + 1);
    const SKY = [[0, '#0b0614', '#1b1030'], [5, '#2a1f4d', '#c9708a'], [7, '#6b86c4', '#f2b48a'], [10, '#4a7fc0', '#9cc6e4'], [13, '#3f78bd', '#8fbfe0'], [16, '#7d78b8', '#f0b88a'], [18.5, '#c5566e', '#f4a15c'], [20, '#3a2160', '#a2476b'], [22, '#150b26', '#2a1840'], [24, '#0b0614', '#1b1030']];
    const hx = c => [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16));
    const mix = (a, b, t) => '#' + hx(a).map((v, i) => Math.round(v + (hx(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
    function sky(h) { let i = 0; while (i < SKY.length - 2 && h > SKY[i + 1][0]) i++; const a = SKY[i], b = SKY[i + 1], t = Math.max(0, Math.min(1, (h - a[0]) / (b[0] - a[0]))); return [mix(a[1], b[1], t), mix(a[2], b[2], t)]; }
    const clock = h => { const hh = Math.floor(h), m = Math.round((h - hh) * 60); return (hh % 12 || 12) + (m ? ':' + String(m).padStart(2, '0') : '') + (hh < 12 || hh === 24 ? ' am' : ' pm'); };
    el.innerHTML = `<div class="relive__wrap"><div><h2 id="reliveTitle">${esc(R.title)}</h2><p class="lede">${esc(R.intro)}</p><p class="small" style="margin-top:14px;opacity:.85">${esc(fmt(R.date))}</p>
      <div class="relive__close">${esc(R.closing || '')}</div></div>
      <div><div class="sun"><svg viewBox="0 0 800 300" aria-hidden="true"><path d="M40 260 Q400 -120 760 260" fill="none" stroke="rgba(255,255,255,.35)" stroke-dasharray="4 8"/><circle class="sun__orb" id="orb" r="26"/><path d="M0 262 Q200 240 420 262 T800 252 V300 H0Z" fill="#14090f"/></svg></div>
      <label class="sr" for="slide">Time of day</label><input class="slider" id="slide" type="range" min="${min}" max="${max}" step=".1" value="${min}"><div class="relive__time"><span>${clock(min)}</span><span id="rtNow"></span><span>${clock(max)}</span></div>
      <div class="moment" aria-live="polite"><time id="mT"></time><p id="mP"></p></div></div></div>`;
    const s = $('#slide');
    function upd() {
      const h = +s.value, [a, b] = sky(h);
      el.style.setProperty('--sky-a', a); el.style.setProperty('--sky-b', b);
      const t = (h - 5) / 18, o = $('#orb'); o.setAttribute('cx', 40 + Math.max(0, Math.min(1, t)) * 720); o.setAttribute('cy', 260 - Math.sin(Math.PI * Math.max(0, Math.min(1, t))) * 190);
      o.setAttribute('fill', h >= 19.5 || h < 5 ? '#e8e8ff' : '#ffe9b0');
      let cur = mo[0]; mo.forEach(m => { if (m.time <= h + .05) cur = m; });
      $('#rtNow').textContent = clock(h); $('#mT').textContent = clock(cur.time); $('#mP').textContent = cur.text;
    }
    s.addEventListener('input', upd); upd();
    seen(el, () => { if (reduce) return; let v = min; const step = (max - min) / 90; const id = setInterval(() => { v += step; if (v >= (min + max) / 2) { clearInterval(id); } s.value = v; upd(); }, 20); });
  });

  /* ==========================================================================
     Chapter 9 — messages
     ========================================================================== */
  safe('messages', () => {
    const el = $('#messages'), Ls = list('letters'), Ms = list('favouriteMessages'), Ps = list('promises');
    if (!Ls.length && !Ms.length && !Ps.length) return el.remove();
    el.innerHTML = `<div class="sec-head" style="text-align:center;justify-items:center"><h2 id="messagesTitle">Messages we want to remember</h2><p class="lede">Open a letter. Take your time.</p></div>
      <div class="letters">${Ls.map((l, i) => `<button class="env" data-l="${i}" aria-label="Open the letter from ${esc(l.from)} to ${esc(l.to)}"><div class="env__box"><div class="env__flap"></div><span class="env__seal">${esc(l.from[0])}</span></div><span class="env__label">From ${esc(l.from)}<small>for ${esc(l.to)}</small></span></button>`).join('')}</div>
      <div class="msgs">${Ms.length ? `<div><h3>Words we saved</h3><div class="chat">${Ms.map(m => `<div class="bub bub--${m.from === 'a' ? 'a' : 'b'}">${esc(m.text)}<small>${esc(m.from === 'a' ? A : B)}, ${esc(fmtShort(m.date))}</small></div>`).join('')}</div></div>` : ''}
      ${Ps.length ? `<div><h3>Our promises</h3><ul class="promises">${Ps.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>` : ''}</div>`;
    const d = $('#letterDlg');
    el.addEventListener('click', e => {
      const b = e.target.closest('.env'); if (!b) return; const l = Ls[+b.dataset.l];
      b.classList.add('is-open');
      setTimeout(() => {
        d.innerHTML = `${closeBtn}<div class="paper">${l.text.map((t, i) => `<p style="animation-delay:${.5 + i * .7}s">${esc(t)}</p>`).join('')}</div>`;
        openDlg(d); d.addEventListener('close', () => b.classList.remove('is-open'), { once: true });
      }, reduce ? 0 : 800);
    });
  });

  /* ==========================================================================
     Chapter 10 — soundtrack (+ global music control)
     ========================================================================== */
  const T = list('soundtrack'); let tIdx = 0, playing = false; const audio = $('#bgm');
  const Amb = {
    ctx: null, m: null, tm: null, n: 0,
    CH: [[174.6, 220, 261.6, 329.6], [220, 261.6, 329.6, 392], [146.8, 174.6, 220, 261.6], [130.8, 164.8, 196, 246.9]],
    start(k) {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)(); const c = this.ctx; c.resume();
      this.m = c.createGain(); this.m.gain.value = 0; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400; this.m.connect(lp); lp.connect(c.destination);
      this.m.gain.linearRampToValueAtTime(.16, c.currentTime + 2);
      const sh = Math.pow(2, [0, 2, -2, 3][k % 4] / 12);
      const play = () => { this.CH[this.n++ % 4].forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = i % 2 ? 'sine' : 'triangle'; o.frequency.value = f * sh; o.detune.value = (i - 1.5) * 4;
        g.gain.setValueAtTime(0, c.currentTime); g.gain.linearRampToValueAtTime(.5, c.currentTime + 1.6); g.gain.linearRampToValueAtTime(0, c.currentTime + 5.5); o.connect(g); g.connect(this.m); o.start(); o.stop(c.currentTime + 6); }); };
      play(); this.tm = setInterval(play, 4200);
    },
    stop() { clearInterval(this.tm); if (this.m) { const m = this.m; m.gain.cancelScheduledValues(0); m.gain.linearRampToValueAtTime(0, this.ctx.currentTime + .6); setTimeout(() => m.disconnect(), 700); this.m = null; } }
  };
  function stopAll() { audio.pause(); Amb.stop(); }
  function playTrack(i) {
    if (!T.length) return toast('No songs added yet.');
    stopAll(); tIdx = i; const t = T[i];
    if (t.src) { audio.src = t.src; audio.loop = true; audio.play().catch(() => toast('Could not play this song. Check the file path.')); }
    else { Amb.start(i); toast('Playing soft demo music. Add your own song file in data/couple.js.'); }
    playing = true; syncMusic();
  }
  function pauseMusic() { stopAll(); playing = false; syncMusic(); }
  function syncMusic() {
    document.body.classList.toggle('is-playing', playing);
    const b = $('#musicBtn'); b.setAttribute('aria-pressed', playing); b.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
    $$('.track').forEach((t, i) => { t.setAttribute('aria-current', playing && i === tIdx); $('.track__btn', t).innerHTML = playing && i === tIdx ? '&#10074;&#10074;' : '&#9654;'; });
    const rl = $('#recLabel'); if (rl && T[tIdx]) rl.textContent = T[tIdx].title;
  }
  $('#musicBtn').addEventListener('click', () => playing ? pauseMusic() : playTrack(tIdx));
  safe('soundtrack', () => {
    const el = $('#soundtrack');
    if (!T.length) { el.remove(); $('#musicBtn').hidden = true; return; }
    el.innerHTML = `<div class="sound"><div><div class="record" aria-hidden="true"><div class="record__label" id="recLabel">${esc(T[0].title)}</div></div></div>
      <div><h2 id="soundtrackTitle" style="margin-bottom:26px">Our soundtrack</h2><ul class="tracks">${T.map((t, i) => `<li><button class="track" data-t="${i}" aria-current="false"><span class="track__btn" aria-hidden="true">&#9654;</span><span><small>${esc(t.role)}</small><b>${esc(t.title)}</b><small style="color:var(--muted-dark)">${esc(t.artist)}</small><p>${esc(t.why)}</p></span></button></li>`).join('')}</ul>
      <p class="sound__note">Music only plays when you press play, and it never starts by itself.</p></div></div>`;
    el.addEventListener('click', e => { const b = e.target.closest('.track'); if (!b) return; const i = +b.dataset.t; (playing && tIdx === i) ? pauseMusic() : playTrack(i); });
  });

  /* ==========================================================================
     Chapter 11 — recap (every number is counted from the lists)
     ========================================================================== */
  safe('recap', () => {
    const el = $('#recap'), Pl = list('places'), G = list('gallery'), cnt = {};
    for (let i = 0; i < 12; i++) cnt[i] = memories.filter(m => pd(m.date).getMonth() === i).length + G.filter(g => g.month === i + 1).length;
    const max = Math.max(1, ...Object.values(cnt));
    let topM = D.recap && D.recap.favouriteMonth;
    if (!topM) { const best = Object.entries(cnt).sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]; topM = best && best[1] ? MONTHS[+best[0]] : ''; }
    const flagged = memories.find(m => m.memorable);
    let day = D.recap && D.recap.memorableDay; if (!day && flagged) day = fmtShort(flagged.date) + ': ' + flagged.title;
    const rest = Pl.filter(p => /^(restaurant|cafe|café)$/i.test(p.category)).length;
    const rows = [['Photographs kept', G.length], ['Videos saved', list('videos').length], ['Places visited', Pl.length], ['Restaurants and cafés', rest], ['Special days celebrated', list('specialDays').length]].filter(r => r[1] > 0)
      .concat(((D.recap && D.recap.extras) || []).map(x => [x.label, x.value]));
    el.innerHTML = `<div class="recap"><div class="recap__hero"><strong id="bigN">0</strong><span>memories saved in ${YEAR}</span></div>
      <dl class="ledger">${rows.map((r, i) => `<div><dt>${esc(r[0])}</dt><dd ${typeof r[1] === 'number' ? `data-n="${r[1]}"` : ''}>${typeof r[1] === 'number' ? 0 : esc(r[1])}</dd></div>`).join('')}
      ${topM ? `<div><dt>Our favourite month</dt><dd>${esc(topM)}</dd></div>` : ''}</dl></div>
      <h2 id="recapTitle" class="sr">${YEAR} in numbers</h2>
      <div class="months"><h3>How the year filled up</h3><div class="bars">${MONTHS.map((n, i) => `<div class="${cnt[i] === max && cnt[i] ? 'is-top' : ''}"><i style="--h:${Math.max(4, cnt[i] / max * 100)}%"></i><small>${n.slice(0, 1)}</small></div>`).join('')}</div></div>
      ${day ? `<p class="recap__best">Our most memorable day was ${esc(day)}.</p>` : ''}`;
    seen(el, () => { el.classList.add('is-seen'); countUp($('#bigN'), memories.length, 1800); $$('[data-n]', el).forEach(d => countUp(d, +d.dataset.n, 1500)); });
  });

  /* ==========================================================================
     Chapter 12 — ending
     ========================================================================== */
  safe('ending', () => {
    const el = $('#ending'), E = D.ending;
    el.innerHTML = `${E.gift ? `<div class="gift" id="gift"><button class="gift__box" aria-label="${esc(E.gift.label)}" aria-expanded="false"><span class="gift__body"></span><span class="gift__lid"></span></button><p class="muted small">${esc(E.gift.label)}. Tap to open.</p><p class="gift__msg" aria-live="polite">${esc(E.gift.message)}</p></div>` : ''}
      <h2 id="endingTitle">${esc(E.headline)}</h2>
      <div class="ending__photo" id="endPhoto">${photo(D.couple.couplePhoto, 'couple-end', A + ' and ' + B)}</div>
      <p class="ending__line">${esc(E.line)}</p><div class="ending__actions"><button class="btn btn--gold btn--lg" id="replayBtn">${esc(E.button)}</button><button class="btn btn--ghost btn--lg" id="cardBtn">Save our card</button></div>`;
    $('#cardBtn').addEventListener('click', makeCard);
    const g = $('#gift'); if (g) $('.gift__box', g).addEventListener('click', e => { g.classList.add('is-open'); e.currentTarget.setAttribute('aria-expanded', true); });
    seen($('#endPhoto'), () => $('#endPhoto').classList.add('is-developed'));
    $('#replayBtn').addEventListener('click', replay);
  });



  /* ==========================================================================
     Scrapbook: drag, drop and shuffle
     ========================================================================== */
  safe('scrapbook', () => {
    const el = $('#scrapbook'), G = list('gallery'), S = D.scrapbook || {};
    if (G.length < 3) return el.remove();
    const n = Math.min(8, G.length), pick = Array.from({ length: n }, (_, i) => G[Math.floor(i * G.length / n)]);
    const items = []; pick.forEach((g, i) => { items.push({ g, i }); if (S.notes && S.notes[i]) items.push({ note: S.notes[i], c: i % 4 }); });
    const cols = innerWidth > 800 ? 4 : 3, rows = Math.ceil(items.length / cols);
    const rnd = (a, b) => a + Math.random() * (b - a);
    const place = (it, k, tight) => ({ x: ((k % cols) + .5) / cols * 100 + rnd(-6, 6), y: (Math.floor(k / cols) + .5) / rows * 100 + rnd(-5, 5), r: rnd(-9, 9) });
    el.innerHTML = `<div class="sec-head"><h2 id="scrapbookTitle">${esc(S.title || 'Our scrapbook')}</h2><p class="lede">${esc(S.hint || 'Drag the photos around.')}</p></div>
      <div class="scrap__bar"><button class="btn btn--gold" id="shuffleBtn" type="button">Shuffle the page</button></div>
      <div class="scrap" id="board" style="--rows:${rows}">${items.map((it, k) => { const p = place(it, k); return it.g
        ? `<div class="sc sc--p" style="--x:${p.x}%;--y:${p.y}%;--r:${p.r}deg"><img src="${esc(it.g.src || ph('g' + G.indexOf(it.g)))}" data-seed="g${G.indexOf(it.g)}" alt="${esc(it.g.caption)}" draggable="false" loading="lazy"><span>${esc(it.g.caption)}</span></div>`
        : `<div class="sc sc--n n${it.c}" style="--x:${p.x}%;--y:${p.y}%;--r:${p.r}deg">${esc(it.note)}</div>`; }).join('')}</div>`;
    const board = $('#board'); let z = 10, st = null;
    board.addEventListener('pointerdown', e => {
      const it = e.target.closest('.sc'); if (!it) return;
      it.setPointerCapture(e.pointerId); it.style.zIndex = ++z; it.classList.add('is-drag');
      st = { it, sx: e.clientX, sy: e.clientY, l: parseFloat(it.style.left || getComputedStyle(it).left) / board.clientWidth * 100, t: parseFloat(it.style.top || getComputedStyle(it).top) / board.clientHeight * 100 };
      if (!it.style.left) { it.style.left = st.l + '%'; it.style.top = st.t + '%'; }
    });
    board.addEventListener('pointermove', e => {
      if (!st) return; const r = board.getBoundingClientRect();
      st.it.style.left = Math.max(3, Math.min(97, st.l + (e.clientX - st.sx) / r.width * 100)) + '%';
      st.it.style.top = Math.max(3, Math.min(97, st.t + (e.clientY - st.sy) / r.height * 100)) + '%';
    });
    const end = () => { if (st) { st.it.classList.remove('is-drag'); st = null; } };
    board.addEventListener('pointerup', end); board.addEventListener('pointercancel', end);
    $('#shuffleBtn').addEventListener('click', () => {
      const order = items.map((_, k) => k).sort(() => Math.random() - .5);
      $$('.sc', board).forEach((c, i) => { const p = place(items[i], order[i]); c.style.left = p.x + '%'; c.style.top = p.y + '%'; c.style.setProperty('--r', p.r + 'deg'); c.style.zIndex = ++z; });
    });
  });

  /* ==========================================================================
     Open when... sealed notes (one can stay locked until a date)
     ========================================================================== */
  safe('openwhen', () => {
    const el = $('#openwhen'), O = list('openWhen');
    if (!O.length) return el.remove();
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const locked = o => o.unlock && pd(o.unlock) > today;
    el.innerHTML = `<div class="sec-head"><h2 id="openwhenTitle">Open when...</h2><p class="lede">Little notes for the moments you'll need them. Break a seal when the time is right.</p></div>
      <div class="ows">${O.map((o, i) => `<button class="ow ${locked(o) ? 'is-locked' : ''}" data-i="${i}"><span class="ow__seal" aria-hidden="true">${locked(o) ? '&#128274;' : '&#9829;'}</span><b>Open when ${esc(o.when)}</b><small>${locked(o) ? 'Sealed until ' + esc(fmt(o.unlock)) : 'Tap to break the seal'}</small></button>`).join('')}</div>`;
    const d = $('#letterDlg');
    el.addEventListener('click', e => {
      const b = e.target.closest('.ow'); if (!b) return; const o = O[+b.dataset.i];
      if (locked(o)) { b.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 350 }); return toast('This one opens on ' + fmt(o.unlock) + '. Worth the wait.'); }
      b.classList.add('is-open');
      setTimeout(() => {
        d.innerHTML = `${closeBtn}<div class="paper"><p style="animation-delay:.2s;font-family:var(--f-display);font-size:1.5rem;color:var(--c-burg)">Open when ${esc(o.when)}</p>${o.text.map((t, i) => `<p style="animation-delay:${.8 + i * .8}s">${esc(t)}</p>`).join('')}</div>`;
        openDlg(d); d.addEventListener('close', () => b.classList.remove('is-open'), { once: true });
      }, reduce ? 0 : 600);
    });
  });

  /* ==========================================================================
     Dreams for next year (ticks are saved on the visitor's own phone)
     ========================================================================== */
  safe('dreams', () => {
    const el = $('#dreams'), Dr = D.dreams;
    if (!Dr || !Dr.items || !Dr.items.length) return el.remove();
    const key = 'o26-dreams-' + A + B; let done = [];
    try { done = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { }
    el.innerHTML = `<div class="sec-head"><h2 id="dreamsTitle">${esc(Dr.title || 'Dreams for next year')}</h2><p class="lede">Things we want to do next. Tick one when it comes true.</p></div>
      <div class="dreams"><div class="ring panel-ring" style="background:rgba(255,255,255,.5);border:1px solid rgba(255,255,255,.85);border-radius:22px;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)">
        <svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="rgrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6fb5"/><stop offset="1" stop-color="#6a3fe6"/></linearGradient></defs><circle class="tr" cx="100" cy="100" r="92"/><circle class="pr" id="ringP" cx="100" cy="100" r="92"/></svg>
        <div class="ring__n" id="ringN">0</div><p id="ringT"></p></div>
      <div class="drl">${Dr.items.map((t, i) => `<button class="dr" role="checkbox" aria-checked="false" data-i="${i}"><span class="dr__box" aria-hidden="true">&#9829;</span><span>${esc(t)}</span></button>`).join('')}</div></div>`;
    const total = Dr.items.length;
    function sync() {
      $$('.dr', el).forEach(b => b.setAttribute('aria-checked', done.includes(+b.dataset.i)));
      $('#ringN').textContent = done.length; $('#ringP').style.strokeDashoffset = 578 * (1 - done.length / total);
      $('#ringT').textContent = done.length === total ? 'Every dream ticked. See you in the next chapter.' : `of ${total} dreams come true`;
    }
    el.addEventListener('click', e => {
      const b = e.target.closest('.dr'); if (!b) return; const i = +b.dataset.i;
      if (done.includes(i)) done = done.filter(x => x !== i);
      else {
        done.push(i);
        const bu = document.createElement('span'); bu.className = 'burst';
        bu.innerHTML = Array.from({ length: 8 }, () => `<i style="--bx:${Math.round(-40 + Math.random() * 80)}px;--by:${Math.round(-50 - Math.random() * 30)}px">&#9829;</i>`).join('');
        b.appendChild(bu); setTimeout(() => bu.remove(), 1000);
        if (done.length === total) toast('Every dream ticked. What a pair.');
      }
      try { localStorage.setItem(key, JSON.stringify(done)); } catch (e2) { }
      sync();
    });
    sync();
  });

  /* ==========================================================================
     Share card: draws a portrait image for WhatsApp / Instagram stories
     ========================================================================== */
  async function makeCard() {
    const btn = $('#cardBtn'); btn.disabled = true; btn.textContent = 'Making your card...';
    try {
      // paint(usePhoto): draws the whole card. Browsers refuse to export a canvas that contains
      // a photo opened from a local file, so there is a second pass without the photo.
      const paint = async usePhoto => {
      const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
      // never wait on slow fonts for more than 2.5 seconds; fall back to system serif
      await Promise.race([Promise.all([document.fonts.load('italic 600 100px Fraunces'), document.fonts.load('italic 400 44px Newsreader')]).catch(() => { }), new Promise(r => setTimeout(r, 2500))]);
      const g = x.createLinearGradient(0, 0, W, H); [[0, '#e6f0ff'], [.32, '#8fc4ff'], [.66, '#bd9bf5'], [1, '#ffb3dc']].forEach(s => g.addColorStop(s[0], s[1])); x.fillStyle = g; x.fillRect(0, 0, W, H);
      const glow = (cx, cy, r, col) => { const q = x.createRadialGradient(cx, cy, 0, cx, cy, r); q.addColorStop(0, col); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, W, H); };
      glow(120, 100, 520, 'rgba(255,255,255,.8)'); glow(980, 1300, 600, 'rgba(255,120,200,.45)');
      const heart = (cx, cy, s, fill, a) => { x.save(); x.translate(cx - s / 2, cy - s * .43); x.scale(s / 100, s / 100); x.globalAlpha = a; x.fillStyle = fill; x.fill(new Path2D('M50 85 C10 55 0 35 0 22 C0 9 10 0 24 0 C36 0 46 7 50 17 C54 7 64 0 76 0 C90 0 100 9 100 22 C100 35 90 55 50 85Z')); x.restore(); };
      [[130, 330, 90, '#fff', .45], [960, 250, 130, '#fff', .35], [930, 760, 60, '#ff6fb5', .9], [150, 880, 70, '#b59cff', .85], [880, 1010, 44, '#ff8cc8', .9], [210, 1010, 110, '#fff', .35]].forEach(h => heart(...h));
      // photo in an arch
      const img = await new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); if (!usePhoto) return res(null); i.src = D.couple.couplePhoto || ph('couple-end'); });
      const px = 200, py = 190, pw = 680, ph2 = 780;
      x.save(); x.beginPath(); x.moveTo(px, py + ph2); x.lineTo(px, py + pw / 2); x.arc(px + pw / 2, py + pw / 2, pw / 2, Math.PI, 0); x.lineTo(px + pw, py + ph2); x.closePath(); x.shadowColor = 'rgba(60,30,160,.45)'; x.shadowBlur = 50; x.shadowOffsetY = 24; x.fillStyle = '#fff'; x.fill(); x.restore();
      x.save(); x.beginPath(); x.moveTo(px + 12, py + ph2 - 12); x.lineTo(px + 12, py + pw / 2); x.arc(px + pw / 2, py + pw / 2, pw / 2 - 12, Math.PI, 0); x.lineTo(px + pw - 12, py + ph2 - 12); x.closePath(); x.clip();
      if (img) { const s = Math.max((pw - 24) / img.width, (ph2 - 24) / img.height), iw = img.width * s, ih = img.height * s; x.drawImage(img, px + pw / 2 - iw / 2, py + ph2 / 2 - ih / 2, iw, ih); } else { const gg = x.createLinearGradient(px, py, px + pw, py + ph2); gg.addColorStop(0, '#ffb3dc'); gg.addColorStop(1, '#bd9bf5'); x.fillStyle = gg; x.fillRect(px, py, pw, ph2); heart(px + pw / 2, py + ph2 / 2, 320, '#fff', .85); }
      x.restore();
      const days = Math.max(0, Math.round((new Date() - pd(D.couple.together)) / 864e5));
      x.textAlign = 'center'; x.fillStyle = '#4b4aa0'; x.font = 'italic 400 44px Newsreader, Georgia, serif'; x.fillText('A year full of us', W / 2, 130);
      x.fillStyle = '#14106b'; x.font = 'italic 600 104px Fraunces, Georgia, serif'; x.fillText(A + ' & ' + B, W / 2, 1100);
      x.fillStyle = '#c0267f'; x.font = 'italic 400 50px Newsreader, Georgia, serif'; x.fillText(days.toLocaleString('en-IN') + ' days together, and counting', W / 2, 1175);
      x.fillStyle = '#4b4aa0'; x.font = '500 30px Figtree, system-ui, sans-serif'; x.fillText(String(YEAR), W / 2, 1255);
      const st = D.site.studio; if (st && st.name) { x.globalAlpha = .65; x.font = '500 26px Figtree, system-ui, sans-serif'; x.fillText('Made by ' + st.name, W / 2, 1305); x.globalAlpha = 1; }
      return c;
      };
      let c = await paint(true), blob = null, plain = false;
      try { blob = await new Promise((res, rej) => { try { c.toBlob(res, 'image/png'); } catch (err) { rej(err); } }); }
      catch (err) { c = await paint(false); plain = true; blob = await new Promise(res => c.toBlob(res, 'image/png')); }
      if (!blob) throw new Error('blob');
      const file = new File([blob], A + '-and-' + B + '-' + YEAR + '.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: A + ' & ' + B }); toast('Card shared.'); return; } catch (e) { if (e.name === 'AbortError') return; } }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast(plain ? 'Card saved without the photo. Open the site through its web link to include the photo.' : 'Your card is saved to your downloads.');
    } catch (e) { toast('Could not make the card. Please try again in Chrome or Safari.'); console.error(e); }
    finally { btn.disabled = false; btn.textContent = 'Save our card'; }
  }

  /* ---------- floating hearts in the backdrop ---------- */
  safe('hearts', () => {
    const box = $('#hearts'), HP = 'M50 85 C10 55 0 35 0 22 C0 9 10 0 24 0 C36 0 46 7 50 17 C54 7 64 0 76 0 C90 0 100 9 100 22 C100 35 90 55 50 85Z', G = ['hgp', 'hgv', 'hgm'];
    const r = (a, b) => a + Math.random() * (b - a); let html = '';
    const heart = (fill, extra = '') => `<svg viewBox="0 0 100 86"><path d="${HP}" fill="${fill}"/>${extra}</svg>`;
    for (let i = 0; i < 16; i++) { // soft, pale glass hearts across the whole sky
      html += `<div class="p" style="--x:${r(0, 94)}%;--y:${r(0, 90)}%;--s:${r(28, 120)}px;--d:${r(11, 22)}s;--dl:-${r(0, 14)}s;--r:${r(-25, 25)}deg">${heart('#fff')}</div>`;
    }
    for (let i = 0; i < 8; i++) { // glossy pink and purple hearts
      const s = r(22, 62), x = i < 5 ? r(62, 94) : r(4, 55), y = r(8, 84);
      html += `<div class="h" style="--x:${x}%;--y:${y}%;--s:${s}px;--d:${r(8, 15)}s;--dl:-${r(0, 12)}s;--r:${r(-20, 20)}deg">${heart('url(#' + G[i % 3] + ')', '<ellipse cx="30" cy="22" rx="15" ry="7" fill="#fff" opacity=".5" transform="rotate(-30 30 22)"/>')}</div>`;
    }
    for (let i = 0; i < 6; i++) html += `<div class="bk" style="--x:${r(0, 90)}%;--y:${r(0, 90)}%;--s:${r(60, 150)}px;--d:${r(12, 22)}s;--dl:-${r(0, 10)}s"></div>`;
    box.innerHTML = html;
  });

  /* ---------- footer, demo theme switcher, chapter list ---------- */
  safe('footer', () => {
    const st = D.site.studio;
    $('#foot').innerHTML = `${D.site.demo ? `<div class="themer" role="group" aria-label="Preview colour themes"><button data-t="bloom">Bloom</button><button data-t="ocean">Ocean</button><button data-t="twilight">Twilight</button></div>` : ''}
      <p>${esc(A)} and ${esc(B)}, ${YEAR}. ${st && st.name ? `Made with care by <a href="${esc(st.url)}" rel="noopener">${esc(st.name)}</a>.` : ''}</p>`;
    $('#foot').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) setTheme(b.dataset.t); });
    setTheme(document.documentElement.dataset.theme);
    $('#sheetList').innerHTML = CH.filter(c => $('#' + c[0])).map(c => `<li><a href="#${c[0]}">${esc(c[1])}</a></li>`).join('');
  });

  /* ==========================================================================
     Pages: every chapter is its own page, with a veil transition and pager
     ========================================================================== */
  const pages = CH.filter(c => $('#' + c[0])); let cur = -1;
  window.__paged = true;
  pages.forEach((p, i) => {
    const prev = pages[i - 1], next = pages[i + 1];
    $('#' + p[0]).insertAdjacentHTML('beforeend', `<nav class="pager" aria-label="Page navigation">
      ${prev ? `<a class="prev" href="#${prev[0]}"><small>Previous</small><b>&#8249; ${esc(prev[1])}</b></a>` : '<span></span>'}
      <span class="pg">Page ${i + 1} of ${pages.length}</span>
      ${next ? `<a class="next" href="#${next[0]}"><small>Next</small><b>${esc(next[1])} &#8250;</b></a>` : ''}</nav>`);
  });
  function go(id, instant) {
    const i = pages.findIndex(p => p[0] === id); if (i < 0 || i === cur) return;
    const swap = () => {
      pages.forEach((p, j) => $('#' + p[0]).classList.toggle('is-active', j === i)); cur = i;
      scrollTo({ top: 0, behavior: 'instant' }); document.documentElement.dataset.pg = pages[i][0];
      $('#progress').style.transform = `scaleX(${(i + 1) / pages.length})`;
    };
    if (instant || reduce || cur < 0) return swap();
    $('#veilT').textContent = pages[i][1]; $('#veil').classList.add('on');
    setTimeout(() => { swap(); setTimeout(() => $('#veil').classList.remove('on'), 380); }, 340);
  }
  addEventListener('hashchange', () => { if (document.body.classList.contains('is-in')) go(location.hash.slice(1) || 'story'); });
  go('story', true);
})();
