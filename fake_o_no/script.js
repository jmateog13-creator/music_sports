/**
 * FAKE O NO - GAME ENGINE
 * Videos loaded from local folder
 */

// DATASET - Mapped from file scan
const VIDEOS = [
    { src: "bombofals.mp4", isTrue: false },
    { src: "bomboveritat.mp4", isTrue: true },
    { src: "bufandafals.mp4", isTrue: false },
    { src: "bufandaveritat.mp4", isTrue: true },
    { src: "championsfals.mp4", isTrue: false },
    { src: "championsveritat.mp4", isTrue: true },
    { src: "escutfals.mp4", isTrue: false },
    { src: "escutveritat.mp4", isTrue: true },
    { src: "megafonfals.mp4", isTrue: false },
    { src: "megafonveritat.mp4", isTrue: true }
];

// Shuffle Array
function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// Game State
let playlist = shuffle([...VIDEOS]);
let currentIndex = 0;
let score = 0;
let isPlaying = false;

// DOM
const vid = document.getElementById('main-video');
const overlay = document.getElementById('play-overlay');
const fb = document.getElementById('feedback');
const fbTitle = document.getElementById('fb-title');
const scoreEl = document.getElementById('score');
const container = document.querySelector('.tiktok-container');

// INIT
function init() {
    const slider = document.getElementById('volume-slider');
    if (slider) {
        slider.addEventListener('input', (e) => {
            vid.volume = e.target.value;
        });
        // Set initial volume
        vid.volume = slider.value;
    }
}

window.startGame = function () {
    document.getElementById('start-screen').classList.add('hidden');
    loadVideo(currentIndex);

    // Auto Play logic wrapper
    container.addEventListener('click', () => {
        if (vid.paused) {
            vid.play().then(() => {
                container.classList.add('playing');
            }).catch(e => console.log("Interaction needed"));
        }
    });
};

function loadVideo(idx) {
    if (idx >= playlist.length) {
        endGame();
        return;
    }

    const data = playlist[idx];
    vid.src = data.src; // Relative path assumes files are in same folder
    vid.load();
    vid.play().catch(e => console.log("Wait for interaction"));
    container.classList.add('playing');
}

function checkAnswer(userSaysTrue) {
    const data = playlist[currentIndex];
    const isCorrect = (userSaysTrue === data.isTrue);

    if (isCorrect) {
        score += 100;
        fbTitle.innerText = "CORRECTE! 🔥";
        fbTitle.style.color = "#00e676";
    } else {
        fbTitle.innerText = "ERROR... 💀";
        fbTitle.style.color = "#fe2c55";
    }

    scoreEl.innerText = score;
    fb.classList.remove('hidden');
}

window.nextVideo = function () {
    fb.classList.add('hidden');
    currentIndex++;
    loadVideo(currentIndex);
};

function endGame() {
    fb.innerHTML = `
        <div class="feedback-content">
            <h1>QUIZ COMPLET!</h1>
            <p>PUNTUACIÓ FINAL: ${score}</p>
            <div class="next-btn" onclick="location.reload()">REPLAY ↺</div>
            <br><br>
            <div class="next-btn" onclick="window.history.back()">SORTIR</div>
        </div>
    `;
    fb.classList.remove('hidden');
}

// Start
init();
