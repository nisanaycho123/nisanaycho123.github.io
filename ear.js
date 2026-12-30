const EARSIZE = 25820437, VOXSIZE = 29667154, MODELV = '/m-ac4185/';
// Credits: credits.txt
// האוזן של האפליקציה: מודל זיהוי אמהרית קטן שרץ כולו על המכשיר. ההקלטה לא נשלחת לשום מקום.
// המודל: abdissa-png/amharic-asr-small (Apache 2.0), מוקטן ל-8 ביט.
const EAR = (() => {
  const SR = 16000, MEAN = [-10.8274,-10.1143,-8.5432,-7.8787,-7.2785,-6.9044,-6.7011,-6.4717,-6.3699,-6.6553,-6.6948,-6.629,-6.3398,-6.1269,-6.1061,-6.1647,-6.3079,-6.4897,-6.5109,-6.823,-7.088,-7.068,-7.3965,-7.3893,-7.5503,-7.5497,-7.7181,-7.698,-7.7593,-7.7664,-7.7335,-7.6726,-7.5948,-7.5206,-7.434,-7.3821,-7.395,-7.431,-7.4548,-7.5953,-7.5705,-7.6738,-7.6369,-7.6728,-7.661,-7.5997,-7.5188,-7.4733,-7.4852,-7.5084,-7.59,-7.6337,-7.6692,-7.6529,-7.6018,-7.5394,-7.5,-7.4494,-7.3628,-7.3218,-7.2657,-7.2077,-7.1928,-7.2175,-7.2735,-7.3217,-7.3654,-7.3709,-7.3582,-7.3592,-7.3828,-7.4121,-7.393,-7.3698,-7.4215,-7.5742,-7.865,-8.2957,-8.8439,-9.5384], STD = [3.1137,3.5754,4.1244,4.142,4.0563,4.017,4.0713,4.236,4.2134,4.0714,4.0041,4.0358,4.0823,4.1277,4.1306,4.1099,4.0884,4.0569,4.009,3.9563,3.9067,3.8503,3.8132,3.7906,3.7577,3.7458,3.7255,3.7284,3.7247,3.7385,3.7487,3.7431,3.745,3.7525,3.7415,3.711,3.6679,3.6195,3.5644,3.5143,3.4571,3.4225,3.3906,3.3835,3.3772,3.3861,3.4063,3.4344,3.4487,3.4221,3.4016,3.3844,3.3729,3.382,3.3828,3.3941,3.4279,3.4423,3.4369,3.4395,3.4344,3.4243,3.4311,3.424,3.3941,3.3689,3.3584,3.3435,3.3364,3.3355,3.3397,3.3576,3.3669,3.3833,3.4098,3.3816,3.3224,3.2849,3.2195,3.1124], TOK = ['','','',' ',..."ሀሁሂሃሄህሆለሉሊላሌልሎሏሐሑሒሓሔሕመሙሚማሜምሞሟሠሡሣሤሥሦረሩሪራሬርሮሯሰሱሲሳሴስሶሷሸሹሺሻሼሽሾሿቀቁቂቃቄቅቆቈቋቐቕበቡቢባቤብቦቧቨቩቪቫቬቭቮቯተቱቲታቴትቶቷቸቹቺቻቼችቾቿኀኃኅኋነኑኒናኔንኖኗኘኙኚኛኜኝኞኟአኡኢኣኤእኦኧከኩኪካኬክኮኳኸኹኻኼኽኾዂወዉዊዋዌውዎዐዑዒዓዔዕዖዘዙዚዛዜዝዞዟዠዡዢዣዤዥዦየዩዪያዬይዮደዱዲዳዴድዶዷዺዻዽጀጁጂጃጄጅጆጇገጉጊጋጌግጎጐጓጠጡጢጣጤጥጦጧጨጩጪጫጬጭጮጰጲጳጴጵጶጸጹጺጻጼጽጾጿፀፁፃፄፅፆፈፉፊፋፌፍፎፏፐፑፒፓፔፕፖ፪0123456789ABCDEFGHIKLMNOPQSTUVWXYacdefghiklmnoprstuvwxyz"];
  // ---- עיבוד הקול לספקטרוגרמה, כמו באימון של המודל ----
  const WIN = Float64Array.from({length:400}, (_, i) => Math.pow(.5 - .5 * Math.cos(2 * Math.PI * i / 399), .85));
  const MEL = (() => { const m = f => 1127 * Math.log(1 + f / 700), lo = m(20), d = (m(8000) - lo) / 81; return Array.from({length:80}, (_, b) => { const l = lo + b * d, w = []; let s = -1; for (let k = 0; k < 256; k++) { const x = m(k * 31.25), v = Math.min((x - l) / d, (l + 2 * d - x) / d); if (v > 0) { if (s < 0) s = k; w.push(v); } } return [s, w]; }); })();
  const biquad = (x, fc, hp) => { const w = 2 * Math.PI * fc / SR, al = Math.sin(w) / 2 / .707, c = Math.cos(w), a0 = 1 + al, b0 = (hp ? 1 + c : 1 - c) / 2 / a0, b1 = (hp ? -1 - c : 1 - c) / a0, a1 = -2 * c / a0, a2 = (1 - al) / a0, y = new Float64Array(x.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let n = 0; n < x.length; n++) { const v = b0 * x[n] + b1 * x1 + b0 * x2 - a1 * y1 - a2 * y2; y[n] = v; x2 = x1; x1 = x[n]; y2 = y1; y1 = v; } return y; };
  const energy = (x, hop) => Array.from({length:Math.floor(x.length / hop)}, (_, i) => { let s = 0; for (let j = 0; j < hop; j++) s += x[i * hop + j] ** 2; return s / hop; });
  const rms = x => { const e = energy(x, 320); if (e.length < 4) return Math.sqrt(x.reduce((s, v) => s + v * v, 0) / Math.max(1, x.length)); const mid = [...e].sort((a, b) => a - b)[(e.length - 1) >> 1], t = e.filter(v => v >= mid); return Math.sqrt(t.reduce((a, b) => a + b, 0) / t.length); };
  let PAD = [.3, .5, .004];
  const prepare = w => { let m = 0; for (const v of w) m += v; m /= Math.max(1, w.length); let x = Float64Array.from(w, v => v - m); x = biquad(biquad(x, 80, 1), 7600, 0); const r = rms(x); let g = r < .02 ? Math.min(30, .06 / Math.max(r, 1e-8)) : 1, p = 0; for (const v of x) p = Math.max(p, Math.abs(v)); if (p * g > .99) g = .99 / p; for (let i = 0; i < x.length; i++) x[i] *= g; const [pa, pb, nl] = PAD, o = new Float64Array(x.length + Math.round(SR * (pa + pb))); let sd = 7; for (let i = 0; i < o.length; i++) { sd = (sd * 16807) % 2147483647; o[i] = (sd / 2147483647 - .5) * nl; } const at = Math.round(SR * pa); for (let i = 0; i < x.length; i++) o[at + i] += x[i]; return o; };
  const power = f => { const n = 512, re = f, im = new Float64Array(n); for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) [re[i], re[j]] = [re[j], re[i]]; } for (let L = 2; L <= n; L <<= 1) { const h = L >> 1; for (let k = 0; k < h; k++) { const wr = Math.cos(-2 * Math.PI * k / L), wi = Math.sin(-2 * Math.PI * k / L); for (let i = k; i < n; i += L) { const q = i + h, vr = re[q] * wr - im[q] * wi, vi = re[q] * wi + im[q] * wr; re[q] = re[i] - vr; im[q] = im[i] - vi; re[i] += vr; im[i] += vi; } } } return Float64Array.from({length:257}, (_, i) => re[i] ** 2 + im[i] ** 2); };
  const feats = x => { const T = x.length < 400 ? 0 : 1 + Math.floor((x.length - 400) / 160), out = new Float32Array(T * 80), f = new Float64Array(512); for (let t = 0; t < T; t++) { const s = t * 160; let m = 0; for (let j = 0; j < 400; j++) m += x[s + j]; m /= 400; f.fill(0); let pv = x[s] - m; for (let j = 0; j < 400; j++) { const c = x[s + j] - m; f[j] = (c - .97 * pv) * WIN[j]; pv = c; } const p = power(f); MEL.forEach(([k0, w], b) => { let a = 0; for (let k = 0; k < w.length; k++) a += p[k0 + k] * w[k]; out[t * 80 + b] = (Math.log(Math.max(a, 1.1920928955078125e-7)) - MEAN[b]) / STD[b]; }); } return [out, T]; };
  // ---- אותיות שנשמעות זהה הופכות למחלקה אחת ----
  const base = c => { let p = c.codePointAt(0); if (p < 0x1200 || p > 0x135a) return ''; const v = p & 7, to = {0x1210:0x1200, 0x1280:0x1200, 0x1220:0x1230, 0x12d0:0x12a0, 0x1340:0x1338}[p & ~7]; if (to) p = to + v; if (p === 0x1203) p = 0x1200; if (p === 0x12a3) p = 0x12a0; return String.fromCodePoint(p); };
  const CL = [''], ID = {}, MAP = TOK.map((t, i) => { const b = i < 4 || t.length > 1 ? '' : base(t); if (!b) return 0; if (!(b in ID)) { ID[b] = CL.length; CL.push(b); } return ID[b]; }), C = CL.length;
  const enc = s => [...s].map(base).filter(Boolean).map(c => ID[c] ?? 0).filter(Boolean);
  // לוגיטים -> הסתברויות למחלקה; רווח נחשב לשתיקה
  const probs = (lg, T, V) => { const P = new Float64Array(T * C); for (let t = 0; t < T; t++) { let mx = -1e9, s = 0; for (let v = 0; v < V; v++) mx = Math.max(mx, lg[t * V + v]); for (let v = 0; v < V; v++) s += Math.exp(lg[t * V + v] - mx); for (let v = 0; v < V; v++) P[t * C + MAP[v]] += Math.exp(lg[t * V + v] - mx) / s; for (let c = 0; c < C; c++) P[t * C + c] = Math.max(P[t * C + c], 1e-7); } return P; };
  // הסיכוי (לוג) שנאמר בדיוק הרצף הזה
  const ctc = (P, T, seq) => { const L = 2 * seq.length + 1; let a = new Float64Array(L), b = new Float64Array(L), lg = 0; a[0] = P[0]; if (L > 1) a[1] = P[seq[0]]; for (let t = 1; t < T; t++) { let s = 0; const r = t * C; for (let i = 0; i < L; i++) { let v = a[i] + (i ? a[i - 1] : 0); if (i > 2 && i % 2 && seq[(i - 1) / 2] !== seq[(i - 3) / 2]) v += a[i - 2]; v *= i % 2 ? P[r + seq[(i - 1) / 2]] : P[r]; b[i] = v; s += v; } if (!(s > 0)) return -1e9; for (let i = 0; i < L; i++) b[i] /= s; lg += Math.log(s); [a, b] = [b, a]; } return lg + Math.log(a[L - 1] + (L > 1 ? a[L - 2] : 0) + 1e-300); };
  const greedy = (P, T) => { let o = [], p = 0; for (let t = 0; t < T; t++) { let m = 0; for (let c = 1; c < C; c++) if (P[t * C + c] > P[t * C + m]) m = c; if (m && m !== p) o.push(m); p = m; } return o; };
  // לכל אות: כמה סביר שהיא נאמרה, ומה נשמע במקומה
  const letters = (rs, seq) => {
    const F = rs.map(r => ctc(r.P, r.T, seq));
    return seq.map((c, i) => {
      const A = new Float64Array(C), q = [...seq];
      rs.forEach((r, j) => { const v = new Float64Array(C); v[0] = seq.length > 1 ? ctc(r.P, r.T, seq.filter((_, k) => k !== i)) : -1e9; let mx = Math.max(F[j], v[0]); for (let k = 1; k < C; k++) { q[i] = k; v[k] = k === c ? F[j] : ctc(r.P, r.T, q); mx = Math.max(mx, v[k]); } let z = 0; for (let k = 0; k < C; k++) z += v[k] = Math.exp(v[k] - mx); for (let k = 0; k < C; k++) A[k] += v[k] / z / rs.length; });
      let m = c ? 0 : 1; for (let k = 0; k < C; k++) if (k !== c && A[k] > A[m]) m = k; return {c:CL[c], p:A[c], alt:CL[m], altp:A[m]};
    });
  };
  const per = (rs, seq) => rs.reduce((n, r) => { const g = r.g ||= greedy(r.P, r.T), F = ctc(r.P, r.T, seq), G = Math.max(F, r.G ??= ctc(r.P, r.T, g)); return n + (F - G) / Math.max(seq.length, 1); }, 0) / rs.length;
  const text = g => g.map(i => CL[i]).join('');
  let sess = null, ort = null;
  const run = async w => { const [f, n] = feats(prepare(w)), o = await sess.run({feats:new ort.Tensor('float32', f, [1, n, 80]), lengths:new ort.Tensor('int64', BigInt64Array.of(BigInt(n)), [1])}), T = Number(o.logit_lengths.data[0]); return {P:probs(o.logits.data, T, o.logits.dims[2]), T, raw:raw(o.logits.data, T, o.logits.dims[2])}; };
  // תמלול חופשי, עם רווחים בין המילים
  const raw = (lg, T, V) => { let o = '', p = 0; for (let t = 0; t < T; t++) { let m = 0; for (let v = 1; v < V; v++) if (lg[t * V + v] > lg[t * V + m]) m = v; if (m !== p && m > 2) o += TOK[m]; p = m; } return o.replace(/ +/g, ' ').trim(); };
  const write = async w => { PAD = [.6, .6, .004]; const a = (await run(w)).raw; PAD = [1, 1, .001]; const b = (await run(w)).raw; return [a, b]; };
  // בודק הקלטה מול התשובות המקובלות. words = כל המילים בקורס, כדי לזהות מתי נאמרה מילה אחרת
  const judge = async (w, accept, words = []) => {
    const rs = []; for (const p of [[.6, .6, .004], [1, 1, .001]]) { PAD = p; rs.push(await run(w)); }
    const best = accept.map(a => ({a, seq:enc(a)})).filter(x => x.seq.length).map(x => ({...x, per:per(rs, x.seq)})).sort((x, y) => y.per - x.per)[0];
    let o = null; for (const k of words) { const s = enc(k), v = per(rs, s); if (!accept.includes(k) && (!o || v > o.per)) o = {k, per:v}; }
    return {a:best.a, per:best.per, L:letters(rs, best.seq), other:o, heard:text(rs[0].g)};
  };
  return {SR, pad:p => PAD = p, prepare, feats, probs, ctc, greedy, letters, per, text, enc, base, CL, run, judge, write, use:(o, s) => { ort = o; sess = s; }, get ready() { return !!sess; }};
})();
