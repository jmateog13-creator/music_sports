/**
 * CORE APPLICATION LOGIC · Música i Esport (v3.0)
 *
 * Arquitectura:
 *   · Estat persistent a localStorage clau `sports_club_project` (compartit amb stadium.js)
 *   · El "Press Kit" és UNA sola entitat (clubData extès). Cada sessió n'omple una peça.
 *   · El sidebar mostra un tauler-trencaclosques de 6 peces sempre visible.
 *   · Cada sessió acaba amb un botó "LLIURAR PEÇA" (checkpoint obligatori).
 *   · "PRESS KIT EXPRESS" omple valors per defecte per als alumnes que es desordenen.
 */

const STORAGE_KEY = 'sports_club_project';

// --------------------------------------------------------------------
// 1. ESTAT: Press Kit i sessió actual
// --------------------------------------------------------------------

function defaultClubData() {
    return {
        name: "",
        motto: "",
        stadium: "",
        color: "#ff3300",
        colorSecondary: "#000000",
        icon: "",
        barri: "",
        history: {},
        kits: { local: "", away: "", alt: "" },
        music: { style: "", lyrics: "", link: "" },
        beat_pattern: null,        // S1
        bandlab_beat: "",          // S6
        bandlab_final: "",         // S8
        completed_sessions: [],    // ["S1", "S3", ...]
        contrafactum_choice: null, // S5
        madlibs_choice: null       // S5
    };
}

function loadClubData() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaultClubData();
        const parsed = JSON.parse(raw);
        // Merge amb defaults per si venim de stadium.js amb un esquema més petit
        return Object.assign(defaultClubData(), parsed);
    } catch (e) {
        return defaultClubData();
    }
}

function saveClubData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let STATE = {
    currentLevelIndex: 0,
    currentLevel: null,
    clubData: loadClubData()
};

// --------------------------------------------------------------------
// 2. DOM refs
// --------------------------------------------------------------------
const dom = {
    map:          null,
    modalBrief:   null,
    modalGame:    null,
    briefText:    null,
    briefId:      null,
    quizContainer:null,
    overlay:      null,
    overlayTitle: null,
    overlayMsg:   null,
    overlayBtn:   null
};

window.onload = function () {
    dom.map           = document.querySelector('.map-container');
    dom.modalBrief    = document.getElementById('modal-briefing');
    dom.modalGame     = document.getElementById('modal-game');
    dom.briefText     = document.getElementById('brief-text');
    dom.briefId       = document.getElementById('brief-id');
    dom.quizContainer = document.getElementById('quiz-container');
    dom.overlay       = document.getElementById('modal-overlay');
    dom.overlayTitle  = document.getElementById('overlay-title');
    dom.overlayMsg    = document.getElementById('overlay-msg');
    dom.overlayBtn    = document.getElementById('overlay-btn');

    initMap();
    renderPuzzleBoard();
    renderHubGamesScreen();
};

// --------------------------------------------------------------------
// 3. OVERLAY (substitut d'alert)
// --------------------------------------------------------------------
function showOverlay(title, msg, callback) {
    dom.overlayTitle.innerText = title;
    dom.overlayMsg.innerText = msg;
    dom.overlay.style.display = 'flex';
    dom.overlayBtn.onclick = () => {
        dom.overlay.style.display = 'none';
        if (callback) callback();
    };
}
window.showOverlay = showOverlay;

// --------------------------------------------------------------------
// 4. MAPA DE SESSIONS
// --------------------------------------------------------------------
function initMap() {
    if (!dom.map) return;
    dom.map.innerHTML = '';

    MISSION_DATA.forEach((level, index) => {
        const isCompleted = STATE.clubData.completed_sessions.includes(level.id);
        const hubGame = HUB_GAMES.find(g => g.key === level.hubGameKey);

        const row = document.createElement('div');
        row.className = `mission-row unlocked ${isCompleted ? 'completed' : ''}`;

        const icon = isCompleted ? '✅' : index;
        const clickHandler = index === MISSION_DATA.length - 1
            ? "window.location.href='stadium.html'"
            : `openBriefing(${index})`;

        const hubBadge = hubGame
            ? `<div class="mission-hub-badge" onclick="event.stopPropagation(); openLink('${hubGame.key}')">
                   <span>${hubGame.icon}</span> JOC EXTRA · ${hubGame.name}
               </div>`
            : '';

        row.innerHTML = `
            <div class="map-node ${isCompleted ? 'completed' : 'unlocked'}" onclick="${clickHandler}">
                <i>${icon}</i>
            </div>
            <div class="mission-info">
                <div class="mission-title">SESSIÓ ${index} · ${level.title}</div>
                <div class="mission-desc">${level.desc}</div>
                <div class="mission-meta">⏱ ${level.duration}${level.pressKitPiece ? ' · 🧩 Genera peça' : ' · 📖 Teoria'}</div>
                ${hubBadge}
            </div>
        `;
        dom.map.appendChild(row);
    });
}
window.initMap = initMap;

// --------------------------------------------------------------------
// 5. TAULER DEL PRESS KIT (6 peces al sidebar)
// --------------------------------------------------------------------
function pieceStatus(piece) {
    const d = STATE.clubData;
    switch (piece.id) {
        case "beat_pattern":  return !!d.beat_pattern;
        case "shield":        return !!d.icon && !!d.color;
        case "lore":          return !!d.name && !!d.motto && !!(d.history && d.history.origin);
        case "lyrics":        return !!(d.music && d.music.lyrics && d.music.lyrics.length > 10);
        case "bandlab_beat":  return !!d.bandlab_beat;
        case "bandlab_final": return !!d.bandlab_final;
        default: return false;
    }
}

function renderPuzzleBoard() {
    const container = document.getElementById('tab-lore');
    if (!container) return;

    const completed = PRESS_KIT_PIECES.filter(pieceStatus).length;
    const total = PRESS_KIT_PIECES.length;

    let html = `
        <div class="puzzle-header">
            <div class="puzzle-title">🧩 PRESS KIT</div>
            <div class="puzzle-progress">${completed}/${total} peces</div>
            <div class="puzzle-bar"><div class="puzzle-bar-fill" style="width:${(completed/total)*100}%"></div></div>
        </div>
        <div class="puzzle-grid">
    `;

    PRESS_KIT_PIECES.forEach(piece => {
        const done = pieceStatus(piece);
        html += `
            <div class="puzzle-piece ${done ? 'done' : 'pending'}" title="${piece.desc}">
                <div class="pp-icon">${done ? '✅' : piece.icon}</div>
                <div class="pp-name">${piece.name}</div>
                <div class="pp-session">S${piece.session}</div>
            </div>
        `;
    });

    html += `</div>
        <button class="press-kit-express" onclick="pressKitExpress()">
            🆘 PRESS KIT EXPRESS<br><small>Omple valors per defecte</small>
        </button>
        <button class="press-kit-open" onclick="window.location.href='stadium.html'">
            🏆 OBRIR PRESS KIT COMPLET
        </button>
    `;

    container.innerHTML = html;
}
window.renderPuzzleBoard = renderPuzzleBoard;

function pressKitExpress() {
    if (!confirm("Això omplirà el teu Press Kit amb dades per defecte (FC Exemple). Podràs editar-les després. Segur?")) return;
    const d = STATE.clubData;
    if (!d.name) d.name = "FC EXEMPLE";
    if (!d.motto) d.motto = "Junts fins al final";
    if (!d.stadium) d.stadium = "Estadi Municipal";
    if (!d.icon) d.icon = "🦁";
    if (!d.barri) d.barri = "El Centre";
    if (!d.history.origin) d.history.origin = "Un grup d'amics va fundar el club per donar veu al barri.";
    if (!d.history.rival) d.history.rival = "El club del barri veí, des de fa 50 anys.";
    if (!d.music.lyrics) {
        d.music.lyrics = "Des del Centre fins al final,\nportem el lleó al pit.\nLo-lo-lo-lo, FC Exemple,\ncridarem fins que es faci nit.";
    }
    saveClubData(d);
    renderPuzzleBoard();
    showOverlay("PRESS KIT EXPRESS", "Valors per defecte carregats. Obre el Press Kit complet per personalitzar.");
}
window.pressKitExpress = pressKitExpress;

// --------------------------------------------------------------------
// 6. BRIEFING + QUIZ + CHECKPOINT
// --------------------------------------------------------------------
function openBriefing(index) {
    STATE.currentLevelIndex = index;
    STATE.currentLevel = MISSION_DATA[index];

    dom.briefId.innerText = index;
    dom.briefText.innerHTML = STATE.currentLevel.briefing;

    const objList = document.getElementById('brief-objectives');
    if (objList) {
        objList.innerHTML = STATE.currentLevel.objectives
            .map(o => `<li>${o}</li>`).join('');
    }

    const actionBtn = document.getElementById('brief-action-trigger');
    if (actionBtn) {
        actionBtn.onclick = () => {
            const tool = dom.briefText.querySelector('.theory-tool');
            if (tool) tool.scrollIntoView({ behavior: 'smooth' });
        };
    }

    dom.quizContainer.innerHTML = `
        <div class="quiz-gate">
            <p class="quiz-gate-msg">Llegeix la intel·ligència, completa l'activitat i després fes el test.</p>
            <button class="btn-glitch" id="btn-start-test">🚀 INICIAR TEST</button>
        </div>
    `;
    document.getElementById('btn-start-test').onclick = renderQuiz;

    dom.modalBrief.style.display = 'flex';

    // Activa eines específiques de la sessió
    setTimeout(() => wireSessionTools(index), 50);
}
window.openBriefing = openBriefing;

function wireSessionTools(index) {
    const level = MISSION_DATA[index];
    const d = STATE.clubData;

    // S1 — Sequencer: cablejat botons + convertir action-card en PLAY/STOP
    if (level.id === "S1") {
        document.querySelectorAll('#ostinato-sequencer .step').forEach(step => {
            step.addEventListener('click', () => step.classList.toggle('active'));
        });
        const actionBtn = document.getElementById('brief-action-trigger');
        if (actionBtn) {
            actionBtn.querySelector('.action-icon').textContent = '▶';
            actionBtn.querySelector('.action-label').textContent = 'PLAY / STOP';
            actionBtn.onclick = () => {
                window.toggleSequencer();
                actionBtn.querySelector('.action-icon').textContent = isPlaying ? '⏹' : '▶';
            };
        }
    }

    // S3 — carrega estat actual als pickers
    if (level.id === "S3") {
        if (d.color)          document.getElementById('s3-col-a').value = d.color;
        if (d.colorSecondary) document.getElementById('s3-col-b').value = d.colorSecondary;
    }

    // S4 — carrega text inputs
    if (level.id === "S4") {
        if (d.name)              document.getElementById('s4-name').value  = d.name;
        if (d.motto)             document.getElementById('s4-motto').value = d.motto;
        if (d.history.origin)    document.getElementById('s4-origin').value = d.history.origin;
        if (d.history.rival)     document.getElementById('s4-rival').value = d.history.rival;
        if (d.barri)             document.getElementById('s4-barri').value = d.barri;
    }

    // S5 — renderitza l'eina completa de Mad Libs
    if (level.id === "S5") {
        renderMadlibsTool();
    }

    // S6 — carrega enllaç
    if (level.id === "S6") {
        const el = document.getElementById('s6-link');
        if (el && d.bandlab_beat) el.value = d.bandlab_beat;
    }

    // S8 — carrega enllaç
    if (level.id === "S8") {
        const el = document.getElementById('s8-link');
        if (el && d.bandlab_final) el.value = d.bandlab_final;
    }

    // S9 — pinta la checklist pre-matchday
    if (level.id === "S9") {
        renderPreMatchdayCheck();
    }
}

function renderQuiz() {
    dom.quizContainer.innerHTML = '';
    const quiz = STATE.currentLevel.quiz || [];

    if (quiz.length === 0) {
        // S10 — no hi ha quiz, va directe a stadium
        showCheckpoint();
        return;
    }

    STATE.quizState = { answered: new Set(), total: quiz.length };

    quiz.forEach((q, qIndex) => {
        const qDiv = document.createElement('div');
        qDiv.innerHTML = `<p class="q-text">${qIndex + 1}. ${q.q}</p>`;
        const optsDiv = document.createElement('div');
        optsDiv.className = 'q-options';
        q.options.forEach((opt, oIndex) => {
            const btn = document.createElement('button');
            btn.innerText = opt;
            btn.onclick = () => checkAnswer(qIndex, oIndex, btn);
            optsDiv.appendChild(btn);
        });
        qDiv.appendChild(optsDiv);
        dom.quizContainer.appendChild(qDiv);
    });
}

function checkAnswer(qIndex, oIndex, btn) {
    const correct = STATE.currentLevel.quiz[qIndex].correct;
    const parent = btn.parentElement;

    if (oIndex === correct) {
        btn.classList.add('correct');
        // Deshabilita totes les opcions d'aquesta pregunta
        parent.querySelectorAll('button').forEach(b => b.disabled = true);
        STATE.quizState.answered.add(qIndex);

        if (STATE.quizState.answered.size === STATE.quizState.total) {
            showCheckpoint();
        }
    } else {
        btn.classList.add('wrong');
        setTimeout(() => btn.classList.remove('wrong'), 800);
    }
}

function showCheckpoint() {
    if (document.getElementById('checkpoint-btn')) return;

    const level = STATE.currentLevel;
    const wrap = document.createElement('div');
    wrap.className = 'checkpoint-box';

    if (level.pressKitPiece) {
        const piece = PRESS_KIT_PIECES.find(p => p.id === level.pressKitPiece);
        wrap.innerHTML = `
            <p class="cp-msg">✅ Test superat. Ara desa la peça al Press Kit:</p>
            <button id="checkpoint-btn" class="btn-glitch cp-deliver">
                🧩 LLIURAR PEÇA · ${piece.icon} ${piece.name.toUpperCase()}
            </button>
        `;
        wrap.querySelector('button').onclick = deliverPiece;
    } else {
        wrap.innerHTML = `
            <p class="cp-msg">✅ Sessió teòrica superada.</p>
            <button id="checkpoint-btn" class="btn-glitch cp-deliver" onclick="completeSessionNoAsset()">
                ✔ VALIDAR SESSIÓ
            </button>
        `;
    }

    dom.quizContainer.appendChild(wrap);
}

function deliverPiece() {
    const level = STATE.currentLevel;
    const d = STATE.clubData;
    let ok = false;
    let whyFail = "";

    // Valida que l'activitat s'ha completat realment segons la peça
    switch (level.pressKitPiece) {
        case "beat_pattern":
            // Captura el patró actual del sequencer
            d.beat_pattern = capturePattern();
            ok = !!d.beat_pattern;
            if (!ok) whyFail = "Crea i activa algun pas al sequenciador abans de lliurar.";
            break;
        case "shield":
            ok = !!d.icon && !!d.color;
            if (!ok) whyFail = "Tria un símbol i els dos colors abans de lliurar.";
            break;
        case "lore":
            ok = !!d.name && !!d.motto && !!d.history.origin;
            if (!ok) whyFail = "Omple com a mínim nom, lema i origen del club.";
            break;
        case "lyrics":
            ok = !!(d.music.lyrics && d.music.lyrics.length > 10);
            if (!ok) whyFail = "La lletra ha de tenir almenys una estrofa.";
            break;
        case "bandlab_beat":
            ok = !!d.bandlab_beat && d.bandlab_beat.includes("bandlab.com");
            if (!ok) whyFail = "Enganxa un enllaç vàlid de bandlab.com.";
            break;
        case "bandlab_final":
            ok = !!d.bandlab_final && d.bandlab_final.includes("bandlab.com");
            if (!ok) whyFail = "Enganxa un enllaç vàlid de bandlab.com del himne final.";
            break;
    }

    if (!ok) {
        showOverlay("FALTA UNA MICA", whyFail);
        return;
    }

    if (!d.completed_sessions.includes(level.id)) {
        d.completed_sessions.push(level.id);
    }
    saveClubData(d);
    renderPuzzleBoard();
    initMap();

    showOverlay(
        "PEÇA DESADA ✓",
        `Has lliurat: ${PRESS_KIT_PIECES.find(p => p.id === level.pressKitPiece).name}`,
        () => closeModal('modal-briefing')
    );
}
window.deliverPiece = deliverPiece;

function completeSessionNoAsset() {
    const level = STATE.currentLevel;
    const d = STATE.clubData;
    if (!d.completed_sessions.includes(level.id)) {
        d.completed_sessions.push(level.id);
    }
    saveClubData(d);
    renderPuzzleBoard();
    initMap();
    showOverlay("SESSIÓ VALIDADA", "Coneixement registrat. Al següent.", () => closeModal('modal-briefing'));
}
window.completeSessionNoAsset = completeSessionNoAsset;

// --------------------------------------------------------------------
// 7. INLINE SAVE HANDLERS (S3 · S4 · S6 · S8)
// --------------------------------------------------------------------
window.saveInlineIcon = function(emoji) {
    STATE.clubData.icon = emoji;
    saveClubData(STATE.clubData);
    document.querySelectorAll('#s3-icon-picker button').forEach(b => {
        b.classList.toggle('selected', b.textContent === emoji);
    });
};

window.saveInlineColor = function(slot, val) {
    if (slot === 'a') STATE.clubData.color = val;
    if (slot === 'b') STATE.clubData.colorSecondary = val;
    saveClubData(STATE.clubData);
};

window.saveInlineLore = function(field, val) {
    const d = STATE.clubData;
    if (field === 'name')   d.name  = val;
    if (field === 'motto')  d.motto = val;
    if (field === 'origin') d.history.origin = val;
    if (field === 'rival')  d.history.rival  = val;
    if (field === 'barri')  d.barri = val;
    saveClubData(d);
};

window.saveInlineLyrics = function(text) {
    STATE.clubData.music.lyrics = text;
    saveClubData(STATE.clubData);
    checkLyricsRestrictions();
};

window.saveInlineLink = function(piece, url) {
    if (piece === 'bandlab_beat')  STATE.clubData.bandlab_beat  = url;
    if (piece === 'bandlab_final') STATE.clubData.bandlab_final = url;
    saveClubData(STATE.clubData);
};

// --------------------------------------------------------------------
// 8. S5 · EINA MAD LIBS (contrafactum + templates + rimes + restriccions)
// --------------------------------------------------------------------
function renderMadlibsTool() {
    // 8.1 Contrafactum selector
    const cfCont = document.getElementById('contrafactum-list');
    if (cfCont) {
        cfCont.innerHTML = CONTRAFACTUM_MELODIES.map(m => `
            <div class="cf-card ${STATE.clubData.contrafactum_choice === m.id ? 'selected' : ''}"
                 onclick="selectContrafactum('${m.id}')">
                <div class="cf-name">${m.name}</div>
                <div class="cf-artist">${m.artist} · ${m.bpm} BPM</div>
                <div class="cf-pattern"><code>${m.pattern}</code></div>
                <div class="cf-note">${m.note}</div>
            </div>
        `).join('');
    }

    // 8.2 Mad Libs templates
    const tplCont = document.getElementById('madlibs-templates');
    if (tplCont) {
        tplCont.innerHTML = MADLIBS_TEMPLATES.map(t => `
            <div class="ml-card ${STATE.clubData.madlibs_choice === t.id ? 'selected' : ''}"
                 onclick="applyMadlibsTemplate('${t.id}')">
                <div class="ml-name">${t.name}</div>
                <pre class="ml-preview">${t.structure.join('\n')}</pre>
            </div>
        `).join('');
    }

    // 8.3 Banc de rimes
    const rbCont = document.getElementById('rhyme-bank');
    if (rbCont) {
        let html = '<div class="rb-groups">';
        Object.entries(RHYME_BANK).forEach(([ending, words]) => {
            html += `<div class="rb-group"><span class="rb-ending">${ending}</span> ${words.join(' · ')}</div>`;
        });
        html += '</div>';
        html += `<div class="rb-domain"><strong>Vocabulari de domini:</strong> ${DOMAIN_WORDS.join(' · ')}</div>`;
        html += `<div class="rb-phrases"><strong>Frases fetes:</strong><ul>${READY_PHRASES.map(p => `<li>${p}</li>`).join('')}</ul></div>`;
        rbCont.innerHTML = html;
    }

    // 8.4 Textarea i checklist
    const ta = document.getElementById('lyrics-final');
    if (ta && STATE.clubData.music.lyrics) {
        ta.value = STATE.clubData.music.lyrics;
    }
    checkLyricsRestrictions();
}

window.selectContrafactum = function(id) {
    STATE.clubData.contrafactum_choice = id;
    saveClubData(STATE.clubData);
    document.querySelectorAll('.cf-card').forEach((c, i) => {
        c.classList.toggle('selected', CONTRAFACTUM_MELODIES[i].id === id);
    });
};

window.applyMadlibsTemplate = function(tplId) {
    const tpl = MADLIBS_TEMPLATES.find(t => t.id === tplId);
    if (!tpl) return;

    STATE.clubData.madlibs_choice = tplId;

    const d = STATE.clubData;
    const tokens = {
        NOM_CLUB: d.name || "[NOM CLUB]",
        BARRI:    d.barri || "[BARRI]",
        SIMBOL:   d.icon  || "[SÍMBOL]",
        LEMA:     d.motto || "[LEMA]",
        COLOR_A:  d.color,
        COLOR_B:  d.colorSecondary,
        VERB:     "cridarem",
        ADJECTIU: "valent",
        OBJECTIU: "la glòria"
    };

    const generated = tpl.structure.map(line => {
        return line.replace(/\[\[(\w+)\]\]/g, (_, key) => tokens[key] || `[${key}]`);
    }).join('\n');

    const ta = document.getElementById('lyrics-final');
    if (ta) {
        ta.value = generated;
        saveInlineLyrics(generated);
    }

    document.querySelectorAll('.ml-card').forEach((c, i) => {
        c.classList.toggle('selected', MADLIBS_TEMPLATES[i].id === tplId);
    });
};

function checkLyricsRestrictions() {
    const cont = document.getElementById('restrictions-check');
    if (!cont) return;

    const text = (STATE.clubData.music.lyrics || "").trim();
    const lines = text.split('\n').filter(l => l.trim());
    const name = (STATE.clubData.name || "").trim();

    // max8: cap línia amb més de 8 paraules
    const max8 = lines.length > 0 && lines.every(l => l.split(/\s+/).length <= 8);

    // rima: heurística simple — comprovem si les línies 1-2 o 1-3 rimen (últimes 2 lletres)
    const rima = lines.length >= 2 && (
        lastTwo(lines[0]) === lastTwo(lines[1]) ||
        (lines.length >= 4 && lastTwo(lines[0]) === lastTwo(lines[2]))
    );

    // nom ≥ 2 vegades (si hi ha nom definit)
    const nameCount = name
        ? (text.toLowerCase().match(new RegExp(name.toLowerCase(), 'g')) || []).length
        : 0;
    const name2 = name && nameCount >= 2;

    // lo-lo-lo
    const lolo = /lo[-\s]?lo[-\s]?lo/i.test(text);

    const results = [
        { id: 'max8',  label: RESTRICTIONS[0].text, ok: max8 },
        { id: 'rima',  label: RESTRICTIONS[1].text, ok: rima },
        { id: 'name2', label: `${RESTRICTIONS[2].text} ${name ? `(${nameCount}/2)` : '(defineix el nom a S4)'}`, ok: name2 },
        { id: 'lolo',  label: RESTRICTIONS[3].text, ok: lolo }
    ];

    cont.innerHTML = results.map(r => `
        <div class="rst-item ${r.ok ? 'ok' : 'ko'}">
            ${r.ok ? '✅' : '⬜'} ${r.label}
        </div>
    `).join('');
}

function lastTwo(line) {
    const clean = line.replace(/[^a-zA-Zàèéíòóúïü]/g, '').toLowerCase();
    return clean.slice(-2);
}

// --------------------------------------------------------------------
// 9. S9 · CHECKLIST PRE-MATCHDAY (estat del Press Kit sencer)
// --------------------------------------------------------------------
function renderPreMatchdayCheck() {
    const cont = document.getElementById('pre-matchday-check');
    if (!cont) return;
    cont.innerHTML = PRESS_KIT_PIECES.map(piece => {
        const done = pieceStatus(piece);
        return `
            <div class="pmc-row ${done ? 'ok' : 'ko'}">
                <span class="pmc-icon">${done ? '✅' : '⚠️'}</span>
                <span class="pmc-name">${piece.icon} ${piece.name}</span>
                <span class="pmc-session">→ S${piece.session}</span>
            </div>
        `;
    }).join('');
}

// --------------------------------------------------------------------
// 10. JOCS EXTRA · screen-extras
// --------------------------------------------------------------------
function renderHubGamesScreen() {
    const extrasScreen = document.getElementById('screen-extras');
    if (!extrasScreen) return;

    const anchored = HUB_GAMES.filter(g => g.session !== null);
    const free = HUB_GAMES.filter(g => g.session === null);

    extrasScreen.innerHTML = `
        <div class="extras-header">
            <h2 class="teko">★ HUB DE JOCS EXTRA</h2>
            <p>Reforç i sessions lliures. Els ancorats apareixen també dins de la seva sessió.</p>
        </div>

        <h3 class="hub-section-title">🔗 ANCORATS A SESSIÓ</h3>
        <div class="extras-grid">
            ${anchored.map(g => `
                <div class="game-card glass-card" onclick="openLink('${g.key}')">
                    <div class="card-icon">${g.icon}</div>
                    <h3>${g.name}</h3>
                    <p>${g.desc}</p>
                    <div class="game-anchor">↳ Reforç S${g.session}</div>
                </div>
            `).join('')}
        </div>

        <h3 class="hub-section-title">🆓 SESSIONS LLIURES</h3>
        <div class="extras-grid">
            ${free.map(g => `
                <div class="game-card glass-card" onclick="openLink('${g.key}')">
                    <div class="card-icon">${g.icon}</div>
                    <h3>${g.name}</h3>
                    <p>${g.desc}</p>
                </div>
            `).join('')}
        </div>
    `;
}

// --------------------------------------------------------------------
// 11. NAVIGATION · sidebar tabs + section switcher
// --------------------------------------------------------------------
window.switchTab = function(tabId, e) {
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const target = document.getElementById(`tab-${tabId}`);
    if (target) target.classList.add('active');
    if (e && e.currentTarget) e.currentTarget.classList.add('active');
};

window.showSection = function(sectionId, e) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    const target = document.getElementById(`screen-${sectionId}`);
    if (target) target.classList.add('active');
    if (e && e.currentTarget) e.currentTarget.classList.add('active');

    if (sectionId === 'project') window.location.href = 'stadium.html';
};

window.openLink = function(key) {
    const baseExtra = "games/extra/";
    const links = {
        revista1:    "extra/revista1.html",
        revista2:    "extra/revista2.html",
        comic:       "extra/comic.html",
        fake_o_no:   "fake_o_no/index.html",
        mercat:      "extra/instruments_mercato.html",
        penalty:     baseExtra + "Penalty_Kick/index.html",
        kings:       baseExtra + "kings/index.html",
        press:       baseExtra + "Press_Conference/index.html",
        capo:        baseExtra + "capo/index.html",
        var_decision:baseExtra + "VAR_Decision/index.html",
        var_musical: null // s'obre per modal
    };

    if (key === 'var_musical') {
        openVARGame();
        return;
    }

    if (links[key]) {
        window.open(links[key], '_blank');
    } else {
        showOverlay("AVÍS", "Aquest recurs encara no està disponible.");
    }
};

window.openVARGame = function() {
    if (typeof VARGame !== 'undefined') {
        window.varGame = new VARGame();
    } else {
        showOverlay("VAR Musical", "El mòdul VAR encara s'està carregant.");
    }
};

// --------------------------------------------------------------------
// 12. MODALS
// --------------------------------------------------------------------
window.closeModal = function(id) {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
};

window.openMentor = function() {
    const modal = document.getElementById('modal-mentor');
    if (!modal) return;

    const body = document.getElementById('chat-body');
    const optsC = document.getElementById('chat-options');
    body.innerHTML = '';
    optsC.innerHTML = '';

    goToMentorNode('start');
    modal.style.display = 'flex';
};

function goToMentorNode(nodeId) {
    if (nodeId === 'close') {
        closeModal('modal-mentor');
        return;
    }
    const node = MENTOR_DATA.nodes.find(n => n.id === nodeId);
    if (!node) return;

    const body = document.getElementById('chat-body');
    const msg = document.createElement('div');
    msg.className = 'chat-msg';
    msg.innerHTML = `<strong>${MENTOR_DATA.expertName}:</strong> ${node.text}`;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;

    const optsC = document.getElementById('chat-options');
    optsC.innerHTML = '';
    node.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'btn-chat';
        btn.innerText = opt.text;
        btn.onclick = () => goToMentorNode(opt.next);
        optsC.appendChild(btn);
    });
}

window.exitToLibrary = function() {
    window.location.href = '../index.html';
};

// --------------------------------------------------------------------
// 13. SEQUENCER (Web Audio API)
// --------------------------------------------------------------------
let audioCtx = null;
let seqTimer = null;
let currentStep = 0;
let isPlaying = false;
let soundMode = 'stadium';

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playSound(type) {
    initAudio();
    const now = audioCtx.currentTime;
    const master = audioCtx.createGain();
    master.gain.value = 0.85;
    master.connect(audioCtx.destination);

    if (type === 'kick') {
        const osc = audioCtx.createOscillator();
        const env = audioCtx.createGain();
        const dist = audioCtx.createWaveShaper();
        const curve = new Float32Array(256);
        for (let i = 0; i < 256; i++) {
            const x = (i * 2) / 256 - 1;
            curve[i] = (Math.PI + 200) * x / (Math.PI + 200 * Math.abs(x));
        }
        dist.curve = curve;
        osc.type = 'sine';
        const baseFreq = soundMode === 'stadium' ? 55 : 120;
        osc.frequency.setValueAtTime(baseFreq * 4, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq, now + 0.05);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.5, now + 0.4);
        env.gain.setValueAtTime(0, now);
        env.gain.linearRampToValueAtTime(1, now + 0.003);
        env.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
        osc.connect(dist); dist.connect(env); env.connect(master);
        osc.start(now); osc.stop(now + 0.5);
    } else {
        [0, 0.012].forEach(offset => {
            const bufLen = audioCtx.sampleRate * (soundMode === 'stadium' ? 0.18 : 0.08);
            const buf = audioCtx.createBuffer(1, bufLen, audioCtx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1;
            const src = audioCtx.createBufferSource();
            src.buffer = buf;
            const bp = audioCtx.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.value = soundMode === 'stadium' ? 1200 : 2200;
            bp.Q.value = 0.8;
            const env = audioCtx.createGain();
            env.gain.setValueAtTime(0, now + offset);
            env.gain.linearRampToValueAtTime(0.6, now + offset + 0.003);
            env.gain.exponentialRampToValueAtTime(0.01, now + offset + (soundMode === 'stadium' ? 0.22 : 0.08));
            src.connect(bp); bp.connect(env); env.connect(master);
            src.start(now + offset); src.stop(now + offset + 0.3);
        });
    }
}

window.toggleSequencer = function() {
    if (isPlaying) {
        clearInterval(seqTimer);
        isPlaying = false;
        currentStep = 0;
        updateStepVisuals();
    } else {
        initAudio();
        isPlaying = true;
        seqTimer = setInterval(runStep, 500); // 500ms/pas = 120 BPM (negra = 500ms)
    }
};

function runStep() {
    const rows = document.querySelectorAll('.seq-row');
    rows.forEach(row => {
        const steps = row.querySelectorAll('.step');
        if (steps[currentStep] && steps[currentStep].classList.contains('active')) {
            playSound(row.dataset.sound);
        }
    });
    updateStepVisuals();
    currentStep = (currentStep + 1) % 8; // 2 compàs × 4 negres = 8 passos
}

function updateStepVisuals() {
    const steps = document.querySelectorAll('.step');
    steps.forEach(s => s.classList.remove('playing'));
    if (isPlaying) {
        document.querySelectorAll('.seq-row').forEach(row => {
            const step = row.querySelectorAll('.step')[currentStep];
            if (step) step.classList.add('playing');
        });
    }
}

function capturePattern() {
    const rows = document.querySelectorAll('.seq-row');
    if (!rows.length) return null;
    const pattern = {};
    let anyActive = false;
    rows.forEach(row => {
        const sound = row.dataset.sound;
        const steps = Array.from(row.querySelectorAll('.step')).map(s => s.classList.contains('active'));
        pattern[sound] = steps;
        if (steps.some(s => s)) anyActive = true;
    });
    return anyActive ? pattern : null;
}

