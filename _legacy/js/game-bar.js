/**
 * MODULE: EL BAR DE L'ESTADI (Veritat o Mentida)
 */

class BarGame {
    constructor() {
        this.questions = [...BAR_QUESTIONS].sort(() => 0.5 - Math.random());
        this.currentIndex = 0;
        this.score = 0;
        this.timeLeft = 10;
        this.timer = null;
        this.isPlaying = false;
        
        this.initUI();
    }

    initUI() {
        this.container = document.createElement('div');
        this.container.id = 'bar-game-container';
        this.container.className = 'bar-game-overlay';
        this.container.innerHTML = `
            <div class="bar-hud">
                <div class="bar-timer">⏳ <span id="bar-time">10</span>s</div>
                <div class="bar-score">Punts: <span id="bar-score">0</span></div>
                <button class="btn-close-bar" onclick="window.closeBarGame()">✕ TANCAR</button>
            </div>
            <div class="bar-scene">
                <div class="barman-bubble">
                    <p id="bar-question-text">Preparat per al repte del bar?</p>
                </div>
                <div class="bar-actions">
                    <button class="btn-bar btn-true" onclick="barGame.handleAnswer(true)">VERITAT ✅</button>
                    <button class="btn-bar btn-false" onclick="barGame.handleAnswer(false)">MENTIDA ❌</button>
                </div>
            </div>
            <div id="bar-feedback" class="bar-feedback-layer"></div>
        `;
        document.body.appendChild(this.container);
        
        // Add specific CSS via JS for isolation
        const style = document.createElement('style');
        style.innerText = `
            .bar-game-overlay {
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.9)), url('https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHRvM2YxM2YxM2YxM2YxM2YxM2YxM2YxM2YxM2YxM2YxM2YxM2YmaW5zPTEmcHRpPTEmZGw9MQ/3o7TKr3nzbh5WgCFxe/giphy.gif');
                background-size: cover; z-index: 2000; display: flex; flex-direction: column; align-items: center; justify-content: center;
                font-family: 'Outfit', sans-serif;
            }
            .bar-hud { width: 90%; display: flex; justify-content: space-between; padding: 20px; font-size: 1.5rem; color: #fff; font-weight: bold; }
            .bar-scene { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; width: 80%; text-align: center; }
            .barman-bubble { background: #fff; color: #000; padding: 30px; border-radius: 20px; position: relative; margin-bottom: 50px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }
            .barman-bubble::after { content: ""; position: absolute; bottom: -20px; left: 50%; border-width: 20px 20px 0; border-style: solid; border-color: #fff transparent; }
            #bar-question-text { font-size: 2rem; margin: 0; }
            .bar-actions { display: flex; gap: 30px; }
            .btn-bar { padding: 20px 40px; font-size: 1.5rem; border: none; border-radius: 10px; cursor: pointer; transition: transform 0.2s; font-weight: bold; }
            .btn-true { background: #2ecc71; color: #fff; }
            .btn-false { background: #e74c3c; color: #fff; }
            .btn-bar:hover { transform: scale(1.1); }
            .bar-feedback-layer { position: absolute; font-size: 8rem; font-weight: 900; opacity: 0; pointer-events: none; transition: all 0.3s; }
            .btn-close-bar { background: #555; color: #fff; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; }
        `;
        document.head.appendChild(style);
    }

    start() {
        this.isPlaying = true;
        this.currentIndex = 0;
        this.score = 0;
        this.nextQuestion();
    }

    nextQuestion() {
        if (this.currentIndex >= this.questions.length) {
            this.endGame();
            return;
        }
        
        const q = this.questions[this.currentIndex];
        document.getElementById('bar-question-text').innerText = q.text;
        this.resetTimer();
    }

    resetTimer() {
        clearInterval(this.timer);
        this.timeLeft = 10;
        document.getElementById('bar-time').innerText = this.timeLeft;
        this.timer = setInterval(() => {
            this.timeLeft--;
            document.getElementById('bar-time').innerText = this.timeLeft;
            if (this.timeLeft <= 0) this.handleAnswer(null);
        }, 1000);
    }

    handleAnswer(ans) {
        const q = this.questions[this.currentIndex];
        const feedback = document.getElementById('bar-feedback');
        
        if (ans === q.answer) {
            this.score += 10;
            feedback.innerText = "CORRECTE!";
            feedback.style.color = "#2ecc71";
        } else {
            feedback.innerText = "FALS!";
            feedback.style.color = "#e74c3c";
        }
        
        feedback.style.opacity = "1";
        feedback.style.transform = "scale(1.5)";
        
        document.getElementById('bar-score').innerText = this.score;
        this.currentIndex++;
        
        setTimeout(() => {
            feedback.style.opacity = "0";
            feedback.style.transform = "scale(1)";
            this.nextQuestion();
        }, 1000);
    }

    endGame() {
        clearInterval(this.timer);
        document.getElementById('bar-question-text').innerText = `PARTIDA ACABADA! Puntuació final: ${this.score}`;
        document.querySelector('.bar-actions').style.display = 'none';
        
        setTimeout(() => {
            window.closeBarGame();
        }, 3000);
    }
}

window.openBarGame = function() {
    window.barGame = new BarGame();
    window.barGame.start();
};

window.closeBarGame = function() {
    const el = document.getElementById('bar-game-container');
    if (el) el.remove();
};
