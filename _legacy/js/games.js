/**
 * MINIGAMES COLLECTION
 * v5.2 Standard
 */

window.MiniGames = {

    // --- GENERIC TRAINING GAMES ---

    // 1. FILL BLANKS
    fillBlanks: function (containerId, data, onComplete) {
        const c = document.getElementById(containerId);
        c.innerHTML = `
            <div style="text-align:center; padding:20px;">
                <h3>COMPLETA LA FRASE</h3>
                <p>"${data.text || 'La música és el ___ de la vida.'}"</p>
                <div id="options" style="display:flex; justify-content:center; gap:10px; margin-top:20px;"></div>
            </div>
        `;

        const opts = data.options || ['Ritme', 'Silenci', 'Soroll'];
        opts.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'btn-glitch';
            btn.innerText = opt;
            btn.onclick = () => {
                if (opt === (data.correct || opts[0])) {
                    btn.style.background = '#00ff41';
                    setTimeout(onComplete, 500);
                } else {
                    btn.style.background = 'red';
                }
            };
            c.querySelector('#options').appendChild(btn);
        });
    },

    // 2. MATCHING
    matching: function (containerId, data, onComplete) {
        const c = document.getElementById(containerId);
        c.innerHTML = `<div style="text-align:center;"><h3>CONNECTA ELS CONCEPTES</h3><p>(Simulació de connexió neuronal...)</p></div>`;
        // Simplified Logic for Prototype
        setTimeout(() => {
            c.innerHTML += `<button class="btn-glitch" onclick="this.parentElement.remove(); onComplete()">CREDIT VALIDAT (SKIP)</button>`;
            const btn = c.querySelector('button');
            btn.onclick = onComplete;
        }, 500);
    },

    // 3. RHYTHM REPEAT
    rhythm_repeat: function (containerId, data, onComplete) {
        const c = document.getElementById(containerId);
        c.innerHTML = `
            <div style="text-align:center;">
                <h3>REPETEIX EL PATRÓ</h3>
                <div style="font-size:3rem; margin:20px;">🥁 👏 🥁 👏</div>
                <button class="btn-glitch" style="margin:5px;">BOMBO (A)</button>
                <button class="btn-glitch" style="margin:5px;">CAIXA (B)</button>
            </div>
        `;
        // Mock success
        setTimeout(() => {
            const btn = document.createElement('button');
            btn.className = 'btn-glitch';
            btn.innerText = 'PATRÓ CORRECTE >>';
            btn.style.marginTop = '20px';
            btn.onclick = onComplete;
            c.querySelector('div').appendChild(btn);
        }, 1000);
    },


    // --- SPECIFIC SIMULATIONS (STUBS) ---

    sequencer_stadium: function (containerId, data, onComplete) {
        const c = document.getElementById(containerId);
        c.innerHTML = `
            <div style="text-align:center;">
                <h2>ESTADI SEQUENCER</h2>
                <div class="seq-grid" style="display:grid; grid-template-columns:repeat(4, 1fr); gap:5px; margin:20px 0;">
                    <div style="background:#333; height:50px;"></div><div style="background:#333; height:50px;"></div>
                    <div style="background:#333; height:50px;"></div><div style="background:#333; height:50px;"></div>
                </div>
                <p>Crea el ritme We Will Rock You.</p>
                <button class="btn-glitch" onclick="onComplete()">PLAY LOOP</button>
            </div>
        `;
        c.querySelector('button').onclick = onComplete;
    },

    anthem_matcher: function (containerId, data, onComplete) {
        window.MiniGames.matching(containerId, data, onComplete);
    },

    logo_puzzle: function (containerId, data, onComplete) {
        const c = document.getElementById(containerId);
        c.innerHTML = `
            <div style="text-align:center;">
                <h2>DISSENY D'ESCUT</h2>
                <div style="font-size:5rem;">🛡️ + 🦁 = ?</div>
                <button class="btn-glitch" onclick="onComplete()">GENERAR</button>
            </div>
        `;
        c.querySelector('button').onclick = onComplete;
    },

    capo_drummer: function (containerId, data, onComplete) {
        const c = document.getElementById(containerId);
        c.innerHTML = `
            <div style="text-align:center;">
                <h2>MODE CAPO</h2>
                <p>Prem la barra espaiadora per marcar el ritme.</p>
                <div id="drum-visual" style="width:100px; height:100px; background:grey; border-radius:50%; margin:20px auto;"></div>
                <button class="btn-glitch" onclick="onComplete()">RITME ESTABLERT</button>
            </div>
        `;
        // Simple interactive mock
        window.onkeydown = (e) => {
            if (e.code === 'Space') {
                const v = document.getElementById('drum-visual');
                if (v) { v.style.background = 'white'; setTimeout(() => v.style.background = 'grey', 100); }
            }
        };
        c.querySelector('button').onclick = onComplete;
    },

    choir_stacker: function (containerId, data, onComplete) {
        const c = document.getElementById(containerId);
        c.innerHTML = `
            <div style="text-align:center;">
                <h2>POST-PRODUCCIÓ</h2>
                <p>Afegeix capes per fer-ho sonar gran.</p>
                <button class="btn-glitch" onclick="this.innerText='CAPA 1 AFEGIDA'; this.style.color='#00ff41'">+ VOZ CHECK</button>
                <button class="btn-glitch" onclick="this.innerText='CAPA 2 AFEGIDA'; this.style.color='#00ff41'">+ COROS CHECK</button>
                <button class="btn-glitch" onclick="this.innerText='CAPA 3 AFEGIDA'; this.style.color='#00ff41'">+ REVERB CHECK</button>
                <br><br>
                <button class="btn-glitch" style="border-color:gold;" onclick="onComplete()">RENDER FINAL</button>
            </div>
        `;
        c.querySelector('button:last-child').onclick = onComplete;
    },

    quiz_show: function (containerId, data, onComplete) {
        window.MiniGames.fillBlanks(containerId, { text: "Estàs preparat per fundar el teu club?", options: ["SÍ", "NO"] }, onComplete);
    },

    // LINKER FOR L7
    stadium_link: function (containerId, data, onComplete) {
        window.location.href = 'stadium.html';
    },

    // GENERIC STANDALONE REDIRECT
    standalone_game: function (containerId, data, onComplete) {
        // Data comes from content.js (levels), but the game definition in app.js might not pass the full level object cleanly if not structured right.
        // However, in app.js we pass `game.data`. We need to pass the URL.
        // Let's assume app.js logic connects this correctly.
        // Actually, better to handle this in app.js loadNextGame, but if we do it here:

        // We need the URL. Since games.js signature is fixed, we depend on `data` having the URL.
        // But `data` usually comes from `training` array or `gameType` specific data.
        // In this architecture, app.js constructs `gameQueue`. 

        // Let's modify app.js to handle the redirect directly to avoid confusion, OR
        // pass the url in the `data` argument from app.js.

        // Setup for now:
        const url = data.url || 'index.html';

        const c = document.getElementById(containerId);
        c.innerHTML = `
            <div style="text-align:center; padding:40px;">
                <h2>ACCÉS EXTERN REQUERIT</h2>
                <p>Aquest mòdul s'executa en un terminal dedicat.</p>
                <button class="btn-glitch" onclick="window.location.href='${url}'">INICIAR SISTEMA >></button>
                <br><br>
                <small style="color:#666;">(Al acabar, tornaràs automàticament)</small>
            </div>
        `;
    },

    // --- ARCADE REVIEW ENGINES (PHASE 3: ULTRAS ZONE) ---

    // 1. SOPA DE LETRAS (Word Search - Stadium Mosaic)
    wordSearch: function (containerId, data, onComplete) {
        const c = document.getElementById(containerId);
        const size = 8;
        const grid = [];
        const words = data.words || ["GOL", "CRIT", "CANT"];

        for (let i = 0; i < size * size; i++) grid[i] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
        words.forEach(w => {
            const start = Math.floor(Math.random() * (size * (size - w.length)));
            for (let i = 0; i < w.length; i++) grid[start + i] = w[i];
        });

        c.innerHTML = `
            <div style="text-align:center; font-family:'Impact', sans-serif; text-transform:uppercase;">
                <h3 style="color:#00ff41; text-shadow:2px 2px 0 black; font-size:2rem;">🏟️ MOSAIC DE GRADA</h3>
                <p>Troba: ${words.join(", ")}</p>
                <div style="display:grid; grid-template-columns:repeat(${size}, 1fr); gap:2px; max-width:300px; margin:20px auto; background:#333; padding:5px; border:4px solid #00ff41;">
                    ${grid.map((l, i) => `<div class="grid-cell" style="background:#222; color:white; padding:10px; cursor:pointer; font-weight:bold;" onclick="this.style.background='#00ff41'; this.style.color='black'">${l}</div>`).join('')}
                </div>
                <button class="btn-glitch" onclick="finishGame()">CÀNTIC FINALITZAT</button>
            </div>
        `;
        window.finishGame = onComplete;
    },

    // 2. ORDENAR LETRAS (Unscramble - Broken Scoreboard - Multi Round)
    unscramble: function (containerId, data, onComplete) {
        const c = document.getElementById(containerId);
        const words = data.words || [data.word || "ESTADI"];
        let currentRound = 0;

        function renderRound() {
            if (currentRound >= words.length) {
                onComplete();
                return;
            }

            const word = words[currentRound];
            const scrambled = word.split('').sort(() => Math.random() - 0.5).join('');

            c.innerHTML = `
                <div style="text-align:center; font-family:'Courier New', monospace;">
                    <h3 style="color:orange; background:black; display:inline-block; padding:5px;">⚠️ ERROR DE MARCADOR (${currentRound + 1}/${words.length})</h3>
                    <p>Arregla el videomarcador!</p>
                    <div style="font-size:3rem; letter-spacing:15px; margin:30px 0; color:orange; font-weight:bold; background:black; padding:20px; border:4px dotted #333;">${scrambled}</div>
                    <input type="text" id="pass-input" placeholder="CODI CORRECTE" style="background:#333; border:2px solid orange; padding:10px; text-align:center; font-size:1.5rem; color:orange; font-family:'Courier New'">
                    <br><br>
                    <button class="btn-glitch" onclick="window.checkPass()">REINICIAR SISTEMA</button>
                    <button class="btn-glitch" onclick="window.skipRound()" style="background:#555; font-size:0.8rem;">MANUAL OVERRIDE (SKIP)</button>
                </div>
            `;
        }

        window.checkPass = () => {
            const val = document.getElementById('pass-input').value.toUpperCase();
            if (val === words[currentRound]) {
                currentRound++;
                renderRound();
            } else {
                const inp = document.getElementById('pass-input');
                inp.style.borderColor = 'red';
                inp.value = '';
                inp.placeholder = 'ERROR!';
            }
        }

        window.skipRound = () => {
            currentRound++;
            renderRound();
        }

        renderRound();
    },

    // 3. VERDADERO O FALSO (True/False - VAR Check - Multi Round)
    trueFalse: function (containerId, data, onComplete) {
        const c = document.getElementById(containerId);
        const questions = data.questions || (data.statement ? [{ statement: data.statement, isTrue: data.isTrue }] : []);
        let currentRound = 0;

        function renderRound() {
            if (currentRound >= questions.length) {
                onComplete();
                return;
            }

            const q = questions[currentRound];
            c.innerHTML = `
                <div style="text-align:center; font-family:'Arial Black', sans-serif;">
                    <h3 style="color:white; background:black; padding:10px;">📺 ESCENA DE VAR (${currentRound + 1}/${questions.length})</h3>
                    <div style="background:url('https://media.giphy.com/media/uTj83vY5hNiybXqCqP/giphy.gif'); background-size:cover; color:white; padding:3rem; margin:20px 0; border:4px solid white; text-shadow:2px 2px 0 black;">
                        <h2 style="background:rgba(0,0,0,0.7); padding:10px;">"${q.statement}"</h2>
                    </div>
                    <div style="display:flex; gap:20px; justify-content:center;">
                        <button class="btn-glitch" style="border-color:#00ff41; color:#00ff41;" onclick="window.checkTF(true)">GOL (CERT)</button>
                        <button class="btn-glitch" style="border-color:red; color:red;" onclick="window.checkTF(false)">FORA DE JOC (FALS)</button>
                    </div>
                </div>
            `;
        }

        window.checkTF = (val) => {
            const isCorrect = (val === questions[currentRound].isTrue);
            if (isCorrect) {
                c.querySelector('h3').innerText = "DECISIÓ CORRECTA";
                c.querySelector('h3').style.background = "green";
                setTimeout(() => {
                    currentRound++;
                    renderRound();
                }, 500);
            } else {
                alert("DECISIÓ INCORRECTA DEL VAR! Revisa-ho.");
            }
        }

        renderRound();
    },

    // 4. RELACIONAR (Connect - Tactics Board)
    connectNodes: function (containerId, data, onComplete) {
        const c = document.getElementById(containerId);
        // Simplified Logic
        c.innerHTML = `
            <div style="text-align:center;">
                <h3>📋 PISSARRA TÀCTICA</h3>
                <p>Connecta la jugada: ${data.pairs[0].A}...</p>
                <div style="background:green; width:200px; height:100px; margin:20px auto; border:2px solid white; position:relative;">
                    <div style="position:absolute; top:10px; left:10px; width:10px; height:10px; background:white; border-radius:50%;"></div>
                    <div style="position:absolute; bottom:10px; right:10px; width:10px; height:10px; background:white; border-radius:50%;"></div>
                    <svg style="width:100%; height:100%;"><line x1="20" y1="20" x2="180" y2="80" stroke="white" stroke-width="2" stroke-dasharray="5,5" /></svg>
                </div>
                <button class="btn-glitch" onclick="onComplete()">JUGADA MESTRA</button>
            </div>
        `;
    },

};

// Global helper shim if needed
window.onGameCompleteTemp = function () { };
