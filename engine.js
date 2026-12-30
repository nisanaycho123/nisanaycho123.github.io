// מריץ את המודלים בתהליך נפרד, כדי שהמסך והמיקרופון לא ייעצרו. בלי Worker הקובץ נטען בדף עצמו.
if (typeof document === 'undefined') importScripts('ort.wasm.min.js', 'ear.js?v=258b3129');
const ENGINE = (() => {
  const T64 = (() => { const t = new Uint8Array(128); [...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'].forEach((c, i) => t[c.charCodeAt(0)] = i); return t; })();
  // קובץ JSON שמכיל מחרוזת base64 אחת, מפוענח ישר מהבייטים
  const unb64 = buf => { const u = new Uint8Array(buf), a = u.indexOf(34) + 1; let z = u.lastIndexOf(34); while (u[z - 1] === 61) z--; const o = new Uint8Array((z - a) * 3 >> 2); let n = 0, i = a; for (; i + 3 < z; i += 4) { const v = T64[u[i]] << 18 | T64[u[i + 1]] << 12 | T64[u[i + 2]] << 6 | T64[u[i + 3]]; o[n++] = v >> 16; o[n++] = v >> 8; o[n++] = v; } const r = z - i; if (r > 1) { const v = T64[u[i]] << 18 | T64[u[i + 1]] << 12 | (r > 2 ? T64[u[i + 2]] << 6 : 0); o[n++] = v >> 16; if (r > 2) o[n++] = v >> 8; } return o; };
  // כל קובץ יורד פעם אחת ונשמר במכשיר
  const get = async (name, add) => {
    let c = null; try { c = await caches.open('amharic-models'); const r = await c.match(MODELV + name); if (r) { const b = await r.arrayBuffer(); add(b.byteLength); return b; } } catch {}
    const r = await fetch(name); if (!r.ok) throw Error('net'); const rd = r.body?.getReader(); if (!rd) { const b = await r.arrayBuffer(); add(b.byteLength); return b; }
    const p = []; for (;;) { const {done, value} = await rd.read(); if (done) break; p.push(value); add(value.length); }
    const b = new Blob(p); try { for (const k of await c?.keys() || []) if (!new URL(k.url).pathname.startsWith(MODELV)) await c.delete(k); await c?.put(MODELV + name, new Response(b)); } catch {} return b.arrayBuffer();
  };
  // המודל, או עותק הגיבוי שלו אם השרת לא מגיש קובצי onnx
  const model = async (n, add) => { try { return new Uint8Array(await get(n + '.onnx', add)); } catch (e) { if (e?.message !== 'net') throw e; } const a = unb64(await get(n + '-1.json', add)), b = unb64(await get(n + '-2.json', add)), o = new Uint8Array(a.length + b.length); o.set(a); o.set(b, a.length); return o; };
  let base = null; const up = {}, SIZE = {ear:EARSIZE, vox:VOXSIZE};
  const load = (w, on) => up[w] ||= (async () => {
    let n = 0; const add = k => { n += k; on(w, Math.min(99, Math.round(n / SIZE[w] * 100))); };
    const [, m] = await Promise.all([base ||= get('ort.wasm', () => {}).then(b => { ort.env.wasm.numThreads = 1; ort.env.wasm.wasmBinary = b; ort.env.wasm.wasmPaths = {mjs:new URL('ort-wasm-simd-threaded.mjs', location.href).href}; }).catch(e => { base = null; throw e; }), model(w, add)]);
    (w === 'ear' ? EAR : VOX).use(ort, await ort.InferenceSession.create(m, {executionProviders:['wasm']})); on(w, 100);
  })().catch(e => { up[w] = null; throw e; });
  const DO = {load:(a, on) => load(a.w, on), judge:async (a, on) => { await load('ear', on); return EAR.judge(a.x, a.accept, a.words); }, write:async (a, on) => { await load('ear', on); return EAR.write(a.x); }, speak:async (a, on) => { await load('vox', on); return VOX.speak(a.t); }};
  let q = Promise.resolve(); // פעולה אחת בכל רגע, לפי הסדר. הורדות רצות במקביל
  return (f, a, on = () => {}) => f === 'load' ? DO.load(a, on) : (q = q.catch(() => {}).then(() => DO[f](a, on)));
})();
if (typeof document === 'undefined') onmessage = async ({data:{id, f, a}}) => { try { const r = await ENGINE(f, a, (w, p) => postMessage({w, p})); postMessage({id, r}, r instanceof Float32Array ? [r.buffer] : []); } catch (e) { postMessage({id, e:String(e?.message || e)}); } };
