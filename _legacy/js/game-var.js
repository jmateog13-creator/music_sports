/**
 * VAR MUSICAL: EL REPTE DE L'ÀRBITRE
 * Logic & Aesthetic matched to VAR Històric
 */

class VARGame {
    constructor() {
        this.plays = [];
        this.currentIdx = 0;
        this.hits = 0;
        this.mistakes = 0;
        this.maxMistakes = 3;
        this.timeLeft = 5;
        this.timer = null;
        this.isPlaying = false;
        this.audioCtx = null;
        
        this.initUI();
    }

    initAudio() {
        if (!this.audioCtx) {
            this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    // --- PROCEDURAL SOUNDS ---
    beep(freq, duration, type = 'square', volume = 0.05) {
        if(!this.audioCtx) return;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
        gain.gain.setValueAtTime(volume, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(this.audioCtx.currentTime + duration);
    }

    playWhistle() {
        this.initAudio();
        const now = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(now + 0.25);
    }

    playCrowd(isSuccess) {
        this.initAudio();
        const bufferSize = this.audioCtx.sampleRate * 1.5;
        const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = this.audioCtx.createBufferSource();
        noise.buffer = buffer;
        const filter = this.audioCtx.createBiquadFilter();
        filter.type = isSuccess ? 'lowpass' : 'bandpass';
        filter.frequency.setValueAtTime(isSuccess ? 1000 : 300, this.audioCtx.currentTime);
        
        const gain = this.audioCtx.createGain();
        gain.gain.setValueAtTime(0.2, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 1.2);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.audioCtx.destination);
        noise.start();
    }

    // --- UI SETUP ---
    initUI() {
        if(document.getElementById('var-game-overlay')) return;
        
        this.container = document.createElement('div');
        this.container.id = 'var-game-overlay';
        this.container.className = 'var-overlay';
        this.container.innerHTML = `
            <div class="scanlines"></div>
            <div class="var-hud">
                <div class="var-scoreboard">
                    <div class="score-box">ENCERTS: <span id="var-hits" style="color: #f1c40f; font-family: 'Teko'; font-size: 2.5rem;">00</span></div>
                    <div class="lives-box" id="var-lives" style="font-size: 1.5rem; letter-spacing: 5px;">⚽⚽⚽</div>
                    <div class="score-box">ERRORS: <span id="var-errors" style="color: #e74c3c; font-family: 'Teko'; font-size: 2.5rem;">00</span></div>
                </div>
                <button class="btn-var-exit" onclick="window.closeVARGame()" style="background: rgba(255,255,255,0.1); border: 2px solid #fff; color: #fff; padding: 5px 15px; font-family: 'Teko'; font-size: 1.2rem; cursor: pointer;">✕ SORTIR</button>
            </div>

            <h1 class="sala-vor-title">SALA VOR</h1>

            <div class="var-monitor">
                <div class="replay-tag"><span class="dot"></span> REPLAY</div>
                <div class="var-content">
                    <div id="var-text" class="var-text">SISTEMA VAR INICIALITZANT...</div>
                </div>
                <div class="var-timer-container">
                    <div id="var-timer-bar" class="var-timer-bar"></div>
                </div>
            </div>

            <div class="var-actions">
                <button class="btn-var btn-goal" onclick="varGame.handleDecision(true)">VERITAT ✅</button>
                <button class="btn-var btn-no" onclick="varGame.handleDecision(false)">MENTIDA ❌</button>
            </div>

            <div id="var-feedback" class="var-feedback-overlay">
                <h1 id="feedback-title"></h1>
                <p id="feedback-msg"></p>
            </div>

            <div id="var-menu" class="var-menu">
                <h1 class="teko" style="font-size: 5rem; color: #f1c40f;">EL REPTE DEL VAR</h1>
                <p style="font-size: 1.5rem; margin-bottom: 30px; opacity: 0.8;">MASTER CLASS: TOTA LA TEORIA DE LA SA</p>
                <button onclick="varGame.start()" class="btn-start-var">INICIAR REVISIÓ</button>
            </div>
        `;
        document.body.appendChild(this.container);
    }

    // --- GAME ENGINE ---
    start() {
        this.initAudio();
        // Take 15 random questions from the merged pool
        this.plays = [...VAR_QUESTIONS].sort(() => 0.5 - Math.random()).slice(0, 15);
        this.currentIdx = 0;
        this.hits = 0;
        this.mistakes = 0;
        this.isPlaying = true;
        
        document.getElementById('var-menu').style.display = 'none';
        document.getElementById('var-hits').innerText = '00';
        document.getElementById('var-errors').innerText = '00';
        this.updateLivesUI();
        this.nextPlay();
    }

    nextPlay() {
        if (this.currentIdx >= this.plays.length || this.mistakes >= this.maxMistakes) {
            this.endGame();
            return;
        }

        const play = this.plays[this.currentIdx];
        document.getElementById('var-text').innerText = play.t;
        this.playWhistle();
        this.resetTimer();
    }

    resetTimer() {
        clearInterval(this.timer);
        this.timeLeft = 5.0;
        const bar = document.getElementById('var-timer-bar');
        
        this.timer = setInterval(() => {
            this.timeLeft -= 0.1;
            const pct = (this.timeLeft / 5) * 100;
            bar.style.width = pct + '%';
            
            // Color interpolation like reference
            if (pct > 50) bar.style.background = '#2ecc71';
            else if (pct > 20) bar.style.background = '#f1c40f';
            else bar.style.background = '#e74c3c';

            // Last 3 seconds tick
            if (this.timeLeft <= 3.0 && Math.floor(this.timeLeft * 10) % 10 === 0) {
                this.beep(800, 0.05, 'sine', 0.03);
            }

            if (this.timeLeft <= 0) {
                this.handleDecision(null); 
            }
        }, 100);
    }

    handleDecision(userVal) {
        if(!this.isPlaying) return;
        clearInterval(this.timer);
        const play = this.plays[this.currentIdx];
        const isCorrect = (userVal === play.v);
        
        const feedback = document.getElementById('var-feedback');
        const title = document.getElementById('feedback-title');
        
        if (isCorrect) {
            this.hits++;
            title.innerText = "DECISIÓ CORRECTA! ✅";
            feedback.className = "var-feedback-overlay success";
            this.playCrowd(true);
        } else {
            this.mistakes++;
            title.innerText = userVal === null ? "TEMPS EXHAURIT! ⏱️" : "ERROR ARBITRAL! ❌";
            feedback.className = "var-feedback-overlay error";
            this.playCrowd(false);
        }

        document.getElementById('var-hits').innerText = this.hits.toString().padStart(2, '0');
        document.getElementById('var-errors').innerText = this.mistakes.toString().padStart(2, '0');
        this.updateLivesUI();
        feedback.style.display = 'flex';

        setTimeout(() => {
            feedback.style.display = 'none';
            this.currentIdx++;
            this.nextPlay();
        }, 1200);
    }

    updateLivesUI() {
        let balls = "";
        for (let i = 0; i < this.maxMistakes; i++) {
            balls += (i < (this.maxMistakes - this.mistakes)) ? "⚽" : "🔴";
        }
        document.getElementById('var-lives').innerText = balls;
    }

    endGame() {
        this.isPlaying = false;
        clearInterval(this.timer);
        const menu = document.getElementById('var-menu');
        menu.style.display = 'flex';
        menu.innerHTML = `
            <h1 class="teko" style="font-size: 6rem; color: #fff;">${this.mistakes >= this.maxMistakes ? 'PER TARGETA VERMELLA! 🟥' : 'FINAL DEL PARTIT! 🏁'}</h1>
            <p style="font-size: 2.5rem; color: #f1c40f;">PUNTUACIÓ FINAL: ${this.hits} / ${this.plays.length}</p>
            <div style="margin-top: 40px; display: flex; gap: 20px;">
                <button onclick="location.reload()" class="btn-start-var" style="background: #e74c3c;">TORNAR AL TAULELL</button>
                <button onclick="varGame.start()" class="btn-start-var">REINTENTAR REVISIÓ</button>
            </div>
        `;
    }
}

window.closeVARGame = function() {
    const el = document.getElementById('var-game-overlay');
    if (el) el.remove();
};
