// Произношение. Слова и фразы сайта записаны заранее (папка audio), поэтому звучат на любом устройстве.
// Чего нет в записи (например, ответы AI), читает голос устройства или Claude, а если и их нет, фраза собирается из записанных слов.
let VOX = null, voxDead = false, tts = null, sayId = 0, sayDone = null;
const voxReady = fetch('audio/index.json').then(r => r.ok ? r.json() : Promise.reject()).then(x => {
  VOX = new Map(); for (const p of x.packs) { let o = 0; p.k.forEach((k, i) => { VOX.set(k, [p.f, o, o + p.n[i] - 1]); o += p.n[i]; }); }
}).catch(() => { voxDead = true; });
const esVoice = () => { try { const v = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)); return v.find(x => x.voiceURI === S.voice) || v.find(v => /es.ES/i.test(v.lang)) || v[0]; } catch { return null; } };
try { speechSynthesis.getVoices(); } catch {}
const canSpeak = () => !!(!voxDead || tts || esVoice());

const sayParts = t => (t.replace(/[«»“”"]/g, '').replace(/ [—–] /g, '. ').match(/[^.!?;:…→]+[.!?;:…→]*/g) || []).map(x => x.trim()).filter(x => /[\p{L}\p{N}]/u.test(x));
const voxKey = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
// список записей для фразы: целиком, а если такой нет, то самыми длинными кусками. null: какого-то слова нет
function voxFind(s) {
  const d = s.replace(/\d+/g, n => +n < 1e6 && !/^0\d/.test(n) ? num(+n) : n); if (d !== s && !VOX?.has(voxKey(s))) return voxFind(d); // цифры словами
  const k = voxKey(s), q = s.includes('?'); if (!VOX) return null; for (const x of q ? [k + '?', k] : [k, k + '?']) if (VOX.has(x)) return [x];
  const w = k.split(' '), r = []; for (let i = 0; i < w.length;) { let n = Math.min(w.length - i, 8); while (n && !VOX.has(w.slice(i, i + n).join(' '))) n--; if (!n) return null; r.push(w.slice(i, i + n).join(' ')); i += n; } return r;
}

const player = new Audio(), clips = new Map(), wholePack = {}; player.preload = 'auto';
// телефоны разрешают звук только после касания, поэтому первый раз включаем плеер прямо в момент нажатия
const HUSH = 'data:audio/mpeg;base64,//NAxAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEWwAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80DEpAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsSjAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
const wake = () => { if (player.src) return off(); player.src = HUSH; player.play().then(off, () => { if (player.src.startsWith('data:')) player.removeAttribute('src'); }); }, off = () => ['click', 'touchend', 'keydown'].forEach(e => removeEventListener(e, wake, true));
['click', 'touchend', 'keydown'].forEach(e => addEventListener(e, wake, true));
function clip(k) {
  if (!clips.has(k)) {
    const [f, a, b] = VOX.get(k), url = 'audio/' + f, cut = x => URL.createObjectURL(new Blob([x], { type: 'audio/mpeg' }));
    const get = () => { const c = new AbortController(), t = setTimeout(() => c.abort(), 7000); return fetch(url, { headers: { Range: `bytes=${a}-${b}` }, signal: c.signal }).finally(() => clearTimeout(t)); };
    const p = wholePack[f] ? wholePack[f].then(x => cut(x.slice(a, b + 1))) : get().catch(get).then(async r => {
      if (r.status === 206) return cut(await r.arrayBuffer()); if (!r.ok) throw Error('audio ' + r.status); wholePack[f] ||= r.arrayBuffer(); return cut((await wholePack[f]).slice(a, b + 1));
    });
    clips.set(k, p); p.catch(() => clips.delete(k));
  }
  return clips.get(k);
}
// заранее загружаем то, что человек, скорее всего, нажмёт: тогда звук начинается сразу
const warm = t => { if (VOX) for (const x of sayParts(t).slice(0, 3)) { const f = voxFind(x); if (f && f.length < 4) f.forEach(k => clip(k).catch(() => {})); } };
for (const n of ['pointerover', 'pointerdown', 'focusin']) document.addEventListener(n, e => { const b = e.target.closest?.('[data-say]'); if (b) warm(b.dataset.say); }, { passive: true });
const warmPage = () => { if (navigator.connection?.saveData) return; $$('#app [data-say]').slice(0, 16).forEach(b => warm(b.dataset.say)); };
const wait = ms => new Promise(r => setTimeout(r, ms));
const playClip = url => new Promise((res, rej) => {
  sayDone = res; player.onended = res; player.onerror = () => rej(Error('play')); player.src = url; player.defaultPlaybackRate = player.playbackRate = Math.min(1.1, (+S.rate || .88) / .88); player.play().catch(rej);
});
const playLocal = (text, v) => new Promise((res, rej) => {
  const u = playLocal.u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = +S.rate || .88; sayDone = res;
  let began = false; u.onstart = () => { began = true; }; u.onend = res; u.onerror = e => /interrupted|canceled/.test(e.error) ? res() : rej(Error(e.error));
  setTimeout(() => { if (!began) rej(Error('silent')); }, 2500); speechSynthesis.speak(u);
});
async function sayAll(list) {
  hush(); const id = sayId, parts = list.flatMap(sayParts), mine = () => id === sayId; if (!parts.length) return;
  const own = S.voice && esVoice()?.voiceURI === S.voice ? esVoice() : null;
  await Promise.race([voxReady, wait(6000)]); if (!mine()) return;
  const found = parts.map(voxFind), exact = found.map(f => !!f && f.length < 4);
  const rec = async i => { if (!found[i]) return false; found[i].forEach(k => clip(k).catch(() => {})); if (found[i + 1] && exact[i + 1]) clip(found[i + 1][0]).catch(() => {}); for (const k of found[i]) { const u = await clip(k); if (!mine()) return true; await playClip(u); if (!mine()) return true; } return true; };
  const loc = async (i, v) => { if (!v) return false; await playLocal(parts[i], v); return true; };
  const claude = async i => { if (!tts) return false; await tts.speak(parts[i], { language: 'es', rate: +S.rate || .9 }); return true; };
  let mute = 0;
  for (let i = 0; i < parts.length && mine(); i++) {
    const ways = [...(own ? [() => loc(i, own)] : []), ...(exact[i] ? [() => rec(i)] : []), () => loc(i, esVoice()), () => claude(i), () => rec(i)]; let ok = false;
    for (const f of ways) { try { ok = await f(); } catch (e) { if (!mine()) return; try { speechSynthesis.cancel(); } catch {} } if (ok || !mine()) break; }
    if (!ok) mute++; if (i < parts.length - 1 && mine()) await wait(180);
  }
  if (mute === parts.length && mine()) toast('🔇', 'Нет звука', 'Проверь интернет и громкость, потом нажми ещё раз.');
}
const say = text => sayAll([text]);
function hush() { sayId++; try { player.pause(); } catch {} try { speechSynthesis.cancel(); } catch {} try { tts?.stop(); } catch {} sayDone?.(); sayDone = null; }
