// ============================================================================
// puzzles.js — Llibreria de PROVES reutilitzables. Cada prova és una funció
// (host, data, api). El motor la crida i espera api.solved(). Cap prova coneix
// la temàtica del joc: només rep contingut (data) i retroaccions (api).
//
//   api = { solved(), failed(msg), audio, hint(text) }
//
// Tipus disponibles: noteRead · noteEnigma · fillMeasure · equivalence
//                    · instrumentFamily · timbreId · trivia
// ============================================================================
'use strict';
import {
  NOTES, NOTE_NAMES, NOTES_LINIES, NOTES_ESPAIS, NOTES_BASIC, NOTES_TOTES,
  NOTA_PISTA_POSICIONAL, NOTA_PISTA_FUNCIONAL, ALTERACIONS,
  FIGURES, FIG, COMPASSOS, INSTRUMENTS, FAMILIES, instrumentsByFamily,
  ESCALA, INTERVAL_NOMS, intervalBetween, TEMPI, DINAMIQUES, SIMBOLS,
  shuffle, sample, pick
} from './content.js';

// ─── helpers de UI ────────────────────────────────────────────────────────
function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}
function optionsGrid(labels, onPick) {
  const grid = el('div', 'options');
  labels.forEach(lab => {
    const b = el('button', 'opt', lab);
    b.addEventListener('click', () => onPick(lab, b, grid));
    grid.appendChild(b);
  });
  return grid;
}
// Retroacció visual estàndard per a opcions (sense "Game Over": l'error explora).
function markGood(btn) { btn.classList.add('good'); }
function markBad(btn)  { btn.classList.add('bad'); setTimeout(() => btn.classList.remove('bad'), 400); }

// ─── Pentagrama SVG (clau de sol) ───────────────────────────────────────────
function poolFor(name) {
  return { liniies: NOTES_LINIES, espais: NOTES_ESPAIS, basic: NOTES_BASIC, totes: NOTES_TOTES }[name] || NOTES_BASIC;
}
// Figura rítmica dibuixada en SVG (els glifs Unicode 𝅗𝅥/𝅝/𝅘𝅥𝅯 no renderitzen a
// moltes fonts). Cap de nota + pal + banderes segons la figura.
function figureSVG(name, color = 'var(--accent)') {
  const stem  = `<line x1="17.5" y1="27" x2="17.5" y2="5" stroke="${color}" stroke-width="2"/>`;
  const fill  = `<ellipse cx="10.5" cy="27" rx="7" ry="5" fill="${color}" transform="rotate(-20 10.5 27)"/>`;
  const holl  = `<ellipse cx="10.5" cy="27" rx="7" ry="5" fill="none" stroke="${color}" stroke-width="2.2" transform="rotate(-20 10.5 27)"/>`;
  const flag1 = `<path d="M17.5 5 q10 3.5 7.5 14" fill="none" stroke="${color}" stroke-width="2"/>`;
  const flag2 = `<path d="M17.5 11 q10 3.5 7.5 13" fill="none" stroke="${color}" stroke-width="2"/>`;
  const map = {
    Rodona: holl, Blanca: holl + stem, Negra: fill + stem,
    Corxera: fill + stem + flag1, Semicorxera: fill + stem + flag1 + flag2
  };
  return `<svg viewBox="0 0 30 34" width="22" height="30" xmlns="http://www.w3.org/2000/svg"
    style="display:inline-block;vertical-align:middle">${map[name] || fill}</svg>`;
}

function renderStaff(note) {
  const W = 320, x = 190, gap = 14;
  const yTop = 44;                         // línia 5 (F5, pos 4)
  const y = pos => yTop + (4 - pos) * gap; // pos 0 (E4) = línia inferior
  let svg = `<svg class="staff-svg" viewBox="0 0 ${W} 150" xmlns="http://www.w3.org/2000/svg">`;
  for (let i = 0; i < 5; i++) {
    const yy = yTop + i * gap;
    svg += `<line x1="24" y1="${yy}" x2="${W - 20}" y2="${yy}" stroke="var(--ink-dim)" stroke-width="1.4" opacity=".7"/>`;
  }
  svg += `<text x="30" y="${y(2) + 20}" font-size="58" fill="var(--accent)" font-family="serif">𝄞</text>`;
  // Línies addicionals
  if (note.pos <= -2) svg += `<line x1="${x - 16}" y1="${y(-2)}" x2="${x + 16}" y2="${y(-2)}" stroke="var(--ink-dim)" stroke-width="1.4"/>`;
  if (note.pos >= 5)  svg += `<line x1="${x - 16}" y1="${y(5)}"  x2="${x + 16}" y2="${y(5)}"  stroke="var(--ink-dim)" stroke-width="1.4"/>`;
  // Cap de nota
  svg += `<ellipse cx="${x}" cy="${y(note.pos)}" rx="9.5" ry="7" fill="var(--accent)" transform="rotate(-18 ${x} ${y(note.pos)})"/>`;
  svg += `</svg>`;
  return svg;
}

// ════════════════════════════════════════════════════════════════════════════
// 1 · LLEGIR NOTA — dibuixa una nota, l'alumne tria el nom llatí.
// data: { pool: 'basic'|'liniies'|'espais'|'totes' }
// ════════════════════════════════════════════════════════════════════════════
function noteRead(host, data, api) {
  const note = pick(poolFor(data.pool));
  host.appendChild(el('div', 'prompt', 'Quina <b>nota</b> hi ha escrita al pentagrama?'));
  host.insertAdjacentHTML('beforeend', renderStaff(note));
  const play = el('button', 'btn small play-btn', '🔊 Escoltar');
  play.addEventListener('click', () => api.audio.playNote(note.midi));
  host.appendChild(play);
  host.appendChild(optionsGrid(NOTE_NAMES, (lab, btn) => {
    if (lab === note.la) { markGood(btn); api.audio.playNote(note.midi); api.solved(); }
    else { markBad(btn); api.failed(); }
  }));
  api.hint(`Recorda: la clau de sol neix envoltant la segona línia (Sol).`);
}

// ════════════════════════════════════════════════════════════════════════════
// 2 · ENIGMA DE NOTA — pista textual (Tema_02 §7), sense dibuixar-la.
// data: { style: 'posicional'|'funcional' }
// ════════════════════════════════════════════════════════════════════════════
function noteEnigma(host, data, api) {
  const table = data.style === 'funcional' ? NOTA_PISTA_FUNCIONAL : NOTA_PISTA_POSICIONAL;
  const keys = Object.keys(table);
  const en = pick(keys);
  const note = NOTES.find(n => n.en === en);
  host.appendChild(el('div', 'prompt', `L'oracle xiuxiueja: <br><b>«${table[en]}»</b><br>Quina nota descriu?`));
  host.appendChild(optionsGrid(NOTE_NAMES, (lab, btn) => {
    if (lab === note.la) { markGood(btn); api.audio.playNote(note.midi); api.solved(); }
    else { markBad(btn); api.failed(); }
  }));
  api.hint('Pensa en on cau la nota dins del pentagrama o el seu paper en el to de Do.');
}

// ════════════════════════════════════════════════════════════════════════════
// 3 · OMPLIR EL COMPÀS — sumar figures fins al valor del compàs (Tema_01 §3).
// data: { compas: '4/4'|'3/4'|'2/4', figures: [noms permesos] }
// ════════════════════════════════════════════════════════════════════════════
function fillMeasure(host, data, api) {
  const compas = COMPASSOS.find(c => c.nom === data.compas) || COMPASSOS[0];
  const allowed = (data.figures || ['Negra', 'Blanca', 'Corxera']).map(n => FIG[n]);
  host.appendChild(el('div', 'prompt', `Omple un compàs de <b>${compas.nom}</b>: les figures han de sumar exactament <b>${compas.pulsos}</b> temps.`));

  const row = el('div', 'slot-row');
  const placeholder = el('span', 'lab', 'Toca les figures de sota per omplir el compàs…');
  row.appendChild(placeholder);
  host.appendChild(row);

  const sumInd = el('div', 'sum-ind', `Suma: 0 / ${compas.pulsos}`);
  host.appendChild(sumInd);

  const tray = el('div', 'tray');
  allowed.forEach(f => {
    const chip = el('button', 'chip', `<span class="glyph">${figureSVG(f.nom)}</span><span class="lab">${f.nom} (${f.val})</span>`);
    chip.addEventListener('click', () => addFig(f));
    tray.appendChild(chip);
  });
  host.appendChild(tray);

  const placed = [];
  function refresh() {
    row.innerHTML = '';
    if (!placed.length) { row.appendChild(placeholder); }
    placed.forEach((f, i) => {
      const c = el('button', 'chip sel', `<span class="glyph">${figureSVG(f.nom)}</span><span class="lab">${f.nom}</span>`);
      c.title = 'Treure';
      c.addEventListener('click', () => { placed.splice(i, 1); refresh(); });
      row.appendChild(c);
    });
    const sum = placed.reduce((s, f) => s + f.val, 0);
    sumInd.textContent = `Suma: ${sum} / ${compas.pulsos}`;
  }
  function addFig(f) { placed.push(f); api.audio.playFigure(f.val); refresh(); }

  const actions = el('div', 'actions');
  const check = el('button', 'btn primary', 'Segellar el compàs');
  check.addEventListener('click', () => {
    const sum = placed.reduce((s, f) => s + f.val, 0);
    if (Math.abs(sum - compas.pulsos) < 0.001) { api.audio.correct(); api.solved(); }
    else { api.failed(sum > compas.pulsos ? 'Massa temps! El compàs vessa.' : 'Encara falten temps.'); }
  });
  actions.appendChild(check);
  host.appendChild(actions);
  api.hint(`Una negra = 1 temps, una blanca = 2, una corxera = ½.`);
}

// ════════════════════════════════════════════════════════════════════════════
// 4 · EQUIVALÈNCIES — quantes figures petites caben en una de gran (Tema_01).
// data: {}
// ════════════════════════════════════════════════════════════════════════════
function equivalence(host, data, api) {
  const bigs = FIGURES.filter(f => f.val >= 0.5);
  let big, small;
  do { big = pick(bigs); small = pick(FIGURES.filter(f => f.val < big.val)); } while (!small);
  const answer = Math.round(big.val / small.val);
  host.appendChild(el('div', 'prompt', `Quantes <b>${small.nom.toLowerCase()}s</b> ${figureSVG(small.nom)} fan una <b>${big.nom.toLowerCase()}</b> ${figureSVG(big.nom)}?`));
  const set = new Set([answer, answer * 2, Math.max(1, answer / 2), answer + 2]);
  const opts = shuffle([...set]).slice(0, 4).map(String);
  if (!opts.includes(String(answer))) opts[0] = String(answer);
  host.appendChild(optionsGrid(shuffle(opts), (lab, btn) => {
    if (parseInt(lab, 10) === answer) { markGood(btn); api.audio.correct(); api.solved(); }
    else { markBad(btn); api.failed(); }
  }));
  api.hint(`Divideix el valor gran (${big.val}) entre el petit (${small.val}).`);
}

// ════════════════════════════════════════════════════════════════════════════
// 5 · CLASSIFICAR INSTRUMENTS — assignar cada instrument a la seva família.
// data: { families: [...], perFamily: n }
// ════════════════════════════════════════════════════════════════════════════
function instrumentFamily(host, data, api) {
  const fams = data.families || ['Corda', 'Vent-metall', 'Percussió', 'Tecla'];
  const per = data.perFamily || 1;
  let items = [];
  fams.forEach(f => { items = items.concat(sample(instrumentsByFamily(f), per)); });
  items = shuffle(items);

  host.appendChild(el('div', 'prompt', 'Toca un <b>instrument</b> i després la seva <b>família</b>.'));
  const tray = el('div', 'tray');
  host.appendChild(tray);
  const bins = el('div', 'bins');
  host.appendChild(bins);

  let selected = null;
  const remaining = new Set(items.map(i => i.nom));

  items.forEach(i => {
    const chip = el('button', 'chip', `<span class="glyph">${i.icon}</span><span class="lab">${i.nom}</span>`);
    chip.dataset.nom = i.nom;
    chip.addEventListener('click', () => {
      tray.querySelectorAll('.chip').forEach(c => c.classList.remove('sel'));
      chip.classList.add('sel'); selected = i;
    });
    tray.appendChild(chip);
  });

  fams.forEach(f => {
    const bin = el('div', 'bin', `<h4>${f}</h4><div class="bin-items"></div>`);
    bin.addEventListener('click', () => {
      if (!selected) return;
      if (selected.fam === f) {
        const chip = tray.querySelector(`.chip[data-nom="${CSS.escape(selected.nom)}"]`);
        if (chip) chip.remove();
        bin.querySelector('.bin-items').appendChild(
          el('span', 'chip good', `<span class="glyph">${selected.icon}</span><span class="lab">${selected.nom}</span>`));
        remaining.delete(selected.nom);
        api.audio.correct(); selected = null;
        if (remaining.size === 0) api.solved();
      } else {
        bin.classList.add('over'); setTimeout(() => bin.classList.remove('over'), 400);
        api.failed('Aquest instrument és d’una altra família.');
      }
    });
    bins.appendChild(bin);
  });
  api.hint('Corda vibra amb cordes; vent-metall són tubs de llautó; percussió es colpeja; tecla té tecles.');
}

// ════════════════════════════════════════════════════════════════════════════
// 6 · TIMBRE — identificar l'instrument per la descripció del seu so (Tema_06).
// data: {}
// ════════════════════════════════════════════════════════════════════════════
function timbreId(host, data, api) {
  const withTimbre = INSTRUMENTS.filter(i => i.timbre);
  const target = pick(withTimbre);
  const distract = sample(withTimbre.filter(i => i.nom !== target.nom && i.fam !== target.fam), 3);
  const opts = shuffle([target, ...distract]);
  host.appendChild(el('div', 'prompt', `Un so <b>${target.timbre}</b>. Quin instrument és?`));
  host.appendChild(optionsGrid(opts.map(o => `${o.icon} ${o.nom}`), (lab, btn) => {
    if (lab.endsWith(target.nom)) { markGood(btn); api.audio.correct(); api.solved(); }
    else { markBad(btn); api.failed(); }
  }));
  api.hint('Pensa en el material i el registre: metall brillant? fusta càlida? corda vellutada?');
}

// ════════════════════════════════════════════════════════════════════════════
// 7 · TRIVIA MIXTA — gauntlet curt de preguntes barrejades (repàs global).
// data: { questions: [{q, options, answer}] } | { count: n }
// ════════════════════════════════════════════════════════════════════════════
// Opcions numèriques: garanteix 4 valors DISTINTS que sempre inclouen la resposta
// (abans, per a valors petits, podien col·lapsar a 2 opcions repetides).
function numOptions(answer) {
  const s = new Set([answer]);
  [answer * 2, Math.max(1, Math.round(answer / 2)), answer + 1, answer + 2, answer + 4, Math.max(1, answer - 1)]
    .forEach(v => { if (s.size < 4 && v >= 1) s.add(v); });
  let v = answer + 3; while (s.size < 4) { if (v >= 1) s.add(v); v++; }
  return shuffle([...s].slice(0, 4).map(String));
}
function noteOptions(note) { return shuffle(sample(NOTE_NAMES.filter(x => x !== note.la), 3).concat(note.la)); }

// Set de GENERADORS de pregunta (7 tipus). makeMixQuestions n'agafa n en ordre
// ALEATORI sense repetir dins de la mateixa tanda → la trivia de cada joc (i de
// cada partida) surt diferent, no un patró fix.
const MIX_GENERATORS = [
  // valor d'una figura
  () => { const f = pick(FIGURES.filter(x => x.val >= 1)); return { q: `Quants temps val una ${f.nom.toLowerCase()}?`, options: numOptions(f.val), answer: String(f.val) }; },
  // equivalència entre figures
  () => { const bigs = FIGURES.filter(x => x.val >= 0.5); let big, small; do { big = pick(bigs); small = pick(FIGURES.filter(x => x.val < big.val)); } while (!small); const ans = Math.round(big.val / small.val); return { q: `Quantes ${small.nom.toLowerCase()}s fan una ${big.nom.toLowerCase()}?`, options: numOptions(ans), answer: String(ans) }; },
  // família d'un instrument
  () => { const i = pick(INSTRUMENTS); return { q: `A quina família pertany «${i.nom}»?`, options: shuffle([i.fam, ...sample(FAMILIES.filter(x => x !== i.fam), 3)]), answer: i.fam }; },
  // timbre → instrument
  () => { const wt = INSTRUMENTS.filter(x => x.timbre); const t = pick(wt); return { q: `Quin instrument té un so ${t.timbre}?`, options: shuffle([t.nom, ...sample(wt.filter(x => x.nom !== t.nom && x.fam !== t.fam), 3).map(x => x.nom)]), answer: t.nom }; },
  // símbol d'alteració
  () => { const a = pick(ALTERACIONS); return { q: `Quin símbol significa «${a.efecte.toLowerCase()}»?`, options: shuffle(['♯', '♭', '♮', '𝄞']), answer: a.sym }; },
  // nota per pista posicional
  () => { const en = pick(Object.keys(NOTA_PISTA_POSICIONAL)); const note = NOTES.find(x => x.en === en); return { q: `Quina nota ${NOTA_PISTA_POSICIONAL[en]}?`, options: noteOptions(note), answer: note.la }; },
  // nota per pista funcional
  () => { const en = pick(Object.keys(NOTA_PISTA_FUNCIONAL)); const note = NOTES.find(x => x.en === en); return { q: `Quina nota ${NOTA_PISTA_FUNCIONAL[en]}?`, options: noteOptions(note), answer: note.la }; }
];

export function makeMixQuestions(n = 5) {
  const qs = [];
  let bag = [];
  for (let k = 0; k < n; k++) {
    if (!bag.length) bag = shuffle(MIX_GENERATORS.slice());   // reomple i barreja quan s'esgota
    qs.push(bag.pop()());
  }
  return qs;
}
function trivia(host, data, api) {
  const questions = data.questions || makeMixQuestions(data.count || 3);
  let idx = 0;
  const prog = el('div', 'sum-ind', '');
  const box = el('div', '');
  host.appendChild(prog); host.appendChild(box);
  function render() {
    let fet = false;   // un doble clic no pot saltar la pregunta següent
    prog.textContent = `Pregunta ${idx + 1} / ${questions.length}`;
    box.innerHTML = '';
    const q = questions[idx];
    box.appendChild(el('div', 'prompt', q.q));
    box.appendChild(optionsGrid(shuffle(q.options), (lab, btn) => {
      if (fet) return;
      if (lab === q.answer) {
        fet = true;
        markGood(btn); api.audio.correct();
        idx++;
        if (idx >= questions.length) api.solved(); else setTimeout(render, 350);
      } else { markBad(btn); api.failed(); }
    }));
  }
  render();
  api.hint(data.hint || 'Una mica de cada sessió. Pensa en quina paraula clau hi surt i descarta el que segur que no és.');
}

// ════════════════════════════════════════════════════════════════════════════
// 8 · DECISIÓ NARRATIVA — sense resposta dolenta; deixa una "memòria" persistent.
// data: { text, hint?, options: [{ label, memory }] }
// ════════════════════════════════════════════════════════════════════════════
function choice(host, data, api) {
  host.appendChild(el('div', 'prompt', data.text || 'Tria el teu camí.'));
  const grid = el('div', 'options');
  grid.style.gridTemplateColumns = '1fr';
  grid.style.maxWidth = '520px';
  (data.options || []).forEach(o => {
    const b = el('button', 'opt', o.label);
    b.style.fontSize = '1rem';
    b.addEventListener('click', () => { if (grid.dataset.fet) return; grid.dataset.fet = '1'; markGood(b); if (o.memory) api.remember(o.memory); api.audio.correct(); api.solved(); });
    grid.appendChild(b);
  });
  host.appendChild(grid);
  api.hint(data.hint || 'No hi ha resposta dolenta: el camí que tries et defineix.');
}

// ════════════════════════════════════════════════════════════════════════════
// 9 · INTERVAL — distància diatònica entre dues notes (firma d'Estació Æther).
// ════════════════════════════════════════════════════════════════════════════
function intervalId(host, data, api) {
  // Una sola octava (Do..Si): els noms són únics → l'interval no és ambigu.
  const OCT = NOTES.slice(0, 7);
  let a, b, dist;
  do { a = pick(OCT); b = pick(OCT); dist = intervalBetween(a, b); }
  while (dist < 2 || dist > 7 || a.la === b.la);
  host.appendChild(el('div', 'prompt', `Quina <b>distància</b> (interval) hi ha entre <b>${a.la}</b> i <b>${b.la}</b>?`));
  const play = el('button', 'btn small play-btn', '🔊 Escoltar les dues notes');
  play.addEventListener('click', () => { api.audio.playNote(a.midi); setTimeout(() => api.audio.playNote(b.midi), 480); });
  host.appendChild(play);
  const correct = INTERVAL_NOMS[dist];
  const distract = sample([2, 3, 4, 5, 6, 7, 8].map(d => INTERVAL_NOMS[d]).filter(x => x !== correct), 3);
  host.appendChild(optionsGrid(shuffle([correct, ...distract]), (lab, btn) => {
    if (lab === correct) { markGood(btn); api.audio.correct(); api.solved(); }
    else { markBad(btn); api.failed(); }
  }));
  api.hint('Compta els graus incloent les dues notes: Do→Sol = 5 → una quinta.');
}

// ════════════════════════════════════════════════════════════════════════════
// 10 · PERFIL MELÒDIC — cap on es mou una melodia (firma d'El Jardí).
// ════════════════════════════════════════════════════════════════════════════
function melodyContour(host, data, api) {
  const keys = ['Ascendent', 'Descendent', 'Repetida', 'Ona'];
  const target = pick(keys);
  const N = NOTES, s = 2 + Math.floor(Math.random() * (N.length - 6));
  let idx;
  if (target === 'Ascendent') idx = [s, s + 1, s + 2, s + 3];
  else if (target === 'Descendent') idx = [s + 3, s + 2, s + 1, s];
  else if (target === 'Repetida') idx = [s, s, s, s];
  else idx = [s, s + 2, s + 3, s + 1];              // ona: puja i torna
  const seq = idx.map(i => N[i].midi);
  host.appendChild(el('div', 'prompt', 'Escolta la melodia. <b>Cap on es mou?</b>'));
  const play = el('button', 'btn small play-btn', '🔊 Escoltar la melodia');
  const playSeq = () => seq.forEach((m, i) => setTimeout(() => api.audio.playNote(m, 0.5), i * 430));
  play.addEventListener('click', playSeq);
  host.appendChild(play);
  playSeq();
  host.appendChild(optionsGrid(shuffle(keys), (lab, btn) => {
    if (lab === target) { markGood(btn); api.audio.correct(); api.solved(); }
    else { markBad(btn); api.failed(); }
  }));
  api.hint('Fixa\'t només en la direcció: més agut? més greu? igual? o puja i baixa?');
}

// ════════════════════════════════════════════════════════════════════════════
// 11 · AIRE / TEMPO — relacionar el nom italià amb la velocitat (firma Rellotger).
// ════════════════════════════════════════════════════════════════════════════
function tempoMatch(host, data, api) {
  const t = pick(TEMPI);
  host.appendChild(el('div', 'prompt', `L'aire <b>${t.nom}</b>. A quina velocitat batega el pols?`));
  const distract = sample(TEMPI.filter(x => x.nom !== t.nom), 3);
  host.appendChild(optionsGrid(shuffle([t, ...distract]).map(x => `${x.bpm} bpm`), (lab, btn) => {
    if (lab === `${t.bpm} bpm`) { markGood(btn); api.audio.correct(); api.solved(); }
    else { markBad(btn); api.failed(); }
  }));
  api.hint(`«${t.nom}»: ${t.desc}. Recorda que Largo és el més lent i Presto el més ràpid.`);
}

// ════════════════════════════════════════════════════════════════════════════
// 12 · L'INTRÚS — tres comparteixen propietat, un no (firma El Detectiu).
// ════════════════════════════════════════════════════════════════════════════
function oddOneOut(host, data, api) {
  const mode = pick(['fam', 'fam', 'dyn']);
  let items, prompt;
  if (mode === 'fam') {
    const fam = pick(FAMILIES.filter(f => instrumentsByFamily(f).length >= 3));
    const three = sample(instrumentsByFamily(fam), 3);
    const other = pick(INSTRUMENTS.filter(i => i.fam !== fam));
    items = shuffle([...three.map(i => ({ html: `${i.icon}<br>${i.nom}`, bad: false })), { html: `${other.icon}<br>${other.nom}`, bad: true }]);
    prompt = 'Tres d\'aquests instruments són de la <b>mateixa família</b>. Quin és l\'intrús?';
  } else {
    const dyn = sample(DINAMIQUES, 3).map(d => ({ html: `<b>${d.sym}</b><br><span style="font-size:.8rem">${d.nom}</span>`, bad: false }));
    const tem = pick(TEMPI);
    items = shuffle([...dyn, { html: `<b>${tem.nom}</b><br><span style="font-size:.8rem">aire</span>`, bad: true }]);
    prompt = 'Tres són matisos de <b>dinàmica</b> (intensitat). Quin no ho és?';
  }
  host.appendChild(el('div', 'prompt', prompt));
  const grid = el('div', 'options');
  items.forEach(it => {
    const b = el('button', 'opt', it.html);
    b.addEventListener('click', () => {
      if (it.bad) { markGood(b); api.audio.correct(); api.solved(); }
      else { markBad(b); api.failed('Aquest sí que encaixa amb els altres.'); }
    });
    grid.appendChild(b);
  });
  host.appendChild(grid);
  api.hint('Busca la propietat que comparteixen tres i que el quart no té.');
}

// ════════════════════════════════════════════════════════════════════════════
// 13 · REPRODUIR RITME — repeteix la seqüència de figures (firma Rellotger/Samurai).
// data: { mode:'echo'|'read', len, figures:[noms] }
// ════════════════════════════════════════════════════════════════════════════
function rhythmTap(host, data, api) {
  const allowed = (data.figures || ['Negra', 'Corxera', 'Blanca']).map(n => FIG[n]);
  const count = data.len || 4;
  const mode = data.mode || 'echo';
  const seq = Array.from({ length: count }, () => pick(allowed));

  host.appendChild(el('div', 'prompt', mode === 'echo'
    ? 'Escolta la seqüència rítmica i <b>reprodueix-la</b> amb les figures.'
    : 'Memoritza la seqüència i <b>reprodueix-la</b> amb les figures.'));

  const show = el('div', 'slot-row');
  host.appendChild(show);
  const playSeq = () => seq.forEach((f, i) => setTimeout(() => api.audio.playFigure(f.val), i * 520));

  if (mode === 'echo') {
    show.innerHTML = '<span class="lab">🔊 Escolta amb atenció…</span>';
    const bPlay = el('button', 'btn small play-btn', '🔊 Tornar a escoltar');
    bPlay.addEventListener('click', playSeq);
    host.appendChild(bPlay);
    playSeq();
  } else {
    seq.forEach(f => show.appendChild(el('span', 'chip', `<span class="glyph">${figureSVG(f.nom)}</span>`)));
    setTimeout(() => { show.innerHTML = '<span class="lab">Ara reprodueix-la de memòria…</span>'; }, 500 + count * 650);
  }

  const answer = [];
  const ansRow = el('div', 'slot-row');
  const aph = el('span', 'lab', 'La teva seqüència…');
  ansRow.appendChild(aph);
  host.appendChild(ansRow);
  function refresh() {
    ansRow.innerHTML = '';
    if (!answer.length) ansRow.appendChild(aph);
    answer.forEach((f, i) => {
      const c = el('span', 'chip sel', `<span class="glyph">${figureSVG(f.nom)}</span>`);
      c.addEventListener('click', () => { answer.splice(i, 1); refresh(); });
      ansRow.appendChild(c);
    });
  }
  const tray = el('div', 'tray');
  allowed.forEach(f => {
    const chip = el('button', 'chip', `<span class="glyph">${figureSVG(f.nom)}</span><span class="lab">${f.nom}</span>`);
    chip.addEventListener('click', () => { if (answer.length < seq.length) { answer.push(f); api.audio.playFigure(f.val); refresh(); } });
    tray.appendChild(chip);
  });
  host.appendChild(tray);

  const actions = el('div', 'actions');
  const bChk = el('button', 'btn primary', 'Confirmar seqüència');
  bChk.addEventListener('click', () => {
    if (answer.length === seq.length && answer.every((f, i) => f.nom === seq[i].nom)) { api.audio.correct(); api.solved(); }
    else api.failed('La seqüència no coincideix. Torna a escoltar-la.');
  });
  actions.appendChild(bChk);
  host.appendChild(actions);
  api.hint('Fixa\'t en l\'ordre i en la durada de cada cop.');
}

// ════════════════════════════════════════════════════════════════════════════
// 14 · CONSTRUIR ACORD — tria 1a-3a-5a de l'acord major (firma La Torre).
// ════════════════════════════════════════════════════════════════════════════
const TRIADS = [
  { root: 'Do', notes: ['Do', 'Mi', 'Sol'] },
  { root: 'Fa', notes: ['Fa', 'La', 'Do'] },
  { root: 'Sol', notes: ['Sol', 'Si', 'Re'] }
];
function chordBuild(host, data, api) {
  const tri = pick(TRIADS);
  host.appendChild(el('div', 'prompt', `Forma l'acord perfecte major de <b>${tri.root}</b>: tria les seves <b>tres notes</b> (1a · 3a · 5a).`));
  const chosen = new Set();
  const grid = el('div', 'options');
  ESCALA.forEach(n => {
    const b = el('button', 'opt', n);
    b.addEventListener('click', () => {
      if (b.classList.contains('good')) { b.classList.remove('good'); chosen.delete(n); }
      else { b.classList.add('good'); chosen.add(n); }
    });
    grid.appendChild(b);
  });
  host.appendChild(grid);
  const actions = el('div', 'actions');
  const bChk = el('button', 'btn primary', '⚡ Encendre el conjur');
  bChk.addEventListener('click', () => {
    const want = tri.notes;
    if (chosen.size === 3 && want.every(x => chosen.has(x))) {
      want.forEach((n, i) => { const nn = NOTES.find(x => x.la === n); if (nn) setTimeout(() => api.audio.playNote(nn.midi, 0.9), i * 90); });
      setTimeout(() => api.solved(), 400);
    } else api.failed('Encara no és l\'acord. Recorda: 1a, salta, 3a, salta, 5a.');
  });
  actions.appendChild(bChk);
  host.appendChild(actions);
  api.hint(`Parteix de ${tri.root} i salta una nota cada cop.`);
}

// ════════════════════════════════════════════════════════════════════════════
// 15 · CONSTRUIR L'ESCALA — ordena les notes de greu a agut (firma Jocs Pítics).
// ════════════════════════════════════════════════════════════════════════════
function scaleBuilder(host, data, api) {
  const target = data.notes || ESCALA;
  host.appendChild(el('div', 'prompt', 'Reconstrueix l\'escala en ordre, del graó <b>més greu</b> al <b>més agut</b>.'));
  const slotRow = el('div', 'slot-row');
  const ph = el('span', 'lab', 'Toca les notes en ordre ascendent…');
  slotRow.appendChild(ph);
  host.appendChild(slotRow);
  const placed = [];
  function refresh() {
    slotRow.innerHTML = '';
    if (!placed.length) slotRow.appendChild(ph);
    placed.forEach(n => slotRow.appendChild(el('span', 'chip sel', `<span class="lab">${n}</span>`)));
  }
  const tray = el('div', 'tray');
  shuffle(target.slice()).forEach(n => {
    const chip = el('button', 'chip', `<span class="lab">${n}</span>`);
    chip.addEventListener('click', () => {
      if (chip.disabled) return;
      if (n === target[placed.length]) {
        placed.push(n); chip.disabled = true; chip.classList.add('sel');
        const nn = NOTES.find(x => x.la === n); if (nn) api.audio.playNote(nn.midi, 0.4);
        refresh();
        if (placed.length === target.length) { api.audio.correct(); api.solved(); }
      } else { chip.classList.add('bad'); setTimeout(() => chip.classList.remove('bad'), 400); api.failed('Aquesta no és la següent en pujar.'); }
    });
    tray.appendChild(chip);
  });
  host.appendChild(tray);
  api.hint('Comença pel Do i puja graó a graó: Do-Re-Mi-Fa-Sol-La-Si.');
}

// ════════════════════════════════════════════════════════════════════════════
// 16 · ORDENAR DINÀMIQUES — del més fluix al més fort (firma La Legió).
// ════════════════════════════════════════════════════════════════════════════
function dynamicsOrder(host, data, api) {
  const set = shuffle(DINAMIQUES.slice()).slice(0, data.count || 5).sort((a, b) => a.nivell - b.nivell);
  const target = set.map(d => d.sym);
  host.appendChild(el('div', 'prompt', 'Ordena les dinàmiques del <b>més fluix</b> al <b>més fort</b>.'));
  const slotRow = el('div', 'slot-row');
  const ph = el('span', 'lab', 'Toca els matisos de més suau a més potent…');
  slotRow.appendChild(ph);
  host.appendChild(slotRow);
  const placed = [];
  function refresh() {
    slotRow.innerHTML = '';
    if (!placed.length) slotRow.appendChild(ph);
    placed.forEach(sym => slotRow.appendChild(el('span', 'chip sel', `<span class="lab"><b>${sym}</b></span>`)));
  }
  const tray = el('div', 'tray');
  shuffle(set.slice()).forEach(d => {
    const chip = el('button', 'chip', `<span class="lab"><b>${d.sym}</b><br>${d.nom}</span>`);
    chip.addEventListener('click', () => {
      if (chip.disabled) return;
      if (d.sym === target[placed.length]) {
        placed.push(d.sym); chip.disabled = true; chip.classList.add('sel');
        api.audio.playFigure(1, 60 + d.nivell * 4); refresh();
        if (placed.length === target.length) { api.audio.correct(); api.solved(); }
      } else { chip.classList.add('bad'); setTimeout(() => chip.classList.remove('bad'), 400); api.failed('Encara n\'hi ha de més fluixos.'); }
    });
    tray.appendChild(chip);
  });
  host.appendChild(tray);
  api.hint('De menys a més: pp · p · mp · mf · f · ff.');
}

// ════════════════════════════════════════════════════════════════════════════
// 17 · SÍMBOLS — relaciona cada signe amb el que fa (firma El Camí del Samurai).
// ════════════════════════════════════════════════════════════════════════════
function symbolMatch(host, data, api) {
  const bag = shuffle(SIMBOLS.slice()).slice(0, data.count || 4);
  let idx = 0;
  const prog = el('div', 'sum-ind', '');
  const box = el('div', '');
  host.appendChild(prog); host.appendChild(box);
  function render() {
    prog.textContent = `Símbol ${idx + 1} / ${bag.length}`;
    box.innerHTML = '';
    const s = bag[idx];
    box.appendChild(el('div', 'prompt', `<span style="font-size:2.4rem;color:var(--accent)">${s.sym}</span><br>Aquest és el <b>${s.nom}</b>. Què fa?`));
    const distract = sample(SIMBOLS.filter(x => x.nom !== s.nom), 3).map(x => x.desc);
    box.appendChild(optionsGrid(shuffle([s.desc, ...distract]), (lab, btn) => {
      if (lab === s.desc) { markGood(btn); api.audio.correct(); idx++; if (idx >= bag.length) api.solved(); else setTimeout(render, 320); }
      else { markBad(btn); api.failed(); }
    }));
  }
  render();
  api.hint('Pensa en quina ORDRE dóna cada signe a qui llegeix la partitura.');
}

export const PUZZLES = {
  noteRead, noteEnigma, fillMeasure, equivalence, instrumentFamily, timbreId, trivia, choice,
  intervalId, melodyContour, tempoMatch, oddOneOut, rhythmTap, chordBuild, scaleBuilder, dynamicsOrder, symbolMatch
};
