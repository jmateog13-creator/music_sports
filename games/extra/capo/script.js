/**
 * THE CAPO ENGINE
 * Levels: 5 Decisions to Win.
 */

const SCENARIOS = [
    {
        id: 1,
        time: "80:00",
        text: "MINUT 80. L'equip està fos! Dóna-li ritme o perdem això! ARA!",
        options: [
            { text: "BALADA LENTA", correct: false, feedback: "T'has adormit? Ens estan matant!" },
            { text: "OSTINATO (140 BPM)", correct: true, feedback: "Així m'agrada! L'equip corre més!" },
            { text: "CRIDAR A L'ÀRBITRE", correct: false, feedback: "Deixa l'àrbitre i anima l'equip!" }
        ]
    },
    {
        id: 2,
        time: "83:15",
        text: "CÓRNER A FAVOR! Vull que el porter es cagui a sobre! BOMBO A MORT!",
        options: [
            { text: "CRITS FINS (AGUTS)", correct: false, feedback: "Què és això? Una escola bressol?" },
            { text: "BOMBO PROFUND (GREUS)", correct: true, feedback: "Sí senyor! Mira com tremol!" },
            { text: "SILENCI TÀCTIC", correct: false, feedback: "No callis ara! Pressiona!" }
        ]
    },
    {
        id: 3,
        time: "86:40",
        text: "ENS XIULEN PENAL! No pot marcar! Fes-li la vida impossible! SOROLL!",
        options: [
            { text: "XIULADA MASSIUS", correct: true, feedback: "Bona! Li has rebentat el timpà!" },
            { text: "APLAUDIMENT RÍTMIC", correct: false, feedback: "L'estàs animant, tros d'ase!" },
            { text: "CANTAR L'HIMNE", correct: false, feedback: "Guarda l'himne pel final! Ara soroll!" }
        ]
    },
    {
        id: 4,
        time: "89:20",
        text: "CONTRATAC! Corren com bales! Empeny-los amb velocitat! VINGA!",
        options: [
            { text: "ACCELERANDO", correct: true, feedback: "Vola, equip, vola! Això és velocitat!" },
            { text: "RITARDANDO", correct: false, feedback: "Els estàs frenant! Més ràpid!" },
            { text: "PAUSA", correct: false, feedback: "No paris ara!!" }
        ]
    },
    {
        id: 5,
        time: "90+5",
        text: "DESCOMPTE. O guanyem o morim! Tothom a una veu! UNÍSON JA!",
        options: [
            { text: "POLIFONIA COMPLEXA", correct: false, feedback: "No s'entén res! Un desastre!" },
            { text: "UNÍSON (LO-LO-LO)", correct: true, feedback: "GOOOOOOOL! L'ESTADI HA MARCAT!" },
            { text: "SOLO DE TAMBOR", correct: false, feedback: "No n'hi ha prou amb tu sol!" }
        ]
    }
];

let currentScenario = 0;
let atmosphere = 20;

const dom = {
    fill: document.getElementById('meter-fill'),
    crowd: document.getElementById('crowd'),
    flare: document.getElementById('flare'),
    text: document.getElementById('situation-text'),
    opts: document.getElementById('options-grid'),
    feedback: document.getElementById('feedback-msg'),
    minute: document.getElementById('minute'),
    stadium: document.querySelector('.stadium-view'),
    startScreen: document.getElementById('start-screen')
};

function startGame() {
    dom.startScreen.classList.add('hidden');
    initCrowd();
    loadScenario();
}

// INIT CROWD
function initCrowd() {
    let html = '';
    for (let i = 0; i < 50; i++) {
        html += `<span style="animation-delay:${Math.random()}s">👤</span>`;
    }
    dom.crowd.innerHTML = html;
}

// Fisher-Yates shuffle
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function loadScenario() {
    if (currentScenario >= SCENARIOS.length) {
        winGame();
        return;
    }

    const data = SCENARIOS[currentScenario];
    dom.text.innerText = data.text; // Text directly, no counter prefix
    dom.minute.innerText = data.time; // Precise time
    dom.opts.innerHTML = '';

    // Shuffle options to prevent pattern learning
    const shuffledOptions = shuffle([...data.options]);

    shuffledOptions.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt.text;
        btn.onclick = () => handleChoice(opt);
        dom.opts.appendChild(btn);
    });
}

function handleChoice(opt) {
    // Show feedback
    dom.feedback.innerText = opt.feedback;
    dom.feedback.className = 'feedback-msg show';

    if (opt.correct) {
        // Success FX
        dom.feedback.style.color = '#00ff41'; // Green
        atmosphere += 30;
        dom.stadium.classList.add('hyped');
        dom.stadium.classList.add('hyped-shake'); // Add shake
        setTimeout(() => {
            currentScenario++;
            dom.feedback.className = 'feedback-msg'; // Hide
            dom.stadium.classList.remove('hyped');
            dom.stadium.classList.remove('hyped-shake'); // Remove shake
            updateMeter();
            loadScenario();
        }, 2000);
    } else {
        // Fail FX
        dom.feedback.style.color = 'red';
        atmosphere = Math.max(0, atmosphere - 10);
        dom.stadium.classList.remove('hyped');
        updateMeter();
        setTimeout(() => {
            dom.feedback.className = 'feedback-msg';
        }, 1500);
    }
}

function updateMeter() {
    dom.fill.style.width = `${atmosphere}%`;
}

function winGame() {
    dom.text.innerText = "VICTÒRIA! L'ESTADI HA GUANYAT EL PARTIT.";
    dom.opts.innerHTML = `<button onclick="window.location.href='../../index.html'" style="background:#00ff41; color:black; grid-column:1/-1;">TORNAR AL MENÚ (XP +250)</button>`;

    // Final timer fix
    dom.minute.innerText = "FINAL";

    // Fireworks/Flare loop
    dom.stadium.classList.add('hyped');
    dom.flare.style.opacity = 1;
    dom.feedback.innerText = "GOLAAAAAAAS!";
    dom.feedback.className = 'feedback-msg show';
}
