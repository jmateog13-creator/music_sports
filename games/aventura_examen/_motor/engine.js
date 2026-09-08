// ============================================================================
// engine.js — Orquestrador del Motor d'Aventura (data-driven).
// Rep un `config` (skin + narrativa + llista de proves) i renderitza TOT el
// cicle: landing → intro → proves seqüencials → codi final → victòria/diploma.
// Progrés en sessionStorage; codi únic per equip; `freezeScreen` en lloc de
// cronòmetre (doc §15). Pedagogia: sense "Game Over" — l'error només congela
// uns segons i convida a tornar a provar.
//
// DIFERENCIACIÓ (juliol 2026): perquè cap aventura sembli un clon, el motor
// exposa 4 palanques per config, totes retrocompatibles:
//   · cfg.hud       → metàfora de progrés: 'code' (dots+xifres, per defecte),
//                     'collect' (fitxes temàtiques) o 'trail' (camí de fites).
//   · cfg.alphabet  → alfabet del codi final ('0123456789' per defecte; pot ser
//                     runes, xifres romanes, lletres de nota, símbols…).
//   · cfg.final     → { input:'text'|'pick', title, prompt, icon }. 'pick'
//                     construeix el codi clicant glifs (alfabets no teclejables).
//   · longitud      → derivada de cfg.trials.length (res no assumeix 8).
// ============================================================================
'use strict';
import { PUZZLES } from './puzzles.js';
import { TEACHINGS } from './content.js';
import { showNarrative } from './narrator.js';
import { getMachineId, resetMachineId, getCode, getDigit } from './codeGen.js';
import * as audio from './audio.js';

let cfg = null;
let root = null;
let hintText = '';
let errStreak = 0;
const FREEZE_AFTER = 2;   // fallades consecutives dins la mateixa prova
const FREEZE_SECS = 6;

// ─── Estat ──────────────────────────────────────────────────────────────────
const KEY = () => `adv_${cfg.id}_v1`;
function ALPHA() { return cfg.alphabet || '0123456789'; }
function load() {
  try { return JSON.parse(sessionStorage.getItem(KEY())) || null; } catch { return null; }
}
function save(s) { sessionStorage.setItem(KEY(), JSON.stringify(s)); }
function fresh(name) {
  const n = cfg.trials.length;
  return { name, started: Date.now(), current: 0, done: Array(n).fill(false),
           digits: Array(n).fill(''), errors: 0, finished: false, memories: [] };
}

// ─── Helpers ──────────────────────────────────────────────────────────────
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function clear() { root.innerHTML = ''; }
function len() { return cfg.trials.length; }

// ════════════════════════════════════════════════════════════════════════════
// LANDING
// ════════════════════════════════════════════════════════════════════════════
function renderLanding() {
  clear();
  const wrap = el('div', 'land');
  wrap.innerHTML = `
    <div class="land-card">
      <p class="flag">${cfg.flag || 'Aulatech · Aventures Musicals'}</p>
      <div class="hero-emblem">${cfg.emblem || '✦'}</div>
      <h1>${cfg.title}</h1>
      <p class="tagline">${cfg.tagline || ''}</p>
      <input type="text" id="pname" class="name-input" maxlength="30" placeholder="Nom de l'equip o jugador/a" autocomplete="off">
      <div class="btn-row">
        <button class="btn primary" id="bStart">${cfg.startLabel || '▶ Començar'}</button>
      </div>
      <div class="btn-row" style="margin-top:12px">
        <button class="btn small" id="bCont">Continuar partida</button>
        <button class="btn small danger" id="bReset">Esborrar progrés</button>
      </div>
      <p class="credit">${cfg.credit || ''}</p>
      <p class="credit" style="margin-top:10px;font-size:.78rem">
        Codi d'equip: <b id="mid">…</b>
        <button class="btn small" id="bNewCode" title="Només professorat">↻ nou codi</button>
      </p>
    </div>`;
  root.appendChild(wrap);

  document.getElementById('mid').textContent = getMachineId(cfg.prefix);
  document.getElementById('bNewCode').onclick = () => {
    if (confirm('Generar un codi nou per a aquest equip? (només professorat)')) { resetMachineId(cfg.prefix); location.reload(); }
  };
  document.getElementById('bStart').onclick = () => {
    const name = document.getElementById('pname').value.trim();
    if (!name) { const i = document.getElementById('pname'); i.style.borderColor = 'var(--bad)'; setTimeout(() => i.style.borderColor = '', 900); return; }
    audio.unlock();
    save(fresh(name));
    showNarrative(cfg.intro || [], { avatar: cfg.narratorAvatar, name: cfg.narratorName, onDone: () => renderTrial(0) });
  };
  document.getElementById('bCont').onclick = () => {
    const s = load();
    if (!s) { alert('No hi ha cap partida en curs en aquesta pestanya.'); return; }
    audio.unlock();
    s.finished ? renderVictory() : renderTrial(s.current);
  };
  document.getElementById('bReset').onclick = () => {
    if (confirm('Esborrar tot el progrés?')) { sessionStorage.removeItem(KEY()); location.reload(); }
  };
}

// ════════════════════════════════════════════════════════════════════════════
// HUD — progrés configurable per metàfora (cfg.hud.mode)
// ════════════════════════════════════════════════════════════════════════════
// Cada aventura tria com es veu el seu progrés perquè cap sembli un clon:
//   'code'    → punts + tira de xifres (llegat, per defecte).
//   'collect' → fitxes temàtiques que s'omplen (estrelles, runes, pètals…).
//   'trail'   → camí de fites connectades (via romana, traços de kanji…).
// A 'collect'/'trail' cada fita resolta mostra la icona + la seva xifra (badge),
// perquè l'alumnat conservi el codi per al segell final.
function buildHud(s, activeIdx) {
  const hud = el('div', 'hud');
  hud.appendChild(el('div', 'h-title', `${cfg.emblem || ''} ${cfg.title}`));

  const mode = (cfg.hud && cfg.hud.mode) || 'code';

  if (mode === 'code') {
    const dots = el('div', 'dots');
    for (let i = 0; i < len(); i++) {
      dots.appendChild(el('div', 'dot' + (s.done[i] ? ' done' : (i === activeIdx ? ' cur' : ''))));
    }
    hud.appendChild(dots);
    const strip = el('div', 'code-strip');
    for (let i = 0; i < len(); i++) {
      strip.appendChild(el('div', 'code-cell' + (s.digits[i] ? ' set' : ''), s.digits[i] || '·'));
    }
    hud.appendChild(strip);
  } else {
    const h = cfg.hud || {};
    const track = el('div', `track track-${mode}`);
    for (let i = 0; i < len(); i++) {
      const done = s.done[i], cur = i === activeIdx;
      const cell = el('div', 'tcell' + (done ? ' done' : (cur ? ' cur' : '')));
      const icon = done
        ? (Array.isArray(h.icons) ? (h.icons[i] || h.icon || '◆') : (h.icon || '◆'))
        : (h.slot || '◇');
      cell.innerHTML = `<span class="tico">${icon}</span>`
        + (h.badge === false ? '' : `<span class="tbadge">${s.digits[i] || ''}</span>`);
      track.appendChild(cell);
    }
    hud.appendChild(track);
  }

  const bHint = el('button', 'btn small', '💡 Pista');
  bHint.onclick = () => {
    const box = document.getElementById('hintBox');
    if (box) box.textContent = box.textContent ? '' : (hintText || 'Observa amb calma. La resposta hi és.');
  };
  hud.appendChild(bHint);
  return hud;
}

// ════════════════════════════════════════════════════════════════════════════
// PROVA
// ════════════════════════════════════════════════════════════════════════════
// Rondes per prova: cada sala/rang exigeix superar N reptes (contingut aleatori
// nou a cada ronda) abans de lliurar el seu dígit. Regla de disseny: cada nivell
// ha de suposar 4-5 respostes.
const ROUND_DEFAULTS = {
  choice: 1, trivia: 1, instrumentFamily: 1, fillMeasure: 4,
  // nous puzzles-firma:
  intervalId: 4, melodyContour: 4, tempoMatch: 4, oddOneOut: 4,
  rhythmTap: 3, chordBuild: 1, scaleBuilder: 1, dynamicsOrder: 1, symbolMatch: 1
};

function renderTrial(i) {
  let s = load(); if (!s) return renderLanding();
  if (i >= len()) return renderFinal();
  s.current = i; save(s);
  clear();

  root.appendChild(buildHud(s, i));

  const t = cfg.trials[i];
  const rounds = t.rounds ?? ROUND_DEFAULTS[t.type] ?? 4;
  let round = 0;

  const wrap = el('div', 'stage-wrap');
  wrap.innerHTML = `
    <div class="trial-head">
      <div class="kicker" id="trialKicker"></div>
      <h2>${t.title}</h2>
    </div>
    ${t.narr ? `<p class="trial-narr">${t.narr}</p>` : ''}`;
  const panel = el('div', 'panel');
  wrap.appendChild(panel);
  wrap.appendChild(el('div', 'hint-box', ''));
  const hb = wrap.querySelector('.hint-box'); hb.id = 'hintBox';
  root.appendChild(wrap);

  function runRound() {
    errStreak = 0; hintText = '';
    const k = document.getElementById('trialKicker');
    if (k) k.textContent = `${t.unit || 'Prova'} ${i + 1} / ${len()}` + (rounds > 1 ? ` · repte ${round + 1} de ${rounds}` : '');
    hb.textContent = '';
    panel.innerHTML = '';
    const fn = PUZZLES[t.type];
    if (!fn) { panel.innerHTML = `<p class="prompt">⚠ Prova desconeguda: ${t.type}</p>`; return; }
    fn(panel, t.data || {}, api);
  }

  const api = {
    audio,
    hint: (txt) => { hintText = txt; },
    remember: (txt) => { const st = load(); st.memories = st.memories || []; st.memories.push(txt); save(st); },
    solved: () => {
      round++;
      if (round < rounds) {
        audio.correct();
        flash(`✓ Repte ${round} de ${rounds} superat`, 'var(--good)');
        setTimeout(runRound, 800);
        return;
      }
      const st = load();
      st.done[i] = true;
      st.digits[i] = getDigit(cfg.prefix, len(), i, ALPHA());
      st.current = i + 1;
      save(st);
      audio.correct();
      flash(`✓ ${cfg.digitLabel || 'Dígit'} obtingut: ${st.digits[i]}`, 'var(--good)');
      setTimeout(() => renderTrial(i + 1), 950);
    },
    failed: (msg) => {
      const st = load(); st.errors++; save(st);
      audio.wrong();
      errStreak++;
      if (errStreak >= FREEZE_AFTER) { errStreak = 0; freezeScreen(FREEZE_SECS, msg); }
      else if (msg) flash(msg, 'var(--bad)');
    }
  };

  // Diàleg d'entrada al nivell (només la primera vegada, marcat a npcSeen):
  //  1. t.npc  → personatge secundari amb el seu retrat i línies pròpies.
  //  2. t.bridge → línies personalitzades del narrador per a aquest nivell.
  //  3. TEACHINGS[t.type] → lliçó genèrica del concepte, en veu del narrador
  //     (pedagogia invisible: el narrador "fa de mestre" entre nivells).
  const st0 = load();
  const seen = st0.npcSeen || {};
  if (!seen[i]) {
    st0.npcSeen = seen;
    seen[i] = true;
    save(st0);
    const dialog = t.npc
      ? { lines: t.npc.lines, avatar: t.npc.avatar || '', name: t.npc.name || '' }
      : ((t.bridge || TEACHINGS[t.type])
        ? { lines: t.bridge || TEACHINGS[t.type], avatar: cfg.narratorAvatar || '', name: cfg.narratorName || '' }
        : null);
    if (dialog) { showNarrative(dialog.lines, { avatar: dialog.avatar, name: dialog.name, onDone: runRound }); return; }
  }
  runRound();
}

// Missatge flotant efímer
function flash(text, color) {
  const f = el('div', '', text);
  f.style.cssText = `position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:70;
    background:color-mix(in srgb, var(--bg2) 90%, transparent);border:1px solid ${color};color:${color};
    padding:10px 18px;border-radius:12px;font-weight:600;backdrop-filter:blur(8px)`;
  document.body.appendChild(f);
  setTimeout(() => { f.style.transition = 'opacity .4s'; f.style.opacity = '0'; setTimeout(() => f.remove(), 400); }, 1300);
}

// ════════════════════════════════════════════════════════════════════════════
// FREEZE (penalització sense cronòmetre global)
// ════════════════════════════════════════════════════════════════════════════
function freezeScreen(secs, msg) {
  const ov = el('div', 'freeze');
  ov.innerHTML = `<div>
    <div class="big">${cfg.freezeIcon || '⏳'}</div>
    <h2>${cfg.freezeTitle || 'Sistema bloquejat'}</h2>
    <p>${msg || cfg.freezeMsg || 'Respira. Així és com aprenem. Torna-ho a provar en uns segons.'}</p>
    <div class="count">${secs}</div></div>`;
  document.body.appendChild(ov);
  const c = ov.querySelector('.count');
  let n = secs;
  const t = setInterval(() => { n--; c.textContent = n; if (n <= 0) { clearInterval(t); ov.remove(); } }, 1000);
}

// ════════════════════════════════════════════════════════════════════════════
// CODI FINAL — 'text' (teclejat) o 'pick' (construcció clicant glifs)
// ════════════════════════════════════════════════════════════════════════════
function renderFinal() {
  const s = load();
  clear();
  root.appendChild(buildHud(s, len()));
  const f = cfg.final || {};
  const inputMode = f.input || 'text';
  const target = getCode(cfg.prefix, len(), ALPHA());

  const wrap = el('div', 'stage-wrap');
  wrap.innerHTML = `
    <div class="trial-head">
      <div class="kicker">${f.kicker || 'Segell final'}</div>
      <h2>${f.title || cfg.finalTitle || 'El codi'}</h2>
    </div>
    <p class="trial-narr">${f.prompt || cfg.finalPrompt || 'Has reunit tots els dígits. Introdueix-los en ordre per obrir el segell.'}</p>`;
  const panel = el('div', 'panel'); panel.style.textAlign = 'center';
  wrap.appendChild(panel);
  root.appendChild(wrap);

  function win() {
    const st = load(); st.finished = true; save(st);
    audio.fanfare();
    showNarrative(cfg.victory || [], { avatar: cfg.narratorAvatar, name: cfg.narratorName, onDone: renderVictory });
  }

  if (inputMode === 'pick') {
    // Slots + paleta de glifs de l'alfabet. Per a alfabets no teclejables
    // (runes, símbols) o per a un segell més tàctil.
    const n = len();
    const chosen = [];
    const slots = el('div', 'pick-slots');
    for (let i = 0; i < n; i++) slots.appendChild(el('div', 'pick-slot', '·'));
    panel.appendChild(slots);

    const pal = el('div', 'pick-pal');
    [...new Set(ALPHA().split(''))].forEach(g => {
      const b = el('button', 'btn small pick-key', g);
      b.onclick = () => { if (chosen.length < n) { chosen.push(g); refresh(); } };
      pal.appendChild(b);
    });
    panel.appendChild(pal);

    const actions = el('div', 'actions');
    const bDel = el('button', 'btn', '⌫ Esborrar');
    bDel.onclick = () => { chosen.pop(); refresh(); };
    const bUnlock = el('button', 'btn primary', f.unlockLabel || '🔓 Obrir el segell');
    bUnlock.onclick = () => {
      if (chosen.join('') === target) win();
      else { document.getElementById('finalMsg').textContent = f.errMsg || 'El segell no cedeix. Revisa l’ordre dels glifs.'; audio.wrong(); }
    };
    actions.appendChild(bDel); actions.appendChild(bUnlock);
    panel.appendChild(actions);
    panel.appendChild(el('div', 'hint-box', '')).id = 'finalMsg';

    function refresh() {
      slots.querySelectorAll('.pick-slot').forEach((sl, i) => {
        sl.textContent = chosen[i] || '·';
        sl.classList.toggle('set', !!chosen[i]);
      });
    }
  } else {
    const n = len();
    panel.innerHTML = `
      <input id="finalCode" class="name-input" style="letter-spacing:.4em;font-family:'Courier New',monospace;text-transform:uppercase" maxlength="${n}" placeholder="${(f.slotChar || '•').repeat(n)}">
      <div class="actions"><button class="btn primary" id="bUnlock">${f.unlockLabel || '🔓 Obrir el segell'}</button></div>
      <div class="hint-box" id="finalMsg"></div>`;
    const inp = document.getElementById('finalCode');
    inp.value = s.digits.join('');
    document.getElementById('bUnlock').onclick = () => {
      const val = inp.value.trim().toUpperCase();
      if (val === target) win();
      else { document.getElementById('finalMsg').textContent = f.errMsg || 'El codi no encaixa. Revisa l’ordre dels dígits.'; audio.wrong(); }
    };
  }
}

// ════════════════════════════════════════════════════════════════════════════
// VICTÒRIA + DIPLOMA
// ════════════════════════════════════════════════════════════════════════════
function renderVictory() {
  const s = load();
  clear();
  const secs = Math.floor((Date.now() - s.started) / 1000);
  const mm = String(Math.floor(secs / 60)).padStart(2, '0'), ss = String(secs % 60).padStart(2, '0');
  const date = new Date().toLocaleDateString('ca-ES', { year: 'numeric', month: 'long', day: 'numeric' });
  const wrap = el('div', 'victory');
  wrap.innerHTML = `
    <div class="diploma">
      <div class="seal">${cfg.emblem || '✦'}</div>
      <h2>${cfg.victoryTitle || 'Aventura superada'}</h2>
      <p class="tagline">${cfg.title}</p>
      <p class="who">${s.name}</p>
      <p class="meta">Proves superades: ${len()}/${len()} · Errors: ${s.errors} · Temps: ${mm}:${ss}</p>
      <p class="meta">${date}</p>
      ${(s.memories && s.memories.length) ? `<p class="meta" style="margin-top:12px;font-style:italic;line-height:1.6">${s.memories.map(m => '· ' + m).join('<br>')}</p>` : ''}
    </div>
    <div class="btn-row no-print">
      <button class="btn primary" onclick="window.print()">🖨 Imprimir diploma</button>
      <button class="btn" id="bAgain">↻ Tornar a jugar</button>
    </div>`;
  root.appendChild(wrap);
  document.getElementById('bAgain').onclick = () => { sessionStorage.removeItem(KEY()); renderLanding(); };
}

// ─── API pública ────────────────────────────────────────────────────────────
export const Adventure = {
  mount(config) {
    cfg = config;
    root = document.getElementById('app');
    if (!root) { root = el('div'); root.id = 'app'; document.body.appendChild(root); }
    const s = load();
    if (s && !s.finished) renderTrial(s.current);
    else if (s && s.finished) renderLanding();
    else renderLanding();
  }
};
