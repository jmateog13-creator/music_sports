/**
 * MERCATO ENGINE
 */

const LEVELS = [
    {
        def: "Necessito un defensa que marqu el temps i la velocitat del partit.",
        correct: "Marc Ritme",
        others: ["Sam Ple", "Mel O'Dia"],
        explanation: "EXPLICACIÓ: El RITME és el motor que marca la velocitat de la música (i del partit)."
    },
    {
        def: "Vull un jugador pesat que repeteixi sempre el mateix patró sense cansar-se.",
        correct: "Austin Nato",
        others: ["Iker Silenci", "Xavi Compàs"],
        explanation: "EXPLICACIÓ: L'OSTINATO és un patró rítmic o melòdic que es repeteix tossudament."
    },
    {
        def: "Busco un porter que deixi l'estadi mut. Que aturi el so.",
        correct: "Iker Silenci",
        others: ["Dessi Bell", "Marc Ritme"],
        explanation: "EXPLICACIÓ: El SILENCI és tan important com el so. Crea tensió i descans."
    },
    {
        def: "Algú que organitzi l'estructura en caixes de 4 temps.",
        correct: "Xavi Compàs",
        others: ["Armonía Gòmez", "Austin Nato"],
        explanation: "EXPLICACIÓ: El COMPÀS serveix per organitzar la música en parts iguals (p.ex: 4/4)."
    },
    {
        def: "Necessito una estrella que tothom recordi i pugui cantar.",
        correct: "Mel O'Dia",
        others: ["Sam Ple", "Iker Silenci"],
        explanation: "EXPLICACIÓ: La MELODIA és la part 'cantable' i memorable de la cançó."
    }
];

let levelIdx = 0;

const dom = {
    def: document.getElementById('definition-text'),
    zone: document.getElementById('contract-zone'),
    container: document.getElementById('cards-container'),
    overlay: document.getElementById('feedback-overlay'),
    fbTitle: document.getElementById('fb-title'),
    fbDesc: document.getElementById('fb-desc'),
    score: document.getElementById('score')
};

// INIT
function loadLevel() {
    if (levelIdx >= LEVELS.length) {
        winGame();
        return;
    }

    const lvl = LEVELS[levelIdx];
    dom.def.innerText = `"${lvl.def}"`;
    dom.score.innerText = levelIdx;

    // Cards
    dom.container.innerHTML = '';
    const pool = [lvl.correct, ...lvl.others].sort(() => Math.random() - 0.5);

    pool.forEach(name => {
        const card = document.createElement('div');
        card.className = 'player-card';
        card.draggable = true;
        card.innerHTML = `
            <div class="card-photo">👕</div>
            <div class="card-name">${name}</div>
            <div class="card-stat">PAC: 90</div>
        `;

        // Drag Events
        card.ondragstart = (e) => {
            e.dataTransfer.setData('text/plain', name);
            card.style.opacity = '0.5';
        };
        card.ondragend = () => card.style.opacity = '1';

        dom.container.appendChild(card);
    });
}

// DROPPING
dom.zone.ondragover = (e) => {
    e.preventDefault();
    dom.zone.classList.add('hover');
};

dom.zone.ondragleave = () => dom.zone.classList.remove('hover');

dom.zone.ondrop = (e) => {
    e.preventDefault();
    dom.zone.classList.remove('hover');
    const name = e.dataTransfer.getData('text/plain');
    checkAnswer(name);
};

function checkAnswer(name) {
    const lvl = LEVELS[levelIdx];
    if (name === lvl.correct) {
        dom.fbTitle.innerText = "FITXATGE TANCAT!";
        dom.fbTitle.style.color = "#27ae60";
        dom.fbDesc.innerText = lvl.explanation;
        dom.overlay.classList.remove('hidden');
    } else {
        alert("FITXATGE FALLIT! El Míster no vol aquest jugador.");
    }
}

window.nextLevel = () => {
    dom.overlay.classList.add('hidden');
    levelIdx++;
    loadLevel();
};

function winGame() {
    dom.def.innerText = "NOU EQUIP TANCAT";
    dom.container.innerHTML = `<button onclick="window.location.href='../../index.html'" style="padding:20px; font-size:1.5rem; cursor:pointer;">TORNAR AL MENÚ</button>`;
}

loadLevel();
