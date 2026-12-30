window.SITE = {key:"phc_vgcn2u6mxrHh7bMuXo5LTSiMFJAxPzLHdYaHXYJxT8yb", host:'https://eu.i.posthog.com', ui:'https://eu.posthog.com', owner:'ניסן', version:'2026-12-30.205042'};
// גרסת החברים: הסכמה, קישור אישי, מדידה, ושאלה בנגיעה אחת. בלי הסכמה שום דבר לא נטען ולא נשלח
const TR = (() => {
  const C = {...window.SITE, version:document.querySelector('meta[name=ver]')?.content || window.SITE?.version}, ls = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { return null; } };
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), day = () => new Date().toDateString();
  // ?m=dani בקישור אומר מי נכנס. הקוד נשאר בכתובת, כדי שיישמר גם בקיצור במסך הבית
  // אותו שם נכתב תמיד אותו דבר, גם אם וואטסאפ הוסיף נקודה או שהאות הראשונה גדולה. הקישור הראשון במכשיר קובע
  const code = (new URLSearchParams(location.search).get('m') || '').trim().toLowerCase().replace(/\s+/g, '-').replace(/[.,;:!?״"')\]]+$/, '').slice(0, 40); if (code && !ls('am-code')) ls('am-code', code);
  const who = () => ls('am-code') || ls('am-name') || '', ok = () => ls('am-consent') === '1';
  // באייפון ספארי מוחק מה שאתר שמר, אחרי שבעה ימי שימוש בלי כניסה אליו. סמל במסך הבית פטור מזה.
  // הסמל נשמר עם ההתקדמות בתוך הכתובת שלו, ובפתיחה הראשונה ממנו היא נטענת
  const SK = 'amharic-stories-1', IPH = /iPhone|iPad|iPod/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1, alone = () => !!navigator.standalone || matchMedia('(display-mode:standalone)').matches;
  const b64 = { to:t => btoa(Array.from(new TextEncoder().encode(t), c => String.fromCharCode(c)).join('')).replace(/[+/=]/g, c => ({'+':'-', '/':'_', '=':''})[c]), from:t => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/[-_]/g, c => c === '-' ? '+' : '/')), c => c.charCodeAt(0))) };
  const pack = () => { const s = JSON.parse(ls(SK) || '{}'), {place, said, pr, pk, words = {}, ...o} = s; return b64.to(JSON.stringify({s:{...o, words:Object.fromEntries(Object.entries(words).map(([k, w]) => [k, [w.b, w.d, w.n, w.l]])), said:(said || []).slice(-30)}, k:[ls('am-consent'), ls('am-name'), ls('am-first'), ls('am-visits')]})); };
  try { if (location.hash.startsWith('#p=')) { if (!ls(SK)) { const {s, k} = JSON.parse(b64.from(location.hash.slice(3))); s.words = Object.fromEntries(Object.entries(s.words || {}).map(([w, [b, d, n, l]]) => [w, {b, d, n, l, t:1}])); ls(SK, JSON.stringify(s)); ['am-consent', 'am-name', 'am-first', 'am-visits'].forEach((x, i) => { if (k?.[i] != null && ls(x) === null) ls(x, k[i]); }); ls('am-home', '1'); ls('am-moved', '1'); } history.replaceState(null, '', location.pathname + location.search); } } catch {}
  const Q = [], LOG = window.__tr = []; let up = false, seen = 0, active = 0, scr = '', scrAt = 0, n = 0, t0 = 0;
  const send = (e, p, o) => { p = {...p, screen:p?.screen || scr}; LOG.push([e, p]); if (LOG.length > 400) LOG.shift(); up ? posthog.capture(e, p, o) : Q.push([e, p]); };
  const ev = (e, p, o) => { if (ok()) try { send(e, p, o); } catch {} };
  const start = () => {
    if (up || !ok()) return; seen = document.hidden ? 0 : Date.now();
    const v = +ls('am-visits') + 1, last = +ls('am-last'), first = +ls('am-first') || Date.now(); ls('am-visits', v); ls('am-last', Date.now()); ls('am-first', first);
    ev('open', {visit:v, days_since_last:last ? Math.round((Date.now() - last) / 864e5) : null, days_since_first:Math.round((Date.now() - first) / 864e5), installed:alone(), moved:ls('am-moved') === '1', version:C.version});
    if (!C.key) return; const s = document.createElement('script'); s.src = 'ph.js'; s.onload = () => {
      posthog.init(C.key, {defaults:'2026-08-30', api_host:C.host, ui_host:C.ui, person_profiles:'always', persistence:'localStorage', autocapture:true, rageclick:true, capture_dead_clicks:true, enable_heatmaps:true, capture_pageview:true, capture_pageleave:true, capture_exceptions:true, capture_performance:true, disable_surveys:true,
        before_send:e => { if (e && e.event !== '$snapshot') for (const k of ['properties', '$set', '$set_once']) { const j = e[k] && JSON.stringify(e[k]); if (j?.includes('#p=')) e[k] = JSON.parse(j.replace(/#p=[\w-]*/g, '')); } return e; }, // ההתקדמות שבכתובת הסמל לא נשלחת
        session_recording:{maskAllInputs:true, maskTextSelector:'.ph-mask', blockSelector:'.ph-no-capture'}});
      if (who()) posthog.identify('friend:' + who(), {name:who(), by:ls('am-code') ? 'link' : 'typed'});
      posthog.register({app_version:C.version}); up = true; Q.splice(0).forEach(([e, p]) => posthog.capture(e, p));
    }; document.head.append(s);
  };
  // זמן פעיל: רק כשהדף על המסך. נשלח בכל פעם שיוצאים ממנו
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (seen) { const s = Math.round((Date.now() - seen) / 1000); active += s; seen = 0; ev('leave', {seconds:s, active_total:active, screens:n}, {transport:'sendBeacon'}); } }
    else { if (!seen) { seen = Date.now(); ev('back', {}); } }
  });
  // הדפדפן יכול לפתוח גרסה ישנה מהזיכרון שלו. בודקים מול האתר, ומרעננים פעם אחת לכל גרסה, אף פעם לא באמצע שיעור
  let nv = '', asked = 0, busy = false; const upd = () => { try { const [v0, t0] = (sessionStorage.getItem('am-up') || '').split('|'); if (!nv || busy || v0 === nv && Date.now() - t0 < 6e5) return; sessionStorage.setItem('am-up', nv + '|' + Date.now()); const v = nv; nv = ''; ev('updated', {from:C.version, to:v}); fetch(location.href.split('#')[0], {cache:'reload'}).catch(() => {}).then(() => location.reload()); } catch {} };
  const fresh = async () => { if (Date.now() - asked < 3e5) return; asked = Date.now(); try { const v = (await (await fetch('version.json?t=' + asked, {cache:'no-store'})).json()).v; if (v && v !== C.version) { nv = v; upd(); } } catch {} };
  addEventListener('load', fresh); document.addEventListener('visibilitychange', () => { if (!document.hidden) fresh(); });
  addEventListener('error', e => ev('js_error', {m:String(e.message).slice(0, 200), at:(e.filename || '').split('/').pop() + ':' + e.lineno}));
  addEventListener('unhandledrejection', e => ev('js_error', {m:String(e.reason?.message || e.reason).slice(0, 200), at:'promise'}));

  // איך זה מרגיש: פעם ביום, אחרי תחנה או שיעור
  let F = {st:'ask', v:''};
  const ASK = {good:['כיף', 'מה הכי אהבת?'], ok:['בסדר', 'מה היה חסר?'], bad:['מתסכל', 'מה הפריע או בלבל?']};
  const box = (h, b) => `<div class="tip fbk" data-k="fbk" data-keep="${F.st}">${h}${b}</div>`;
  const card = () => { if (!ok() || F.st === 'ask' && ls('am-fb') === day()) return '';
    return F.st === 'ask' ? box('<h3>איך זה מרגיש עד עכשיו?</h3>', `<div class="fb3">${Object.entries(ASK).map(([k, v]) => `<button class="sec" data-fbk="${k}">${v[0]}</button>`).join('')}</div>`)
      : F.st === 'why' ? box(`<h3>${ASK[F.v][1]}</h3>`, `<textarea id="fbt" class="ph-no-mask" rows="2" maxlength="600" placeholder="מילה או שתיים מספיקות" aria-label="${ASK[F.v][1]}"></textarea><div class="fb3"><button class="sec" data-fbk="skip">לדלג</button><button class="sec pri2" data-fbk="send">לשלוח</button></div>`)
      : box('', `<p role="status">תודה. ${C.owner} יראה את זה.</p>`); };
  const redraw = () => { const e = document.querySelector('.fbk'); if (e) e.outerHTML = card(); const b = document.querySelector('.les .body'); if (b) b.scrollTop = b.scrollHeight; };
  // בהגדרות: לכתוב בכל רגע, ולהחליט אם לשתף
  const settings = () => `<section class="trs"><h2>גרסת ניסיון</h2>${ok() ? `<p class="mut">משהו לא עובד, או שיש לך רעיון? ${C.owner} יקרא את זה.</p><textarea id="trt" rows="3" maxlength="1000" placeholder="מה היית משנה?" aria-label="מה היית משנה?"></textarea><button class="sec go2" data-trs="1">לשלוח ל${C.owner}</button>` : ''}
    <button class="set" role="switch" aria-checked="${ok()}" data-tron="1"><span><b>לשתף איך משתמשים</b><br><span class="mut">עוזר להבין איפה נתקעים. בלי הקלטות קול.</span></span><span class="sw"></span></button><p class="mut"><a href="privacy.html">מה נאסף, ואיך מוחקים</a></p></section>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-fbk],[data-trs],[data-tron]'); if (!b) return; const d = b.dataset;
    if (d.fbk) { if (ASK[d.fbk]) { F = {st:'why', v:d.fbk}; ls('am-fb', day()); ev('feeling', {v:d.fbk}); } else { const t = document.getElementById('fbt')?.value.trim(); if (d.fbk === 'send' && t) ev('feedback', {v:F.v, text:t, from:'card'}); F.st = 'thx'; } redraw(); document.getElementById('fbt')?.focus({preventScroll:true}); }
    else if (d.trs) { const a = document.getElementById('trt'), t = a.value.trim(); if (!t) return a.focus(); ev('feedback', {text:t, from:'settings'}); a.value = ''; b.textContent = 'נשלח, תודה'; setTimeout(() => { if (b.isConnected) b.textContent = `לשלוח ל${C.owner}`; }, 2500); }
    else { const on = !ok(); if (!on) { ev('stopped', {}); if (up) posthog.opt_out_capturing(); } ls('am-consent', on ? '1' : '0'); if (on) { if (up) posthog.opt_in_capturing(); else start(); } b.setAttribute('aria-checked', on); }
  });

  const keep = st => !IPH || alone() || !/Safari\//.test(navigator.userAgent) || ls('am-home') === '1' || Date.now() < +ls('am-later') || !Object.keys(st).length ? '' : '<button class="rowb" data-k="home1" data-home1="1"><span class="tile gray"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM12 8v6M9 11h6"/></svg></span><span class="nm"><b>לשמור על ההתקדמות</b>שבוע בלי כניסה, והאייפון עלול למחוק אותה</span><span class="pill">איך?</span></button>';
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-home1]')) return; const was = location.href, app = document.getElementById('app'), w = document.createElement('div'); w.id = 'wel'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'welh');
    ev('home_open', {}); if (up) posthog.stopSessionRecording(); // הכתובת עם ההתקדמות לא נכנסת להקלטת המסך
    try { history.replaceState(history.state, '', location.pathname + '?m=' + encodeURIComponent(ls('am-code') || '') + '#p=' + pack()); } catch {}
    w.innerHTML = `<div class="wb"><img src="img/icon-180.png" alt="" style="border-radius:22px;width:96px;height:96px;margin:32px auto 16px"><h1 id="welh" tabindex="-1">סמל במסך הבית</h1><p>ההתקדמות עוברת לסמל ונשארת שם. מעכשיו נכנסים ממנו.</p><ol class="num" style="margin-top:24px"><li>לחץ על כפתור השיתוף של ספארי: ריבוע עם חץ למעלה.</li><li>גלול ובחר ״הוספה למסך הבית״.</li><li>לחץ ״הוספה״, ופתח את הסמל.</li></ol></div><div class="wf"><button class="go" data-hm="1">הוספתי</button><button class="lnk" data-hm="0">לא עכשיו</button></div>`;
    app.inert = true; document.body.append(w); w.querySelector('h1').focus({preventScroll:true});
    w.addEventListener('click', x => { const b = x.target.closest('[data-hm]'); if (!b) return; if (b.dataset.hm === '1') ls('am-home', '1'); else ls('am-later', Date.now() + 3 * 864e5); try { history.replaceState(history.state, '', was); } catch {} if (up) posthog.startSessionRecording(); ev('home_' + (b.dataset.hm === '1' ? 'done' : 'later'), {}); app.inert = false; w.remove(); document.querySelector('[data-home1]')?.remove(); });
  });

  // מסך ההסכמה, פעם אחת
  const ask = () => {
    const w = document.createElement('div'); w.id = 'wel'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'welh');
    w.innerHTML = `<div class="wb"><img src="img/s-gran.webp" alt=""><h1 id="welh" tabindex="-1">גרסת ניסיון לחברים</h1><p>${C.owner} בונה דרך ללמוד אמהרית מסיפורים, והניסיון שלך יעזור לשפר אותה.</p>
     <div class="wl"><p><b>כדי להבין איפה נתקעים, נשמרים:</b></p><ul><li>מתי נכנסים, כמה זמן ומה פותחים</li><li>תשובות, טעויות ושחזור של המסך</li></ul><p><b>לא נשמרים:</b> הקלטות קול, והערות שכותבים באפליקציה.</p>${ls('am-code') ? `<p>הקישור שקיבלת אישי, אז ${C.owner} יידע ממי המידע.</p>` : `<label for="weln">שם, לא חובה</label><input id="weln" maxlength="30" autocomplete="given-name">`}</div>
     </div><div class="wf"><button class="go" data-y="1">אני מעל גיל 18, וזה בסדר מבחינתי</button><button class="lnk" data-y="0">להיכנס בלי לשתף מידע</button><a href="privacy.html">כל הפרטים</a></div>`;
    const app = document.getElementById('app'); app.inert = true; document.body.append(w); w.querySelector('h1').focus({preventScroll:true});
    w.addEventListener('click', e => { const b = e.target.closest('[data-y]'); if (!b) return; const nm = w.querySelector('input')?.value.trim(); if (b.dataset.y === '1') { if (nm) ls('am-name', nm); ls('am-consent', '1'); } else ls('am-consent', '0'); app.inert = false; w.remove(); start(); const h = app.querySelector('h1,h2'); h?.focus({preventScroll:true}); });
  };
  const boot = () => { if (ls('am-consent') !== null) return start(); const t = setInterval(() => { if (!document.getElementById('intro')) { clearInterval(t); ask(); } }, 120); };
  addEventListener('DOMContentLoaded', boot);
  // כפתור החזרה של אנדרואיד, והחלקה חזרה באייפון: יוצאים מהשיעור הביתה, ולא מהאתר
  let back = null, held = false; const deep = (on, f) => { back = on ? f : null; if (on && !held) { held = true; try { history.pushState({in:1}, ''); } catch {} } };
  addEventListener('popstate', () => { if (!held) return; held = false; if (back) { const f = back; back = null; f(); } else history.back(); });
  return {ev, card, settings, deep, keep,
    // מסך חדש: מה נפתח, וכמה זמן היה הקודם
    scr(k, p) { t0 = Date.now(); busy = !!p && 'ph' in p; if (k === scr) return; const was = scr, s = scrAt ? Math.round((Date.now() - scrAt) / 1000) : 0; scr = k; scrAt = Date.now(); n++; if (up) posthog.register({screen:k}); ev('screen', {...p, screen:k, from:was, from_seconds:s}); if (nv) setTimeout(upd, 50); },
    ms: () => Date.now() - t0, mark: () => { t0 = Date.now(); }};
})();
