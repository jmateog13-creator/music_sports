/* EINES DEL CLUB · dades compartides, barra, àudio, melodies, síl·labes i rima.
   localStorage `sports_club_project` (vegeu CONTRACTE a CANVIS). Requereix js/escut.js abans. */
window.CLUB = (function () {
  const KEY = 'sports_club_project';
  const root = (document.currentScript?.src || location.href).replace(/js\/eines\.js.*$/, '');
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const str = (v, n = 400) => typeof v === 'string' ? v.slice(0, n) : '';

  /* ---------- dades ---------- */
  const OLD = { 'NOM DEL CLUB': 1, 'LEMA DEL CLUB': 1 }, EMO = { '⚓': 'ancora', '🏰': 'torre', '🔥': 'flama', '🐺': 'llop' };
  const beat16 = a => { a = (Array.isArray(a) ? a : []).map(v => v ? 1 : 0); if (a.length === 8) a = [...a, ...a]; return a.length === 16 ? a : null; };
  function norm(d) {
    d = d && typeof d === 'object' && !Array.isArray(d) ? d : {};
    const c = { ...d }, h = d.history || {}, m = d.music || {}, b = d.beat_pattern || {};
    const net = v => { v = str(v, 90).replace(/"/g, '').trim(); return OLD[v] ? '' : v; };
    c.name = net(d.name); c.motto = net(d.motto);
    c.icon = Escut.SYM[d.icon] ? d.icon : EMO[d.icon] || '';
    c.shape = Escut.SHAPE[d.shape] ? d.shape : 'classic'; c.field = Escut.FIELD[d.field] ? d.field : 'llis';
    c.color = /^#[0-9a-f]{6}$/i.test(d.color) ? d.color : '#0f7a37';
    c.colorSecondary = /^#[0-9a-f]{6}$/i.test(d.colorSecondary) ? d.colorSecondary : '#ffffff';
    c.barri = str(d.barri, 60); c.sport = str(d.sport, 60);
    c.team = (Array.isArray(d.team) ? d.team : []).map(t => str(t, 30)).filter(Boolean).slice(0, 6);
    c.roles = Object.fromEntries(['cap', 'bombo', 'veu', 'delegat'].map(k => [k, str(d.roles?.[k], 30)]));
    c.history = { ...h, origin: str(h.origin), why: str(h.why), against: str(h.against) };
    c.music = { ...m, melodia: MEL[m.melodia] ? m.melodia : '', style: str(m.style), lyrics: str(m.lyrics, 900), link: str(m.link) };
    const kick = beat16(b.kick), clap = beat16(b.clap);
    c.beat_pattern = kick && clap ? { kick, clap, bpm: Math.min(150, Math.max(80, +b.bpm || 112)) } : null;
    return c;
  }
  function load() { try { return norm(JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { return norm({}); } }
  /** save(patch): llegeix el que hi ha, hi aplica el canvi i desa. Torna false si el navegador no deixa desar. */
  function save(patch) {
    const d = load(), n = { ...d, ...patch };
    for (const k of ['history', 'music', 'roles']) if (patch[k]) n[k] = { ...d[k], ...patch[k] };
    if (!n.beat_pattern) delete n.beat_pattern;
    try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { toast('Aquest navegador no deixa desar. Exporta el club a un fitxer.'); return false; }
    paintBar(); return true;
  }
  /** ajunta(a, b): mana a; b omple els buits. Escut i colors van junts; lletra i melodia, també. */
  function ajunta(a, b) {
    const n = { ...b, ...a }, ple = (x, y) => Object.fromEntries(Object.keys({ ...y, ...x }).map(k => [k, x[k] || y[k]]));
    for (const k of ['name', 'motto', 'barri', 'sport', 'beat_pattern']) n[k] = a[k] || b[k];
    for (const k of ['icon', 'shape', 'field', 'color', 'colorSecondary']) n[k] = (a.icon ? a : b)[k];
    n.history = ple(a.history, b.history); n.roles = ple(a.roles, b.roles); n.team = a.team.length >= b.team.length ? a.team : b.team; n.music = a.music.lyrics ? a.music : b.music;
    return n;
  }
  const isEmpty = c => !(c.name || c.motto || c.beat_pattern || c.music.lyrics || c.history.origin);

  /* ---------- melodies: [MIDI, temps] per nota. pre = temps d'anacrusi ---------- */
  const MEL = {
    saints: { n: 'When the Saints', d: 'Tradicional de Nova Orleans', us: 'La canten les grades de futbol i de rugbi britàniques.', pre: 3, esquema: 'AABB', notes: [
      [[60,1],[64,1],[65,1],[67,5],[60,1],[64,1],[65,1],[67,5]],
      [[60,1],[64,1],[65,1],[67,2],[64,2],[60,2],[64,2],[62,5]],
      [[64,1],[64,1],[62,1],[60,3],[60,1],[64,2],[67,1],[67,1],[65,6]],
      [[64,1],[65,1],[67,2],[64,2],[60,2],[62,2],[60,4]]] },
    glory: { n: 'Glory, Glory, Hallelujah', d: 'Tornada de «John Brown\'s Body», segle XIX', us: 'És la base de molts «Glory, glory…» de les grades angleses.', pre: 0, esquema: 'AABB', notes: [
      [[62,1.5],[60,.5],[59,1.5],[62,.5],[67,1.5],[69,.5],[71,1],[67,1]],
      [[64,1.5],[66,.5],[67,1.5],[66,.5],[67,1.5],[64,.5],[62,1],[59,1]],
      [[62,1.5],[60,.5],[59,1.5],[62,.5],[67,1.5],[69,.5],[71,1],[67,.5]],
      [[67,.5],[69,1],[69,1],[67,1],[66,1],[67,4]]] },
    oda: { n: 'Himne a l\'alegria', d: 'Beethoven, Novena Simfonia (1824)', us: 'És l\'himne d\'Europa i s\'ha cantat amb mil lletres.', pre: 0, esquema: 'ABAB', notes: [
      [[64,1],[64,1],[65,1],[67,1],[67,1],[65,1],[64,1],[62,1]],
      [[60,1],[60,1],[62,1],[64,1],[64,1.5],[62,.5],[62,2]],
      [[64,1],[64,1],[65,1],[67,1],[67,1],[65,1],[64,1],[62,1]],
      [[60,1],[60,1],[62,1],[64,1],[62,1.5],[60,.5],[60,2]]] }
  };

  /* ---------- síl·labes (català) ---------- */
  const V = 'aeiouàèéíïòóúü', isV = c => V.includes(c);
  function syl(word) {                                    // 'cantar,' → ['can','tar,']
    const w = word.toLowerCase(), out = []; const nuc = [];
    const L = [...w].map((c, i) => {                      // V vocal · C consonant (inclou i/u semiconsonants i la u muda de qu/gu)
      if (!isV(c)) return 'C';
      const p = w[i - 1] || '', n = w[i + 1] || '';
      if ((c === 'u' || c === 'ü') && (p === 'q' || p === 'g') && isV(n)) return 'C';
      if ('iu'.includes(c) && isV(n) && n !== 'ï' && ((i === 0 && c === 'i' && n !== 'i') || (isV(p) && !(p === 'u' && /[qg]/.test(w[i - 2] || ''))) || (p === 'h' && i === 1))) return 'C';
      return 'V';
    });
    for (let i = 0; i < w.length; i++) if (L[i] === 'V') {
      let j = i + 1;                                      // diftong decreixent: vocal + i/u àtones
      if (L[j] === 'V' && 'iu'.includes(w[j]) && !'íïúü'.includes(w[i]) && w[i] !== w[j]) j++;
      nuc.push([i, j]); i = j - 1;
    }
    if (!nuc.length) return word ? [word] : [];
    const TWO = /^(ny|ig$|[bcdfgpt]r|[bcfgp]l)$/;
    let start = 0;
    for (let k = 0; k < nuc.length; k++) {
      if (k === nuc.length - 1) { out.push(word.slice(start)); break; }
      const a = nuc[k][1], b = nuc[k + 1][0], cons = w.slice(a, b), pure = cons.replace(/[^a-zç·']/g, '');
      let cut;
      if (cons.includes('·')) cut = a + cons.indexOf('·') + 1;
      else if (cons.includes('-')) cut = a + cons.indexOf('-') + 1;
      else if (pure.length <= 1) cut = a;
      else { const t = w.slice(b - 2, b); cut = TWO.test(t) || /^(ll|qu|gu)$/.test(t) ? b - 2 : b - 1; if (/^[qg]u$/.test(t) && b - 2 > a) cut = b - 2; }
      out.push(word.slice(start, cut)); start = cut;
    }
    return out;
  }
  /** síl·labes d'un vers. merges = enllaços possibles entre paraules (vocal + vocal) */
  function verse(line) {
    const cells = [];
    line.trim().split(/\s+/).filter(Boolean).forEach(w => {
      const s = syl(w); if (!/[\p{L}\d]/u.test(w)) { if (cells.length) cells.at(-1).t += ' ' + w; return; }
      s.forEach((t, i) => cells.push({ t: t + (i < s.length - 1 && !t.endsWith('-') ? '-' : ''), first: i === 0 }));
    });
    cells.forEach((c, i) => { const n = cells[i + 1]; c.link = !!(n && n.first && /[aeiouàèéíòóú]$/i.test(c.t) && /^h?[aeiouàèéíòóú]/i.test(n.t)); });
    return cells;
  }
  /** encaixa el vers a n notes: uneix els enllaços només si cal. state: buit·ok·llarg·curt·molt */
  function fit(line, n) {
    let c = verse(line); const max = c.length;
    while (c.length > n) { const i = c.findIndex(x => x.link); if (i < 0) break; c.splice(i, 2, { t: c[i].t + '‿' + c[i + 1].t, first: c[i].first, link: c[i + 1].link }); }
    const d = c.length - n;
    return { cells: c.map(x => x.t), max, diff: d, state: !max ? 'buit' : d === 0 ? 'ok' : d > 0 ? 'llarg' : d === -1 ? 'curt' : 'molt' };
  }

  /* ---------- rima: des de l'última vocal tònica ---------- */
  function tail(line) {
    const w = (line.toLowerCase().match(/[a-zàèéíïòóúüç·']+/g) || []).pop(); if (!w) return null;
    const word = w.replace(/^.*'/, '') || w, s = syl(word).map(x => x.replace(/[·]/g, 'l'));
    let k = s.findIndex(x => /[àèéíòóú]/.test(x));
    if (k < 0) k = s.length < 2 ? 0 : (/([aeo]|[aeiou]s|en|in|[^aeiou]?i|[^aeiou]u)$/.test(word) && !/[aeiou][iu]s?$/.test(word)) ? s.length - 2 : s.length - 1;
    const last = s[k], i = [...last].findIndex((c, i) => isV(c) && !(i === 0 && 'iu'.includes(c) && /[aeoàèéòó]/.test(last[1] || '')) && !(c === 'u' && /[qg]/.test(last[i - 1] || '') && isV(last[i + 1] || '')));
    const plain = t => t.normalize('NFD').replace(/[\u0300\u0301\u0308]/g, '');
    const tonica = plain(last.slice(Math.max(0, i))), post = plain(s.slice(k + 1).join('')).replace(/e/g, 'a').replace(/o/g, 'u');
    const son = t => t.replace(/ss|ç/g, 's').replace(/v/g, 'b').replace(/tg|tj|g(?=[aeiou])/g, 'j').replace(/([aeiou])r$/, '$1').replace(/nt$/, 'n').replace(/d$/, 't').replace(/g$/, 'c').replace(/b$/, 'p');
    return { word, full: son(tonica + post), voc: (tonica + '|' + post).replace(/[^aeiou|]/g, '') };
  }
  const rhyme = (a, b) => { const x = tail(a), y = tail(b); if (!x || !y) return 'buit'; if (x.full === y.full) return 'ok'; return x.voc === y.voc ? 'quasi' : 'no'; };

  /* ---------- les 4 regles ---------- */
  const lines = t => String(t || '').split('\n').map(l => l.trim()).filter(Boolean);
  const words = t => (t.match(/[\p{L}\d][\p{L}\d'’·-]*/gu) || []).length;
  function rules(lyr, name) {
    const L = lines(lyr), txt = L.join(' ').toLowerCase(), nm = (name || '').trim().toLowerCase(), out = [];
    const long = L.map((l, i) => [i + 1, words(l)]).filter(x => x[1] > 8);
    out.push({ id: 'curt', t: '8 paraules per vers, com a màxim', ok: L.length >= 4 && !long.length,
      m: !L.length ? 'Encara no hi ha cap vers.' : L.length < 4 ? `Teniu ${L.length} ${L.length === 1 ? 'vers' : 'versos'}: en calen 4.` : long.length ? long.map(([i, n]) => `El vers ${i} té ${n} paraules: treu-ne ${n - 8}.`).join(' ') : 'Tots els versos són curts: es canten d\'una alenada.' });
    if (L.length < 4) out.push({ id: 'rima', t: 'Rima', ok: false, m: 'La mirarem quan hi hagi 4 versos.' });
    else {
      const p = (i, j) => rhyme(L[i], L[j]), S = { AABB: [[0, 1], [2, 3]], ABAB: [[0, 2], [1, 3]] }, val = { ok: 2, quasi: 1, no: 0, buit: 0 };
      const best = Object.entries(S).map(([k, v]) => [k, v, v.map(([i, j]) => p(i, j))]).sort((a, b) => b[2].reduce((s, x) => s + val[x], 0) - a[2].reduce((s, x) => s + val[x], 0))[0];
      const bad = best[1].filter((_, i) => best[2][i] === 'no'), near = best[1].filter((_, i) => best[2][i] === 'quasi'), w = i => '«' + tail(L[i])?.word + '»';
      out.push({ id: 'rima', t: 'Rima (AABB o ABAB)', ok: !bad.length, soft: !!bad.length,
        m: bad.length ? bad.map(([i, j]) => `${w(i)} (vers ${i + 1}) i ${w(j)} (vers ${j + 1}) no semblen rimar.`).join(' ') + ' Digueu-les en veu alta. Si us sonen igual, endavant: reviseu-ho amb l\'equip.'
          : near.length ? `Rima ${best[0]}. ${near.map(([i, j]) => `${w(i)} i ${w(j)}`).join(' · ')} comparteixen les vocals: en un càntic ja val.` : `Rima ${best[0]}: els finals sonen igual.` });
    }
    const n = nm ? txt.split(nm).length - 1 : 0;
    out.push({ id: 'nom', t: 'El nom del club, 2 vegades o més', ok: n >= 2, m: !nm ? 'El club encara no té nom. Poseu-l\'hi a «El nostre club».' : n >= 2 ? `«${name}» surt ${n} vegades.` : `«${name}» surt ${n === 1 ? '1 vegada: en falta 1' : '0 vegades: en falten 2'}.` });
    const lo = /\blo+(?:[\s\-–,·]+lo+){2,}\b/i.test(txt);
    out.push({ id: 'lolo', t: 'Un lo-lo-lo', ok: lo, m: lo ? 'Qui no se sàpiga la lletra també podrà cantar.' : 'Falta un «lo-lo-lo» (tres «lo» seguits, com a mínim).' });
    return out;
  }

  /* ---------- àudio (sintetitzat, rellotge del WebAudio) ---------- */
  let ac, bus, live = [];
  const ctx = () => { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); bus = ac.createDynamicsCompressor(); bus.threshold.value = -10; bus.connect(ac.destination); } if (ac.state === 'suspended') ac.resume(); return ac; };
  function kick(t, v = 1) { const c = ctx(), o = c.createOscillator(), g = c.createGain(), k = c.createOscillator(), kg = c.createGain();
    o.frequency.setValueAtTime(155, t); o.frequency.exponentialRampToValueAtTime(52, t + .1); g.gain.setValueAtTime(.95 * v, t); g.gain.exponentialRampToValueAtTime(.001, t + .34); o.connect(g).connect(bus); o.start(t); o.stop(t + .36);
    k.type = 'triangle'; k.frequency.value = 320; kg.gain.setValueAtTime(.3 * v, t); kg.gain.exponentialRampToValueAtTime(.001, t + .04); k.connect(kg).connect(bus); k.start(t); k.stop(t + .05); live.push(o, k); }
  let nb; const noise = () => { if (nb) return nb; const c = ctx(); nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return nb; };
  function clap(t, v = 1) { const c = ctx(); [0, .011, .023].forEach((dt, i) => { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise(); f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = .9;
    g.gain.setValueAtTime(.75 * v, t + dt); g.gain.exponentialRampToValueAtTime(.001, t + dt + (i < 2 ? .02 : .13)); s.connect(f).connect(g).connect(bus); s.start(t + dt, Math.random()); s.stop(t + dt + .15); live.push(s); }); }
  function note(m, t, dur, v = 1) { const c = ctx(), f = 440 * 2 ** ((m - 69) / 12), g = c.createGain(), lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 3, t); lp.frequency.linearRampToValueAtTime(f * 7, t + .06);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.24 * v, t + .03); g.gain.setValueAtTime(.2 * v, t + Math.max(.05, dur - .07)); g.gain.linearRampToValueAtTime(0, t + dur);
    [['sawtooth', 0], ['triangle', 5]].forEach(([ty, de]) => { const o = c.createOscillator(); o.type = ty; o.frequency.value = f; o.detune.value = de; o.connect(lp); o.start(t); o.stop(t + dur + .02); live.push(o); }); lp.connect(g).connect(bus); }
  let timers = [], loopT = null, onStop = null;
  function stop() { timers.forEach(clearTimeout); timers = []; clearInterval(loopT); loopT = null; live.forEach(n => { try { n.stop(); } catch { } }); live = []; const f = onStop; onStop = null; f && f(); }
  const at = (t, f) => timers.push(setTimeout(f, Math.max(0, (t - ac.currentTime) * 1000)));
  /** bucle del ritme: getter() → {kick,clap,bpm} es llegeix a cada pas, així es pot canviar mentre sona */
  function loop(get, onStep, end) {
    stop(); const c = ctx(); let i = 0, t = c.currentTime + .08; onStop = end;
    const tick = () => { live = live.length > 300 ? live.slice(-120) : live; while (t < c.currentTime + .14) { const p = get(), k = i; if (p.kick[k]) kick(t); if (p.clap[k]) clap(t); at(t, () => onStep && onStep(k)); t += 30 / p.bpm; i = (i + 1) % 16; } };
    tick(); loopT = setInterval(tick, 25);
  }
  /** toca versos de la melodia. onNote(vers, nota) il·lumina. beat opcional a sota */
  function sing(mel, vs, bpm, { onNote, end, beat } = {}) {
    stop(); const M = MEL[mel], c = ctx(), q = 60 / bpm, t0 = c.currentTime + .12; onStop = end; let b = 0;
    const p0 = vs[0] === 0 ? (4 - M.pre) % 4 : null;
    if (beat) { const tot = vs.reduce((s, v) => s + M.notes[v].reduce((a, n) => a + n[1], 0), 0); const off = M.pre ? 4 - M.pre : 0; for (let e = 0; e < tot * 2; e++) { const k = (e + off * 2) % 16; if (beat.kick[k]) kick(t0 + e * q / 2, .7); if (beat.clap[k]) clap(t0 + e * q / 2, .55); } }
    vs.forEach(v => M.notes[v].forEach(([m, d], i) => { const t = t0 + b * q; note(m, t, d * q * .94); at(t, () => onNote && onNote(v, i)); b += d; }));
    at(t0 + b * q + .1, stop);
  }

  /* ---------- barra del club ---------- */
  let bar, opt = {};
  const I = { play: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12.500-7.500z"/></svg>', stop: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>' };
  function paintBar() {
    if (!bar) return; const c = load();
    bar.querySelector('.mini').innerHTML = Escut.svg(c, { text: false });
    bar.querySelector('.who').innerHTML = c.name ? `${esc(c.name)}<small>Desat en aquest ordinador</small>` : 'Club sense nom<small>Tot es desa sol en aquest ordinador</small>';
  }
  const file = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  const slug = s => (s || 'club').normalize('NFD').replace(/[^\w ]/g, '').trim().replace(/\s+/g, '_').toLowerCase() || 'club';
  function ask(title, html, yes, alt) {   // alt: tercera opció, torna 'm'
    const d = document.createElement('dialog'); d.innerHTML = `<h2>${title}</h2><p>${html}</p><div class="fila"><button class="btn sec" data-n autofocus>No, torna</button>${alt ? `<button class="btn" data-m>${alt}</button>` : ''}<button class="btn" data-y style="background:var(--coral)">${yes}</button></div>`;
    document.body.append(d); d.showModal();
    return new Promise(r => { d.addEventListener('close', () => { r(d.returnValue === 'm' ? 'm' : d.returnValue === 'y'); d.remove(); }); if (alt) d.querySelector('[data-m]').onclick = () => d.close('m'); d.querySelector('[data-n]').onclick = () => d.close('n'); d.querySelector('[data-y]').onclick = () => d.close('y'); });
  }
  const exporta = () => { const c = load(); file(new Blob([JSON.stringify({ tipus: 'club-musica-esport', v: 1, club: c }, null, 1)], { type: 'application/json' }), slug(c.name) + '.club.json'); toast('Fitxer del club desat a Descàrregues'); };
  async function importa(f) {
    let d; try { d = JSON.parse(await f.text()); d = d.club || d; if (!d || typeof d !== 'object' || !('name' in d || 'beat_pattern' in d || 'music' in d)) throw 0; } catch { toast('Aquest fitxer no és un club. Busca el que acaba en .club.json'); return; }
    const c = load(); let n = norm(d);
    if (!isEmpty(c)) {
      const que = await ask('Què feu amb aquest club?', `<b>Ajunta'ls</b>: el que ja teniu aquí es queda i el fitxer omple el que falta. Va bé si heu treballat en dos ordinadors.<br><br><b>Substitueix</b>: s'esborra ${esc(c.name || 'el club actual')} i s'obre el del fitxer.`, 'Substitueix', 'Ajunta\'ls');
      if (!que) return; if (que === 'm') n = ajunta(c, n);
    }
    if (!n.beat_pattern) delete n.beat_pattern; localStorage.setItem(KEY, JSON.stringify(n)); location.reload();
  }
  async function nou() { const c = load(); if (!isEmpty(c) && !await ask('Començar un club nou?', `S'esborrarà <b>${esc(c.name || 'el club actual')}</b> d'aquest ordinador: escut, relat, ritme i lletra. Si és d'un altre equip, deseu-lo abans en un fitxer.`, 'Sí, esborra\'l')) return; localStorage.removeItem(KEY); location.reload(); }
  function mount(o = {}) {
    opt = o; bar = document.createElement('nav'); bar.className = 'clubbar'; bar.setAttribute('aria-label', 'El club');
    bar.innerHTML = `<a class="pillb" href="${root}index.html#${o.back || 's4'}">← Llibre</a><span class="mini"></span><span class="who"></span>
      <div class="clubmenu"><button class="pillb" id="cm" aria-expanded="false">El club ▾</button><div hidden>
      <button data-a="x">Desa'l en un fitxer<small>Per continuar en un altre ordinador</small></button><button data-a="i">Obre un fitxer de club<small>El que acaba en .club.json</small></button><button data-a="n" class="perill">Comença un club nou<small>Si l'ordinador l'ha fet servir un altre equip</small></button></div></div><input type="file" accept=".json,application/json" hidden>`;
    document.body.prepend(bar); paintBar();
    const m = bar.querySelector('.clubmenu>div'), b = bar.querySelector('#cm'), inp = bar.querySelector('input'), tog = v => { m.hidden = !v; b.setAttribute('aria-expanded', v); };
    b.onclick = () => tog(m.hidden); document.addEventListener('click', e => { if (!e.target.closest('.clubmenu')) tog(false); }); bar.addEventListener('keydown', e => { if (e.key === 'Escape') { tog(false); b.focus(); } });
    m.onclick = e => { const a = e.target.closest('button')?.dataset.a; tog(false); if (a === 'x') exporta(); if (a === 'i') inp.click(); if (a === 'n') nou(); };
    inp.onchange = () => { if (inp.files[0]) importa(inp.files[0]); inp.value = ''; };
    addEventListener('pagehide', stop); document.addEventListener('visibilitychange', () => document.hidden && stop());
  }
  let tt; function toast(m) { let t = document.querySelector('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); } t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2800); }

  return { ajunta, exporta, obre: () => bar.querySelector('input').click(), load, save, norm, MEL, syl, verse, fit, tail, rhyme, rules, lines, words, kick, clap, note, ctx, noise, stop, loop, sing, mount, toast, ask, file, slug, esc, I, root, bus: () => (ctx(), bus) };
})();
