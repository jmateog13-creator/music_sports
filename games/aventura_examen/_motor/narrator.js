// ============================================================================
// narrator.js — Diàleg "typewriter" genèric. El joc injecta l'avatar (SVG), el
// nom del narrador i les línies. Clic per avançar / completar la línia.
// ============================================================================
'use strict';

export function showNarrative(lines, { avatar = '', name = '', onDone } = {}) {
  if (!lines || !lines.length) { if (onDone) onDone(); return; }

  const overlay = document.createElement('div');
  overlay.className = 'narrator-overlay active';
  overlay.innerHTML = `
    <div class="narrator-box">
      <div class="narrator-avatar">${avatar}</div>
      <div class="narrator-content">
        <div class="narrator-name">${name}</div>
        <div class="narrator-text" id="narr-text"></div>
        <div class="narrator-continue">▶ Toca per continuar</div>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  let idx = 0, typing = false, timer = null;
  const target = overlay.querySelector('#narr-text');

  function typeOne(text) {
    typing = true; target.textContent = ''; let i = 0;
    const tick = () => {
      if (i < text.length) { target.textContent += text[i++]; timer = setTimeout(tick, 22); }
      else typing = false;
    };
    tick();
  }
  function next() {
    if (typing) { clearTimeout(timer); target.textContent = lines[idx]; typing = false; return; }
    idx++;
    if (idx >= lines.length) { overlay.remove(); if (onDone) onDone(); return; }
    typeOne(lines[idx]);
  }
  overlay.addEventListener('click', next);
  typeOne(lines[0]);
}
