// עדכון חלקי של המסך: משנים רק מה שהשתנה, כדי שתנועה, מיקוד וסרטים ימשיכו בין עדכון לעדכון.
// data-k = זהות של רכיב, data-x = כשהוא יוצא הוא נמוג, data-keep = ציור כבד שלא נוגעים בתוכו
const CALM = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const EASE = {out:'cubic-bezier(.22,1,.36,1)', in:'cubic-bezier(.55,0,1,.45)', pop:'cubic-bezier(.34,1.56,.64,1)'};
const kOf = n => n.nodeType === 1 ? n.getAttribute('data-k') : null;
const ghost = el => { // הרכיב הישן נשאר רגע על המסך ונמוג, מחוץ לדף עצמו
  if (CALM() || !el.isConnected) return; const r = el.getBoundingClientRect(); if (!r.height || r.top > innerHeight) return;
  const w = document.createElement('div'), c = el.cloneNode(true), les = el.closest('.les'); w.className = 'ghost les'; w.inert = true; w.setAttribute('aria-hidden', 'true');
  w.style.cssText = `${les?.getAttribute('style') || ''};top:${r.top}px;left:${r.left}px;width:${r.width}px;height:${r.height}px`;
  c.removeAttribute('data-k'); c.classList.remove('ent'); c.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); w.append(c); document.body.append(w); c.scrollTop = el.scrollTop;
  w.animate([{opacity:1, transform:'none'}, {opacity:0, transform:'translateX(24px)'}], {duration:140, easing:EASE.in, fill:'both'}).onfinish = () => w.remove(); setTimeout(() => w.remove(), 400);
};
const morphOne = (a, b) => {
  if (a.nodeType !== 1) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
  for (const {name, value} of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  for (const {name} of [...a.attributes]) if (!b.hasAttribute(name) && name !== 'open') a.removeAttribute(name);
  if (b.hasAttribute('data-keep')) return;
  if (a.nodeName === 'TEXTAREA') { if (a.value !== b.value) a.value = b.value; return; }
  morphIn(a, b);
};
const morphIn = (a, b) => {
  const want = new Set([...b.children].map(kOf).filter(Boolean)), old = {};
  for (const c of [...a.children]) { const k = kOf(c); if (!k) continue; if (want.has(k)) old[k] = c; else { if (c.hasAttribute('data-x')) ghost(c); c.remove(); } }
  let p = a.firstChild;
  for (const n of [...b.childNodes]) {
    const k = kOf(n), o = k && old[k];
    if (o && o.nodeName === n.nodeName) { delete old[k]; if (o === p) p = p.nextSibling; else a.insertBefore(o, p); morphOne(o, n); }
    else if (!k && p && !kOf(p) && p.nodeName === n.nodeName) { const q = p; p = p.nextSibling; morphOne(q, n); }
    else a.insertBefore(n, p);
  }
  while (p) { const q = p.nextSibling; p.remove(); p = q; }
  for (const k in old) if (old[k].isConnected && ![...b.children].some(c => kOf(c) === k)) old[k].remove();
};
const morph = (el, html) => { const t = document.createElement('template'); t.innerHTML = html; morphIn(el, t.content); };
// רכיבים שזזו ממקום למקום בעדכון מחליקים מהמקום הישן לחדש. from = מקום התחלה לרכיב חדש
const glide = (sel, fn, ms = 250, from = {}) => {
  const at = {}; document.querySelectorAll(sel).forEach(e => { if (kOf(e)) at[kOf(e)] = e.getBoundingClientRect(); }); fn(); if (CALM()) return;
  document.querySelectorAll(sel).forEach(e => { const k = kOf(e), o = from[k] || at[k]; if (!o || e.classList.contains('drag')) return; const r = e.getBoundingClientRect(), x = o.left - r.left, y = o.top - r.top; if (Math.abs(x) + Math.abs(y) < 2) return; e.style.zIndex = from[k] ? 3 : ''; e.animate([{transform:`translate(${x}px,${y}px)`}, {transform:'none'}], {duration:ms, easing:EASE.out, composite:'add'}).onfinish = () => { e.style.zIndex = ''; }; });
};
// מילה אחר מילה. מילים שכבר מופיעות לא מונפשות שוב
const byWord = (t, k = 1) => t.split(' ').map((w, i) => `<span class="wd" style="--i:${Math.min(i, 12) * k}">${w}</span>`).join(' ');
// גל קול חי. כל דגימה דוחפת עמודה חדשה
const wave = {v:[], push(x) {
  const c = document.querySelector('canvas.wv'); if (!c) { this.v = []; return; } this.v.push(x); const W = c.width, H = c.height, g = c.getContext('2d'), n = 34, s = W / n; if (this.v.length > n) this.v.splice(0, this.v.length - n);
  g.clearRect(0, 0, W, H); g.fillStyle = getComputedStyle(c).color;
  if (CALM()) { g.beginPath(); g.roundRect?.(0, H / 2 - 6, Math.max(12, W * x), 12, 6); g.fill(); return; }
  for (let i = 0; i < n; i++) { const a = this.v[this.v.length - 1 - i] || 0, h = Math.max(s * .45, a * H * .94), k = 1 - i / n * .75; g.globalAlpha = k; g.beginPath(); const y = (H - h) / 2, xx = i * s + s * .275; g.roundRect ? g.roundRect(xx, y, s * .45, h, s * .225) : g.rect(xx, y, s * .45, h); g.fill(); } g.globalAlpha = 1;
}, reset() { this.v = []; }};
const wvc = '<canvas class="wv" data-k="wv" width="560" height="112" aria-hidden="true"></canvas>';
