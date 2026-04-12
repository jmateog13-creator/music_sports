/**
 * TYCOON ENGINE
 */

const EMAILS = [
    {
        sender: "Director de Màrqueting",
        subject: "Colors Corporatius",
        body: "President, hem de tancar la identitat visual. Quin esquema de colors transmet millor els nostres valors de 'Força i Perill'?",
        options: [
            { text: "Rosa Pal i Gris", effect: { money: -1, rep: -10 }, feedback: "Massa suau. Els rivals es riuen de nosaltres." },
            { text: "Vermell y Negre", effect: { money: +2, rep: +10 }, feedback: "Perfecte. Agressiu i clàssic." }, // Correct
            { text: "Transparent", effect: { money: 0, rep: -50 }, feedback: "Això és impossible, presi." }
        ]
    },
    {
        sender: "Cap de Grada",
        subject: "Ritme del Partit",
        body: "L'equip necessita córrer més a la segona part. Quin BPM (Beats Per Minute) toquem al bombo?",
        options: [
            { text: "60 BPM (Adagio)", effect: { money: 0, rep: -10 }, feedback: "L'equip s'ha adormit." },
            { text: "120-140 BPM (Allegro)", effect: { money: +5, rep: +20 }, feedback: "Funciona! Els jugadors volen!" }, // Correct
            { text: "300 BPM (Speedcore)", effect: { money: -2, rep: +5 }, feedback: "Massa ràpid. Arítmia cardíaca col·lectiva." }
        ]
    },
    {
        sender: "Community Manager",
        subject: "Lema Oficial",
        body: "Necessitem una frase curta pel Twitter. Quina triem?",
        options: [
            { text: "L'important és participar", effect: { money: -5, rep: -20 }, feedback: "Això és de perdedors." },
            { text: "Junts fins a la mort", effect: { money: +3, rep: +15 }, feedback: "Èpic. La gent s'ho tatua." }, // Correct
            { text: "Compreu samarretes sisplau", effect: { money: +1, rep: -10 }, feedback: "Desesperat, però honest." }
        ]
    }
];

let mailIdx = 0;
let money = 10;
let rep = 50;

const dom = {
    sender: document.getElementById('email-sender'),
    subject: document.getElementById('email-subject'),
    body: document.getElementById('email-text'),
    opts: document.getElementById('choices'),
    money: document.getElementById('money'),
    rep: document.getElementById('rep'),
    toast: document.getElementById('feedback-toast')
};

function loadMail() {
    if (mailIdx >= EMAILS.length) {
        winGame();
        return;
    }

    const mail = EMAILS[mailIdx];
    dom.sender.innerText = mail.sender;
    dom.subject.innerText = mail.subject;
    dom.body.innerHTML = `<p>Benvolgut President,</p><p>${mail.body}</p><p>Atentament,<br>${mail.sender}</p>`;

    dom.opts.innerHTML = '';
    mail.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt.text;
        btn.onclick = () => makeDecision(opt);
        dom.opts.appendChild(btn);
    });
}

function makeDecision(opt) {
    money += opt.effect.money;
    rep += opt.effect.rep;
    updateStats();

    showToast(opt.feedback, opt.effect.rep > 0);

    setTimeout(() => {
        mailIdx++;
        loadMail();
    }, 2000);
}

function updateStats() {
    dom.money.innerText = money.toFixed(1) + 'M';
    dom.rep.innerText = Math.max(0, Math.min(100, rep));
}

function showToast(msg, good) {
    dom.toast.innerText = msg;
    dom.toast.style.background = good ? 'var(--dark-blue)' : '#800000';
    dom.toast.className = 'toast show';
    setTimeout(() => dom.toast.className = 'toast', 1900);
}

function winGame() {
    dom.body.innerHTML = "<h2>GESTIÓ COMPLETADA</h2><p>El club està llest per la temporada.</p>";
    dom.opts.innerHTML = `<button onclick="window.location.href='../../index.html'" style="background:var(--gold); border:none; color:black; font-weight:bold;">TORNAR AL MENÚ</button>`;
}

loadMail();
