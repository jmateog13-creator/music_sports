/**
 * KINGS OF SOUND ENGINE - PREMIUM
 */

const QUESTIONS = [
    { q: "Què és un Ostinato?", a: ["Un instrument de vent", "Un ritme que es repeteix sense parar", "Un tipus de gol"], correct: 1 },
    { q: "L'himne de la Champions és originalment...", a: ["Una cançó de Rock", "Una peça Barroca de Händel", "Un tema de David Guetta"], correct: 1 },
    { q: "Per què cantem 'Lo-lo-lo' als estadis?", a: ["Perquè no sabem la lletra", "Per trencar la barrera de l'idioma", "Per fer temps"], correct: 1 },
    { q: "Qui dirigeix el ritme de la grada?", a: ["L'àrbitre", "El Capo", "El porter"], correct: 1 },
    { q: "Quin instrument és el 'cor' de l'estadi?", a: ["La trompeta", "El violí", "El Bombo"], correct: 2 },
    { q: "Com aconseguim so d'estadi gravant a casa?", a: ["Cridant molt fort un cop", "Gravant moltes capes de veu (Layers)", "Usant autotune"], correct: 1 },
    { q: "Quants colors solen definir la identitat d'un club?", a: ["Dos o tres colors principals", "Tots els de l'arc de sant martí", "Cap color"], correct: 0 },
    { q: "Què defineix millor un bon escut?", a: ["Que sigui molt complicat", "Que sigui simple i reconeixible", "Que tingui moltes lletres"], correct: 1 }
];

let currentQ = 0;
let viewers = 12400;
let hypeLevel = 50; // 0-100

const dom = {
    viewers: document.getElementById('view-count'),
    hype: document.getElementById('hype-bar'),
    question: document.getElementById('question'),
    opts: document.getElementById('options'),
    chat: document.getElementById('chat-feed'),
    alert: document.getElementById('alert-box'),
    startScreen: document.getElementById('start-screen'),
    bubble: document.getElementById('streamer-bubble')
};

// CHAT BOTS
const USERS = ["Ibai_King", "Kun_Agüero10", "Spursito", "DjMaRiiO", "Gerard.P3", "Moustach", "TheGrefg", "Rivers_gg"];
const POSITIVE = ["MAMAAA", "SIUUU", "GOLAZOOO", "FACTOUS", "MESSI > ALL", "POGCHAMP", "Ez Win", "Clase Táctica"];
const NEGATIVE = ["ROBO", "Lamentable", "????", "VAR", "Penal per al Madrid", "Buuuu", "F", "Dormite"];

// GAME LOOP
function startGame() {
    dom.startScreen.style.display = 'none';
    updateHypeBar(); // Init color
    streamerSays("Ei familia! Avui toca repàs teòric de l'Estadi. Preparats? 🔥");
    setTimeout(() => {
        loadQuestion();
    }, 2000);
    setInterval(randomChat, 3500); // Slower chat (3.5s)
}

function streamerSays(text) {
    dom.bubble.innerText = text;
    dom.bubble.classList.add('show');
    setTimeout(() => {
        dom.bubble.classList.remove('show');
    }, 4000);
}

function loadQuestion() {
    if (currentQ >= QUESTIONS.length) {
        winGame();
        return;
    }

    const q = QUESTIONS[currentQ];
    dom.question.innerText = q.q;
    dom.opts.innerHTML = '';

    streamerSays(`A veure xat... qui sap aquesta?`);

    q.a.forEach((ans, i) => {
        const card = document.createElement('div');
        card.className = 'option-card';
        card.innerText = ans;
        card.onclick = () => checkAnswer(i, q.correct);
        dom.opts.appendChild(card);
    });
}

function checkAnswer(idx, correct) {
    if (idx === correct) {
        // WIN
        const bonus = Math.floor(Math.random() * 800) + 200; // Bigger jumps
        showAlert(`GOLAZO! +${bonus} VIEWERS`, true);
        streamerSays("VAMOOOOOS! Sou màquines! 😎");
        viewers += bonus;
        hypeLevel = Math.min(100, hypeLevel + 15);
        spamChat(true);
        setTimeout(() => {
            currentQ++;
            loadQuestion();
        }, 2500);
    } else {
        // FAIL
        showAlert("FAIL! -500 VIEWERS", false);
        streamerSays("Però què feu?? Això ho sap tothom! 🤦‍♂️");
        viewers -= 500;
        hypeLevel = Math.max(0, hypeLevel - 20);
        spamChat(false);
        dom.viewers.style.color = "red";
        setTimeout(() => dom.viewers.style.color = "white", 500);
    }
    updateViewers();
    updateHypeBar();
}

function updateViewers() {
    dom.viewers.innerText = formatK(viewers);
}

function updateHypeBar() {
    dom.hype.style.width = `${hypeLevel}%`;

    // Reactive Colors
    if (hypeLevel > 70) {
        dom.hype.style.background = `linear-gradient(90deg, #ff00ff, #00ff41)`; // Super Hype (Green/Pink)
        dom.hype.style.boxShadow = `0 0 20px #00ff41`;
    } else if (hypeLevel < 30) {
        dom.hype.style.background = `linear-gradient(90deg, #550000, #ff0000)`; // Danger (Red)
        dom.hype.style.boxShadow = `0 0 10px #ff0000`;
    } else {
        dom.hype.style.background = `linear-gradient(90deg, var(--neon-purple), var(--neon-gold))`; // Normal
        dom.hype.style.boxShadow = `0 0 15px var(--neon-purple)`;
    }
}

function showAlert(text, good) {
    const el = dom.alert.querySelector('.alert-text');
    el.innerText = text;
    el.style.color = good ? 'var(--neon-gold)' : '#ff0055';
    el.style.textShadow = good ? '0 0 20px var(--neon-gold)' : '0 0 20px #ff0055';

    dom.alert.classList.remove('hidden');
    dom.alert.classList.remove('out');

    // Auto hide with exit animation
    setTimeout(() => {
        dom.alert.classList.add('out');
        setTimeout(() => {
            dom.alert.classList.add('hidden');
        }, 500); // Wait for animation
    }, 2000);
}

// CHAT LOGIC
function randomChat() {
    addChatMsg(USERS[Math.floor(Math.random() * USERS.length)], randomEmoji());
}

function spamChat(good) {
    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            const pool = good ? POSITIVE : NEGATIVE;
            addChatMsg(USERS[Math.floor(Math.random() * USERS.length)], pool[Math.floor(Math.random() * pool.length)]);
        }, i * 200);
    }
}

function addChatMsg(user, text) {
    const msg = document.createElement('div');
    msg.className = 'msg';
    const color = randomColor();
    msg.innerHTML = `<span class="user" style="color:${color}">${user}:</span> ${text}`;
    dom.chat.appendChild(msg);
    dom.chat.scrollTop = dom.chat.scrollHeight;

    if (dom.chat.children.length > 15) dom.chat.removeChild(dom.chat.children[0]);
}

function randomEmoji() {
    const e = ["⚽", "🔥", "👑", "🤡", "👀", "🏆", "🤍", "💙", "❤️"];
    return e[Math.floor(Math.random() * e.length)];
}

function randomColor() {
    const c = ["#ff0055", "#00ff41", "#00ffff", "#ffff00", "#9d00ff"];
    return c[Math.floor(Math.random() * c.length)];
}

function formatK(n) {
    if (n < 1000) return n;
    return (n / 1000).toFixed(1) + 'k';
}

function winGame() {
    dom.question.innerText = "STREAM FINALITZAT";
    dom.opts.innerHTML = `<div class="option-card" onclick="window.location.href='../../index.html'" style="border-color:var(--neon-gold); text-align:center; display:block;">CUP D'OR (TORNAR)</div>`;
    streamerSays("Sou llegendes. Tanquem stream! 👋");
    spamChat(true);
    dom.hype.style.width = '100%';
}
