// תשובות נוספות שמתקבלות לכל מילה בעברית, מעבר למילה שבשיעור
const ALSO = {'ሰላም':['ጤና ይስጥልኝ','ታዲያስ'],'እንዴት':['እንደምን'],'አያቴ':['ሴት አያቴ','ወንድ አያቴ'],'ነዎት':['ነህ','ነሽ','ኖት'],'ደህና':['ጥሩ','ደና'],'ና':['ነይ','ይምጡ','ና እዚህ'],'ተቀመጥ':['ቁጭ በል','ይቀመጡ','ተቀመጪ'],'ትፈልጋለህ':['ትፈልጊያለሽ','ይፈልጋሉ'],'አዎ':['አዎን'],'አመሰግናለሁ':['እግዚአብሔር ይስጥልኝ','እግዜር ይስጥልኝ','በጣም አመሰግናለሁ'],'ይህች':['ይቺ','ይህቺ'],'ነጭ':['ነጭ ነው'],'የት':['የት ነው','ወዴት'],'ስር':['ከስር','በታች','ታች','ከታች'],'ላይ':['እላይ','በላይ'],'አይደለችም':['አይደለም'],'አንድ':['አንዲት'],'ልጄ':['ወንድ ልጄ'],'አየ':['ተመለከተ'],'ውስጥ':['በውስጥ'],'ይህ':['ይሄ','ይህ ነው'],'እናቴ':['እማዬ','እማ','እምዬ'],'አባቴ':['አባዬ','አባ','አባብዬ'],'እወዳለሁ':['አፈቅራለሁ','እወድሃለሁ','እወድሻለሁ'],'ጓደኛሞች':['ጓደኞች'],'በጣም':['እጅግ','እጅግ በጣም'],'ቀስ ብሎ':['ቀስ በቀስ','በዝግታ','በቀስታ','ቀስ'],'ግን':['ነገር ግን','ዳሩ ግን'],'በመጨረሻ':['በመጨረሻም','በስተመጨረሻ'],'አሸነፈ':['ረታ'],'እና':['እንዲሁም'],'ሄደ':['ተጓዘ'],'ፈለገ':['ፈልጎ ነበር'],'ሌላ':['ሌላ አንድ'],'ከዚያም':['ከዚያ','ከዛ','ከዛም'],'ነበር':['ነበረ'],'ሦስት':['ሶስት','3'],'ሁለት':['2'],'አራት':['4'],'አምስት':['5'],'ስድስት':['6'],'ሰባት':['7'],'ስምንት':['8'],'ዘጠኝ':['9'],'አሥር':['አስር','10']};
ALSO['አንድ'].push('1');
// אותיות שנשמעות זהה מאוחדות לאותה אות
const homo = s => [...s.normalize('NFC')].map(c => { let p = c.codePointAt(0); const row = p & ~7, v = p & 7; const to = {0x1210:0x1200, 0x1280:0x1200, 0x1220:0x1230, 0x12d0:0x12a0, 0x1340:0x1338}[row]; if (to) p = to + v; if (p === 0x1203) p = 0x1200; if (p === 0x12a3) p = 0x12a0; return String.fromCodePoint(p); }).join('').replace(/[^\u1200-\u135a0-9 ]/g, ' ').replace(/ +/g, ' ').trim();
const ROW = {0x1200:'ה',0x1208:'ל',0x1218:'מ',0x1228:'ר',0x1230:'ס',0x1238:'ש',0x1240:'ק',0x1260:'ב',0x1268:'ב',0x1270:'ת',0x1278:'צ׳',0x1290:'נ',0x1298:'נְי',0x12a0:'א',0x12a8:'כ',0x12b8:'ה',0x12c8:'ו',0x12d8:'ז',0x12e0:'ז׳',0x12e8:'י',0x12f0:'ד',0x1300:'ג׳',0x1308:'ג',0x1320:'ט',0x1328:'צ׳',0x1330:'פ',0x1338:'צ',0x1348:'פ',0x1350:'פ'};
const toHeb = s => [...homo(s)].map(c => { const p = c.codePointAt(0), k = p & ~7, r = ROW[k]; return !r ? c : (k === 0x12a0 || k === 0x1200) && !(p & 7) ? r + (k === 0x1200 ? 'ָ' : 'ַ') : r + ['ֶ','וּ','ִי','ָ','ֵ','ְ','וֹ','ְוָ'][p & 7]; }).join('');

/* ---------- מה לתקן: הסבר לכל צליל ---------- */
const HARD = {0x1320:0x1270, 0x1240:0x12a8, 0x1328:0x1278, 0x1338:0x1230, 0x1330:0x1350}; // צליל פוקע -> המקבילה הרכה שלו
const HOWC = {0x1228:'גלגל את הר׳ בקצה הלשון, כמו בספרדית, ולא בגרון.', 0x12c8:'עגל שפתיים, כמו W באנגלית. זה לא צליל של ב׳ רפה.', 0x1298:'נ׳ ומיד י׳, כמו באמצע המילה ״קניון״.', 0x1238:'ש׳ רגילה וברורה.', 0x1200:'ה׳ עם נשיפה קלה. לא להשמיט אותה.', 0x1300:'ג׳, כמו במילה ״ג׳ירפה״.', 0x1278:'צ׳ רכה, עם מעט אוויר.', 0x1260:'ב׳ דגושה, בשפתיים סגורות.', 0x1348:'פ׳ רפה, בשיניים על השפה.', 0x12e8:'י׳ ברורה, כמו במילה ״יד״.'};
const HOWV = ['תנועה קצרה ורפה, בין אַ לבין אֶ.', 'אוּ, בשפתיים עגולות.', 'אִי ברורה.', 'אָה פתוחה, קצת יותר ארוכה.', 'אֵה מתוחה, קרובה ל״אֵי״.', 'כמעט בלי תנועה, קצר מאוד.', 'אוֹ עגולה.', 'עגל שפתיים ועבור מהר לאָה.'];
const tipFor = l => {
  const p = l.c.codePointAt(0), row = p & ~7, v = p & 7, a = l.alt ? l.alt.codePointAt(0) : 0, ar = a & ~7, av = a & 7, me = toHeb(l.c), it = a ? toHeb(l.alt) : '';
  if (!a) return `לא שמעתי את ״${me}״. ${v === 5 ? HOWC[row] || 'הוא קצר, אבל צריך להישמע.' : 'אמור אותו ברור יותר.'}`;
  const got = `שמעתי ״${it}״ במקום ״${me}״. `;
  if (ar !== row) return got + (HARD[row] ? HARD[row] === ar ? 'זה צליל פוקע: עצור את האוויר בגרון, ושחרר בפקיעה קטנה בלי נשיפה.' : 'זה צליל פוקע, חזק ויבש.' : HARD[ar] === row ? 'כאן הצליל רך, עם מעט אוויר ובלי פקיעה.' : HOWC[row] || 'הקשב לדוגמה ושים לב לצליל הזה.');
  return got + HOWV[v];
};

/* ---------- מיקרופון, קובץ ומנוע ---------- */
const UA = navigator.userAgent, IOS = /iPhone|iPad|iPod/.test(UA) || /Macintosh/.test(UA) && navigator.maxTouchPoints > 1;
// שיחה עם מנוע המודלים. on נקרא עם אחוזי ההורדה
const Brain = {
  w: null, n: 0, wait: {}, pct: {}, on: null, main: null,
  start() {
    if (this.w || this.main) return;
    try { this.w = new Worker('engine.js?v=8a3299d7'); } catch { return this.local(); }
    this.w.onmessage = ({data:d}) => { this.pet(); if (d.w) { this.pct[d.w] = d.p; this.on?.(d.w, d.p); return; } const p = this.wait[d.id]; delete this.wait[d.id]; this.pet(); d.e ? p?.no(Error(d.e)) : p?.ok(d.r); };
    this.w.onerror = () => { if (this.main) return; this.w = null; const old = Object.values(this.wait); this.wait = {}; this.local(); old.forEach(p => this.ask(p.f, p.a).then(p.ok, p.no)); };
  },
  // מנוע שהשתתק, למשל כי נגמר הזיכרון בטלפון: סוגרים אותו ומחזירים תשובה, והניסיון הבא מתחיל מחדש
  dog:0, pet() { clearTimeout(this.dog); if (!Object.keys(this.wait).length) return; this.dog = setTimeout(() => { const old = Object.values(this.wait); this.wait = {}; this.pct = {}; this.w?.terminate(); this.w = null; old.forEach(p => p.no(Error('timeout'))); }, 60000); },
  local() { const add = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(Error('net')); document.head.append(s); }); this.main = (async () => { for (const f of ['ort.wasm.min.js', 'engine.js?v=8a3299d7']) await add(f); return ENGINE; })(); this.main.catch(() => { this.main = null; }); return this.main; },
  ask(f, a) {
    this.start(); if (this.main) return this.main.then(E => E(f, a, (w, p) => { this.pct[w] = p; this.on?.(w, p); }));
    const id = ++this.n; return new Promise((ok, no) => { this.wait[id] = {ok, no, f, a}; this.w.postMessage({id, f, a}); this.pet(); });
  },
  load(w) { return this.ask('load', {w}); }, ready(w) { return this.pct[w] === 100; }
};
const Mic = {
  app: IOS ? !/Safari\//.test(UA) : /; wv\)|Electron|Claude\//.test(UA), // דפדפן שבתוך אפליקציה אחרת
  off: false, stopNow: null, ac: null,
  get mode() { return this.app || this.off || !navigator.mediaDevices?.getUserMedia ? 'file' : 'mic'; },
  // חיבור חדש לקול בכל הקלטה. חיבור שנשאר פתוח ״נרדם״ באייפון אחרי שיוצאים מהדף וחוזרים, וגם מחליש את ההשמעה
  dead: true, ctx() { const AC = window.AudioContext || window.webkitAudioContext; if (!this.ac || this.dead || this.ac.state === 'closed') { this.shutAc(); this.ac = new AC(); this.dead = false; } this.ac.resume?.()?.catch?.(() => {}); return this.ac; },
  shutAc() { this.dead = true; try { const p = this.ac?.state !== 'closed' && this.ac?.close(); p?.catch?.(() => {}); } catch {} },
  // פותח את המיקרופון ומעביר כל קטע קול ל-block. מחזיר פונקציה שסוגרת
  async open(block, keep) {
    const ac = this.ctx(), st = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false, noiseSuppression:false, autoGainControl:true, channelCount:1}});
    await ac.resume?.(); const src = ac.createMediaStreamSource(st), pr = ac.createScriptProcessor(2048, 1, 1); let on = true;
    pr.onaudioprocess = e => { if (!on) return; const d = new Float32Array(e.inputBuffer.getChannelData(0)); let s = 0; for (const v of d) s += v * v; block(d, Math.sqrt(s / d.length), d.length / ac.sampleRate); };
    src.connect(pr); pr.connect(ac.destination); return () => { on = false; pr.disconnect(); src.disconnect(); st.getTracks().forEach(t => t.stop()); if (this.ac !== ac) ac.close?.()?.catch?.(() => {}); else if (!keep) this.shutAc(); };
  },
  // הקלטה אחת שנעצרת לבד אחרי שמסיימים לדבר. level מקבל את עוצמת הקול לציור
  record(level, max = 8) {
    return new Promise((ok, no) => {
      const buf = [], lv = []; let t = 0, top = 0, voice = 0, quiet = 0, shut = null, done = false, got = 0, dog = 0, again = 0;
      const end = () => { if (done) return; done = true; clearInterval(dog); this.on = false; this.stopNow = null; shut?.(); ok(resample(glue(buf), this.ac.sampleRate)); }; this.stopNow = end;
      let warm = 0; const heard = (d, r, dt) => { if (done) return; got = Date.now(); this.on = true; if (warm < 2) { warm += dt; if (r < 1e-7 && warm < 1.5) return; warm = 9; } buf.push(d); t += dt; level(Math.min(1, r * 12));
        // מה נחשב דיבור נקבע ביחס לרעש בחדר ולעוצמה של מי שמדבר, ומחושב מחדש על כל ההקלטה, כדי שגם דיבור שקט ייעצר בזמן
        lv.push([r, dt]); if (t > .15) top = Math.max(top, r); const fl = lv.slice(3).map(x => x[0]).sort((a, b) => a - b), th = Math.max((fl[fl.length * .2 | 0] || 0) * 2.5, .003, top * .1); voice = quiet = 0; for (const [q, x] of lv) if (q > th) { voice += x; quiet = 0; } else quiet += x;
        if (t > max || voice > .1 && quiet > 1.1 || voice <= .1 && t > 6) end(); };
      const fail = e => { if (done) return; done = true; clearInterval(dog); this.on = false; this.stopNow = null; shut ? shut() : this.shutAc(); no(e); };
      // המיקרופון נפתח ולא הגיע ממנו קול: פותחים שוב לבד פעם אחת, ורק אז מודיעים
      const go = () => this.open(heard).then(f => { const old = shut; shut = f; old?.(); if (done) return f(); got = Date.now(); clearInterval(dog); dog = setInterval(() => { if (Date.now() - got < (again ? 3500 : 2200)) return; clearInterval(dog); if (buf.length) return end(); if (again++) return fail(Object.assign(Error('no sound'), {name:'NoSound'})); warm = 0; this.dead = true; go(); }, 300); }, fail); go();
    });
  },
  // האזנה רצופה: כל הפסקה קצרה בדיבור סוגרת קטע ושולחת אותו, והמיקרופון ממשיך. נעצר אחרי rest שניות של שקט
  live(level, seg, {gap = .8, rest = 6, long = 14} = {}) {
    return new Promise((ok, no) => {
      let buf = [], pre = [], t = 0, floor = .02, voice = 0, quiet = 0, len = 0, idle = 0, shut = null, done = false;
      const cut = () => { if (voice > .3) seg(resample(glue(buf), this.ac.sampleRate)); buf = []; voice = quiet = len = 0; };
      const end = () => { if (done) return; done = true; this.stopNow = null; cut(); shut?.(); ok(); }; this.stopNow = end;
      this.open((d, r, dt) => {
        t += dt; level(Math.min(1, r * 12)); floor = r < floor ? floor * .7 + r * .3 : floor * (1 + .02 * dt); const loud = r > Math.max(floor * 3.5, .005);
        if (loud) { if (!buf.length) { buf = pre; len = pre.length * dt; pre = []; } voice += dt; quiet = idle = 0; } else { quiet += dt; idle += dt; }
        if (buf.length || loud) { buf.push(d); len += dt; if (quiet > gap || len > long && quiet > .15 || len > long + 4) cut(); } else { pre.push(d); if (pre.length * dt > .35) pre.shift(); }
        if (idle > rest) end();
      }, true).then(f => { shut = f; if (done) f(); }, e => { this.stopNow = null; no(e); });
    });
  },
  stop() { try { this.stopNow?.(); } catch {} },
  // יצאו מהדף באמצע הקלטה: סוגרים את המיקרופון. חלון האישור של המיקרופון לא נחשב יציאה
  on: false, away() { if (this.on) this.stop(); this.dead = true; },
  // סרטון או הקלטה שנבחרו מהטלפון
  async file(f, max = 15) {
    const ac = this.ctx(), b = await f.arrayBuffer(); let a; const dec = x => new Promise((y, n) => { const p = ac.decodeAudioData(x, y, n); p?.then?.(y, n); });
    try { a = await dec(b.slice(0)); } catch { a = await dec(aacFromMp4(b)); }
    return resample(a.getChannelData(0).slice(0, a.sampleRate * max), a.sampleRate);
  }
};
const glue = bs => { const x = new Float32Array(bs.reduce((n, b) => n + b.length, 0)); let p = 0; for (const b of bs) { x.set(b, p); p += b.length; } return x; };
// שינוי קצב הדגימה ל-16000
const resample = (x, rate) => { if (rate === 16000) return x; const k = rate / 16000, n = Math.floor(x.length / k), y = new Float32Array(n), c = Math.min(1, 1 / k) * .95, h = Math.ceil(16 / c); for (let i = 0; i < n; i++) { const p = i * k, a = Math.ceil(p - h), b = Math.floor(p + h); let s = 0; for (let j = Math.max(0, a); j <= Math.min(x.length - 1, b); j++) { const t = (j - p) * c, w = .5 + .5 * Math.cos(Math.PI * (j - p) / h); s += x[j] * w * c * (t ? Math.sin(Math.PI * t) / (Math.PI * t) : 1); } y[i] = s; } return y; };
const wavBlob = x => { const b = new DataView(new ArrayBuffer(44 + x.length * 2)), w = (o, s) => [...s].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); let m = .02; for (const v of x) m = Math.max(m, Math.abs(v)); w(0, 'RIFF'); b.setUint32(4, 36 + x.length * 2, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, 16000, true); b.setUint32(28, 32000, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); w(36, 'data'); b.setUint32(40, x.length * 2, true); x.forEach((v, i) => b.setInt16(44 + i * 2, v / m * 29000, true)); return new Blob([b.buffer], {type:'audio/wav'}); }, wavUrl = x => URL.createObjectURL(wavBlob(x));
// מחלץ את פס הקול (AAC) מתוך סרטון של המצלמה, למקרה שהדפדפן לא פותח אותו לבד
const aacFromMp4 = buf => {
  const d = new DataView(buf), u = new Uint8Array(buf), nm = o => String.fromCharCode(u[o], u[o + 1], u[o + 2], u[o + 3]);
  const kids = (s, e) => { const r = []; while (s + 8 <= e) { let n = d.getUint32(s), h = 8; if (n === 1) { n = Number(d.getBigUint64(s + 8)); h = 16; } if (!n) n = e - s; if (n < 8) break; r.push({t:nm(s + 4), s:s + h, e:Math.min(e, s + n)}); s += n; } return r; };
  const find = (b, ...p) => p.reduce((x, t) => x && kids(x.s, x.e).find(k => k.t === t), b), root = {s:0, e:buf.byteLength};
  for (const tk of kids(find(root, 'moov').s, find(root, 'moov').e).filter(k => k.t === 'trak')) {
    const md = find(tk, 'mdia'), hd = md && find(md, 'hdlr'); if (!hd || nm(hd.s + 8) !== 'soun') continue; const sb = find(md, 'minf', 'stbl'), sd = find(sb, 'stsd'), at = sd.s + 8; if (nm(at + 4) !== 'mp4a') continue;
    let q = -1; for (let i = at; i < sd.e - 4; i++) if (nm(i) === 'esds') { q = i + 8; break; } let ot = 2, fi = 4, ch = 1; if (q > 0) for (let i = q; i < sd.e - 3; i++) if (u[i] === 5) { let j = i + 1; while (u[j] & 128) j++; j++; ot = u[j] >> 3; fi = (u[j] & 7) << 1 | u[j + 1] >> 7; ch = u[j + 1] >> 3 & 15; break; }
    const z = find(sb, 'stsz'), one = d.getUint32(z.s + 4), N = d.getUint32(z.s + 8), sz = i => one || d.getUint32(z.s + 12 + i * 4), c4 = find(sb, 'stco'), c8 = find(sb, 'co64'), nc = d.getUint32((c4 || c8).s + 4), co = i => c4 ? d.getUint32(c4.s + 8 + i * 4) : Number(d.getBigUint64(c8.s + 8 + i * 8)), sc = find(sb, 'stsc'), ns = d.getUint32(sc.s + 4), out = []; let i = 0, e = 0;
    for (let c = 0; c < nc && i < N; c++) { while (e + 1 < ns && d.getUint32(sc.s + 8 + (e + 1) * 12) <= c + 1) e++; let o = co(c); for (let k = d.getUint32(sc.s + 12 + e * 12); k-- && i < N; i++) { const n = sz(i), L = n + 7; out.push(Uint8Array.of(255, 241, (Math.min(ot, 4) - 1) << 6 | fi << 2 | ch >> 2, (ch & 3) << 6 | L >> 11, L >> 3 & 255, (L & 7) << 5 | 31, 252), u.slice(o, o + n)); o += n; } }
    const r = new Uint8Array(out.reduce((a, b) => a + b.length, 0)); let p = 0; for (const b of out) { r.set(b, p); p += b.length; } return r.buffer;
  }
  throw Error('no audio');
};
