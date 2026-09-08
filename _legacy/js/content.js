/**
 * CONTENT DATABASE: MÚSICA I ESPORT
 * Version: 3.0 — 10 sessions, Press Kit puzzle, anti-folio-blanc toolkit.
 *
 * ESTRUCTURA
 *   MISSION_DATA        · 10 sessions (S1..S10)
 *   HIMNE_RUBRIC        · 5 punts mínims que fan vàlid un himne
 *   PRESS_KIT_PIECES    · 6 peces del puzzle que omplen el Press Kit final
 *   CONTRAFACTUM        · Melodies base pre-fetes (anti-folio-blanc, nivell 1)
 *   MADLIBS_TEMPLATES   · Plantilles de lletra amb forats (nivell 2)
 *   RHYME_BANK          · Banc de paraules i rimes de domini (nivell 3)
 *   RESTRICTIONS        · Restriccions creatives OuLiPo (nivell 4)
 *   VAR_QUESTIONS       · Banc per al joc VAR Musical (repàs)
 *   MENTOR_DATA         · Diàleg del Cap de Grada
 */

// =============================================================
// RÚBRICA DEL HIMNE — declarada abans de començar la SA (S1)
// =============================================================
const HIMNE_RUBRIC = [
    { id: "beat", text: "Té un beat reconeixible (pots picar de mans al ritme sense perdre'l)" },
    { id: "name", text: "El nom del club apareix almenys 2 vegades a la lletra" },
    { id: "lolo", text: "Inclou almenys una part de Lo-lo-lo (o equivalent fonètic universal)" },
    { id: "dur",  text: "Dura entre 20 i 60 segons" },
    { id: "kit",  text: "Incorpora almenys 1 element del Press Kit a la lletra (barri, lema, colors, símbol…)" }
];

// =============================================================
// PECES DEL PRESS KIT — el trencaclosques visible al sidebar.
// L'ordre és l'ordre de producció. Cada peça s'enllaça a clubData
// (localStorage.sports_club_project) perquè stadium.html ja l'usa.
// =============================================================
const PRESS_KIT_PIECES = [
    {
        id: "beat_pattern",
        icon: "🥁",
        name: "Ritme base",
        desc: "El patró del teu ostinato.",
        session: 1,          // S1
        storageKey: "beat_pattern",
        kind: "pattern"
    },
    {
        id: "shield",
        icon: "🛡️",
        name: "Escut + colors",
        desc: "Símbol i paleta del club.",
        session: 3,          // S3
        storageKey: "shield",
        kind: "visual"
    },
    {
        id: "lore",
        icon: "📜",
        name: "Nom + Lema + Història",
        desc: "D'on surt i per què existeix.",
        session: 4,          // S4
        storageKey: "lore",
        kind: "text"
    },
    {
        id: "lyrics",
        icon: "✍️",
        name: "Lletra del càntic",
        desc: "Esborrany generat amb plantilla.",
        session: 5,          // S5
        storageKey: "lyrics",
        kind: "text"
    },
    {
        id: "bandlab_beat",
        icon: "🎛️",
        name: "Beat BandLab",
        desc: "Enllaç al beat produït.",
        session: 6,          // S6
        storageKey: "bandlab_beat",
        kind: "link"
    },
    {
        id: "bandlab_final",
        icon: "🎤",
        name: "Himne final BandLab",
        desc: "Enllaç al himne amb veus.",
        session: 8,          // S8
        storageKey: "bandlab_final",
        kind: "link"
    }
];

// =============================================================
// CONTRAFACTUM — melodies base per paròdia (editar lliurement).
// El docent pot ajustar aquesta llista sense tocar res més del codi.
// =============================================================
const CONTRAFACTUM_MELODIES = [
    {
        id: "seven_nation",
        name: "Seven Nation Army",
        artist: "The White Stripes (2003)",
        bpm: 124,
        pattern: "PUM · PUM · PUM-PUM-PUM · PUM · PUM",
        note: "Base universal de grada. No falla mai."
    },
    {
        id: "go_west",
        name: "Go West",
        artist: "Pet Shop Boys / Village People",
        bpm: 115,
        pattern: "TA-ra-ra · TA · ra · TA-ra",
        note: "Base del 'Vamos campeones'. 4/4 fàcil."
    },
    {
        id: "lestaca",
        name: "L'Estaca",
        artist: "Lluís Llach (1968)",
        bpm: 128,
        pattern: "3/4 accentuat, tempo de marxa",
        note: "Arrel local. Força èpica sense forçar-ho."
    },
    {
        id: "yellow_sub",
        name: "Yellow Submarine",
        artist: "The Beatles (1966)",
        bpm: 110,
        pattern: "Coralla senzilla, 4 compassos",
        note: "Molt fàcil de memoritzar. Ideal per a veus no entrenades."
    },
    {
        id: "champions",
        name: "Himne Champions (paròdia)",
        artist: "Händel / Britten",
        bpm: 96,
        pattern: "Cadència V-I barroca",
        note: "Paròdia directa del referent èpic universal."
    }
];

// =============================================================
// MAD LIBS — plantilles amb forats auto-reblerts des del clubData.
// Els [[TOKEN]] es reemplacen dinàmicament al runtime.
// Tokens admesos:
//   NOM_CLUB, BARRI, SIMBOL, LEMA, COLOR_A, COLOR_B,
//   VERB (lliure), ADJECTIU (lliure), OBJECTIU (lliure)
// =============================================================
const MADLIBS_TEMPLATES = [
    {
        id: "estrofa_lolo",
        name: "Estrofa + Lo-lo-lo",
        structure: [
            "Des de [[BARRI]] fins al final,",
            "portem el [[SIMBOL]] al pit.",
            "Lo-lo-lo-lo, [[NOM_CLUB]],",
            "[[VERB]] fins que es faci nit."
        ]
    },
    {
        id: "crit_resposta",
        name: "Crit i resposta",
        structure: [
            "— Qui som? · [[NOM_CLUB]]!",
            "— D'on venim? · De [[BARRI]]!",
            "— Què volem? · [[OBJECTIU]]!",
            "Lo-lo-lo, [[NOM_CLUB]]!"
        ]
    },
    {
        id: "himne_epic",
        name: "Himne èpic curt",
        structure: [
            "[[NOM_CLUB]], [[ADJECTIU]] i immortal,",
            "\"[[LEMA]]\" és el nostre senyal.",
            "Lo-lo-lo, fins al final,",
            "[[NOM_CLUB]], etern i lleial."
        ]
    }
];

// =============================================================
// BANC DE RIMES — combinatòria, no invenció.
// =============================================================
const RHYME_BANK = {
    "-al":    ["final", "lleial", "local", "mortal", "total", "senyal", "ritual", "colossal"],
    "-or":    ["honor", "amor", "tambor", "valor", "tenor", "clamor", "dolor", "furor"],
    "-ic":    ["èpic", "místic", "clàssic", "tràgic", "màgic", "pànic", "heroic"],
    "-ent":   ["valent", "potent", "insolent", "ardent", "lent", "vent", "front"],
    "-oria":  ["victòria", "glòria", "memòria", "història", "trajectòria"],
    "-ins":   ["camins", "pins", "dins", "destins", "confins"],
    "-oig":   ["roig", "boig", "desig"],
    "-oc":    ["foc", "joc", "poc", "bloc", "xoc", "groc"]
};

const DOMAIN_WORDS = [
    "gol", "grada", "himne", "colors", "glòria", "sang", "honor", "tro",
    "bandera", "bufanda", "mural", "capo", "estadi", "tambor", "crit",
    "ruta", "batec", "camí", "vespre", "llum", "pell", "ànima"
];

const READY_PHRASES = [
    "aquest vespre escriurem història",
    "som de [BARRI] fins a la mort",
    "sang i honor",
    "mai caminaràs sol",
    "al cor portem el [SIMBOL]",
    "la grada és el nostre altar"
];

// =============================================================
// RESTRICCIONS CREATIVES — les 4 regles OuLiPo que maten el bloqueig.
// =============================================================
const RESTRICTIONS = [
    { id: "max8",  text: "Màxim 8 paraules per vers" },
    { id: "rima",  text: "Ha de rimar en parells (AABB) o creuada (ABAB)" },
    { id: "name2", text: "El nom del club apareix ≥ 2 vegades" },
    { id: "lolo",  text: "Inclou almenys 1 Lo-lo-lo" }
];

// =============================================================
// JOCS DEL HUB — ara ancorats a sessió.
// `hubGameKey` = clau per openLink() a app.js.
// =============================================================
const HUB_GAMES = [
    { key: "capo",         name: "Capo Control",         icon: "📣", session: 1,  desc: "Dirigeix el batec de la grada." },
    { key: "kings",        name: "Kings League Brand",   icon: "👑", session: 3,  desc: "Crea una identitat visual d'impacte." },
    { key: "var_musical",  name: "VAR Musical",          icon: "🖥️", session: 5,  desc: "Analitza jugades rítmiques." },
    { key: "press",        name: "Sala de Premsa",       icon: "🎤", session: 8,  desc: "Comunica les tàctiques del club." },
    { key: "fake_o_no",    name: "Fake o No?",           icon: "🤖", session: 9,  desc: "Detector auditiu de veritat." },
    { key: "mercat",       name: "Mercato d'Instruments",icon: "⚽", session: null, desc: "Sessió lliure: fitxa el teu onze orquestral." },
    { key: "var_decision", name: "VAR Decision",         icon: "🚩", session: null, desc: "Sessió lliure: decideix jugades segons el reglament sonor." },
    { key: "penalty",      name: "Rhythm Kick",          icon: "🧤", session: null, desc: "Sessió lliure: marca el gol al moment precís." }
];

// =============================================================
// MISSION DATA — 10 sessions (S1..S10).
// Cada sessió declara què genera i què ha de desar al Press Kit.
// =============================================================
const MISSION_DATA = [

    // ---------- S0 ----------
    {
        id: "S0",
        title: "BENVINGUTS A L'ESTADI",
        desc: "Introducció a la Situació d'Aprenentatge i el trencaclosques del Press Kit.",
        duration: "30 min",
        pressKitPiece: null,
        hubGameKey: null,
        objectives: [
            "Entendre la connexió entre música i esport",
            "Conèixer els 6 passos del projecte",
            "Interioritzar les 5 regles de l'himne vàlid"
        ],
        briefing: `
            <h4>🏁 LA CONNEXIÓ: MÚSICA I ESPORT</h4>
            <p>L'esport i la música són dos llenguatges universals que s'uneixen per transformar l'esforç físic en emoció col·lectiva i identitat imbatible.</p>

            <div class="sa-callout sa-notebook">
                <h4>🧩 ELS 6 PASSOS DEL TEU PRESS KIT</h4>
                <p>Durant aquest curs construiràs un dossier professional (Press Kit) en 6 etapes clau:</p>
                <ul class="steps-list">
                    <li><strong>1. Ritme Base</strong>: El batec inicial.</li>
                    <li><strong>2. Identitat Visual</strong>: Escut i colors.</li>
                    <li><strong>3. Relat Sagrat</strong>: Nom, lema i història.</li>
                    <li><strong>4. La Lletra</strong>: El càntic escrit.</li>
                    <li><strong>5. Producció Beat</strong>: El ritme a BandLab.</li>
                    <li><strong>6. L'Himne Final</strong>: Veu i música fusionades.</li>
                </ul>
            </div>

            <div class="sa-callout sa-rubric">
                <h4>🏆 EL TEU OBJECTIU FINAL (llegeix-ho ara, servirà tot el curs)</h4>
                <p>Dins del Press Kit hi haurà un <strong>himne original</strong>. Per ser vàlid, ha de complir aquestes 5 coses:</p>
                <ol class="rubric-list">
                    <li>Té un <strong>beat reconeixible</strong> (pots picar de mans al ritme).</li>
                    <li>El <strong>nom del club</strong> apareix almenys 2 vegades.</li>
                    <li>Inclou un <strong>Lo-lo-lo</strong> (o equivalent fonètic universal).</li>
                    <li>Dura entre <strong>20 i 60 segons</strong>.</li>
                    <li>Incorpora ≥ 1 element del <strong>Press Kit</strong> (barri, lema, símbol...).</li>
                </ol>
                <p class="rubric-foot">Si compleix els 5, és vàlid. No ha de ser genial. Ha de ser <em>teu</em>.</p>
            </div>
        `,
        quiz: [
            { q: "Què és el Press Kit?", options: ["Un equip de música", "Un dossier professional del club", "Una pilota"], correct: 1 },
            { q: "Quantes regles ha de complir el teu himne per ser vàlid?", options: ["Cap", "3", "5"], correct: 2 },
            { q: "Quina és la durada mínima de l'himne?", options: ["10 segons", "20 segons", "1 minut"], correct: 1 }
        ]
    },

    // ---------- S1 ----------
    {
        id: "S1",
        title: "EL BATEC DE LA GRADA",
        desc: "Psicoacústica, ostinato i el primer ritme del teu club.",
        duration: "1h",
        pressKitPiece: "beat_pattern",
        hubGameKey: "capo",
        objectives: [
            "Entendre per què una grada sincronitza sola",
            "Dominar el concepte d'Ostinato i BPM",
            "Crear el patró rítmic base del TEU club",
            "🥁 Peça Press Kit: RITME BASE"
        ],
        briefing: `
            <h4>📢 INTEL · PSICOACÚSTICA I INSTINT DE RAMAT</h4>
            <p>Per què 50.000 persones canten igual sense haver assajat? Per la <strong>Sincronia de Fase</strong> auricular. Quan el cervell detecta un ritme clar (<strong>BPM</strong> estable), activa el mode ramat: el "jo" s'apaga per ressonància col·lectiva.</p>
            <p>L'<strong>Ostinato</strong> és el motor: un patró curt que es repeteix i crea estat de trànsit. No és música decorativa — és <strong>energia mecànica</strong>.</p>

            <div class="sa-callout sa-notebook">
                <h4>📓 APUNTS MÍNIMS · COPIA AIXÒ A LA LIBRETA</h4>
                <ul class="notebook-list">
                    <li><span class="nb-term">BPM</span><span class="nb-def">Beats Per Minut. Mesura la velocitat d'un ritme. <em>Ex: cor en repòs ≈ 70 BPM · marxa militar ≈ 120 BPM</em></span></li>
                    <li><span class="nb-term">Ostinato</span><span class="nb-def">Patró rítmic curt que es repeteix sense parar. <em>Ex: PUM-PUM-CLAP de "We Will Rock You" (Queen)</em></span></li>
                    <li><span class="nb-term">Psicoacústica</span><span class="nb-def">Ciència que estudia com el so afecta el cervell i el comportament humà.</span></li>
                    <li><span class="nb-term">Sincronia de fase</span><span class="nb-def">Quan el cervell detecta un BPM estable, la gent s'uneix al ritme de forma automàtica (instint de ramat).</span></li>
                </ul>
            </div>

            <div class="theory-tool">
                <h3>🎸 SEQUENCIADOR OSTINATO · Crea el TEU ritme base</h3>
                <p>Selecciona els cops (bombo i clap) i prem PLAY. Quan tinguis un patró que t'agradi, el desaràs com la <strong>primera peça del teu Press Kit</strong>.</p>
                <div id="ostinato-sequencer" class="sequencer-container">
                    <div class="seq-bar-headers">
                        <div class="seq-label-void"></div>
                        <div class="seq-bar-tag">COMPÀS 1</div>
                        <div class="seq-bar-sep-void"></div>
                        <div class="seq-bar-tag">COMPÀS 2</div>
                    </div>
                    <div class="seq-grid">
                        <div class="seq-row" data-sound="kick">
                            <span class="seq-label">BOMBO</span>
                            <div class="seq-steps">
                                <button class="step active"></button><button class="step"></button><button class="step active"></button><button class="step"></button>
                            </div>
                            <div class="seq-bar-div">║</div>
                            <div class="seq-steps">
                                <button class="step active"></button><button class="step"></button><button class="step active"></button><button class="step"></button>
                            </div>
                        </div>
                        <div class="seq-row" data-sound="clap">
                            <span class="seq-label">CLAP</span>
                            <div class="seq-steps">
                                <button class="step"></button><button class="step active"></button><button class="step"></button><button class="step active"></button>
                            </div>
                            <div class="seq-bar-div">║</div>
                            <div class="seq-steps">
                                <button class="step"></button><button class="step active"></button><button class="step"></button><button class="step active"></button>
                            </div>
                        </div>
                    </div>
                    <div class="seq-controls">
                        <button class="btn-glitch" onclick="toggleSequencer()">▶ PLAY / STOP</button>
                    </div>
                </div>
                <p class="save-hint">💾 Quan passis el test, el patró es desarà automàticament com a <strong>RITME BASE</strong>.</p>
            </div>
        `,
        quiz: [
            { q: "Què és un Ostinato?", options: ["Un instrument de vent", "Un patró rítmic que es repeteix", "Un tipus de gol"], correct: 1 },
            { q: "Quin és l'ostinato de Queen a 'We Will Rock You'?", options: ["PUM-CLAP-PUM", "PUM-PUM-CLAP", "CLAP-CLAP-PUM"], correct: 1 },
            { q: "Per què 50.000 persones canten alhora?", options: ["Sincronia de fase auricular", "Per avorriment", "Per compromís social"], correct: 0 },
            { q: "Què és BPM?", options: ["Beats Per Minut (velocitat)", "Bombos Per Minut", "Banda Pop Moderna"], correct: 0 }
        ]
    },

    // ---------- S2 ----------
    {
        id: "S2",
        title: "NAIX UNA LLEGENDA",
        desc: "D'on surt l'himne de la Champions: Händel, Barroc i èpica.",
        duration: "1h",
        pressKitPiece: null,
        hubGameKey: null,
        objectives: [
            "Reconèixer la cadència V-I de l'himne Champions",
            "Entendre per què el Barroc sona 'èpic'",
            "Escoltar activament 3 himnes de referència",
            "Preparar munició emocional per al teu propi himne"
        ],
        briefing: `
            <h4>🏛️ INTEL · BARROC, CADÈNCIA V-I I TROMPETES NATURALS</h4>
            <p>L'himne de la Champions és una adaptació de <strong>Händel</strong> ("Zadok the Priest", 1727). Musicalment acaba amb una <strong>cadència autèntica V-I</strong>: el cervell la interpreta com a "triomf absolut" perquè resol la tensió al lloc més estable possible.</p>
            <p>El so barroc d'estadi es construeix amb dos trucs:</p>
            <ul>
                <li><strong>Contrast dinàmic</strong> brutal (piano → forte sobtat).</li>
                <li><strong>Trompetes naturals</strong>: sense pistons, sonen brillants i tallen el soroll de la gent.</li>
            </ul>

            <div class="sa-callout sa-notebook">
                <h4>📓 APUNTS MÍNIMS · COPIA AIXÒ A LA LIBRETA</h4>
                <ul class="notebook-list">
                    <li><span class="nb-term">Barroc</span><span class="nb-def">Estil musical (1600–1750). Sons brillants, contrast fort i molt expressiu. <em>Ex: Händel, Bach, Vivaldi</em></span></li>
                    <li><span class="nb-term">Cadència V-I</span><span class="nb-def">Seqüència de dos acords que resol la tensió musical. L'oïda la percep com a "triomf" o "final feliç". <em>Sona a: "ja hem guanyat!"</em></span></li>
                    <li><span class="nb-term">Contrast dinàmic</span><span class="nb-def">Canvi brusc de volum de piano (suau) a forte (fort). Crea efecte dramàtic i emoció sobtada.</span></li>
                    <li><span class="nb-term">Trompetes naturals</span><span class="nb-def">Sense pistons. So brillant i penetrant que "talla" el soroll de 50.000 persones.</span></li>
                    <li><span class="nb-term">Zadok the Priest</span><span class="nb-def">Peça de Händel (1727) adaptada per Tony Britten el 1992 → himne oficial de la UEFA Champions League.</span></li>
                </ul>
            </div>

            <div class="theory-tool">
                <h3>🎧 ESCOLTA ACTIVA · 3 referents</h3>
                <p>A classe, el/la docent posarà 3 talls. Anota mentalment on notes el "clímax èpic" de cadascun:</p>
                <ul class="listen-list">
                    <li><strong>1.</strong> Händel · <em>Zadok the Priest</em> — fixa't en la pujada lenta inicial.</li>
                    <li><strong>2.</strong> Tony Britten · <em>UEFA Champions Anthem</em> — troba la V-I final.</li>
                    <li><strong>3.</strong> Pachelbel · <em>Cànon en D</em> — detecta el cicle repetitiu.</li>
                </ul>
                <p class="save-hint">📝 Aquesta sessió no genera cap peça del Press Kit. És munició mental per quan facis el teu propi himne.</p>
            </div>
        `,
        quiz: [
            { q: "Origen de l'himne Champions?", options: ["Rock dels 80", "Barroc (Händel)", "Trap modern"], correct: 1 },
            { q: "Què és una cadència V-I?", options: ["Una pausa llarga", "Una resolució de tensió cap a l'acord estable", "Un tipus de bombo"], correct: 1 },
            { q: "Per què trompetes naturals a estadi?", options: ["Són barates", "Tallen el soroll per brillantor tímbrica", "Són lleugeres"], correct: 1 }
        ]
    },

    // ---------- S3 ----------
    {
        id: "S3",
        title: "EL SEGELL I · ESCUT I COLORS",
        desc: "Identitat visual: símbol, paleta i timbre visual.",
        duration: "1h",
        pressKitPiece: "shield",
        hubGameKey: "kings",
        objectives: [
            "Triar el simbolisme del club",
            "Dissenyar l'escut (IA, Canva o llapis)",
            "Fixar la paleta de 2 colors",
            "🛡️ Peça Press Kit: ESCUT + COLORS"
        ],
        briefing: `
            <h4>🛡️ INTEL · PSICOLOGIA DEL COLOR I TIMBRE VISUAL</h4>
            <p>L'escut és la "cara sonora" visual del club. Igual que un timbre instrumental, ha de ser <strong>reconeixible en 1 segon</strong> i resistir la distància (distingir-se a 100 metres de la grada).</p>
            <p>Regles pràctiques:</p>
            <ul>
                <li><strong>2 colors dominants</strong> com a màxim (tercer només com a accent).</li>
                <li><strong>Contrast alt</strong> entre primari i secundari (com piano vs forte a S2).</li>
                <li><strong>1 símbol clar</strong>, no sis coses apilades.</li>
            </ul>

            <div class="sa-callout sa-notebook">
                <h4>📓 APUNTS MÍNIMS · COPIA AIXÒ A LA LIBRETA</h4>
                <ul class="notebook-list">
                    <li><span class="nb-term">Timbre visual</span><span class="nb-def">La "personalitat" d'un logotip: allò que el fa reconeixible en menys d'1 segon, com el so d'un instrument. <em>Ex: la ratlla d'Adidas, la poma d'Apple</em></span></li>
                    <li><span class="nb-term">Regla dels 2 colors</span><span class="nb-def">Màxim 2 colors dominants + 1 accent opcional. Més colors = menys impacte visual.</span></li>
                    <li><span class="nb-term">Contrast</span><span class="nb-def">Diferència de lluminositat entre colors. Alt contrast = l'escut es llegeix a 100 metres. <em>Ex: vermell + blanc, blau + groc</em></span></li>
                    <li><span class="nb-term">Símbol</span><span class="nb-def">1 element dominant al centre de l'escut. Ha de tenir significat: força (lleó), llibertat (àliga), resistència (castell).</span></li>
                </ul>
            </div>

            <div class="theory-tool">
                <h3>🎨 ESTUDI DEL SÍMBOL</h3>
                <div class="symbol-grid">
                    <div class="symbol-item"><span>🦁</span><p>Força</p></div>
                    <div class="symbol-item"><span>🦅</span><p>Llibertat</p></div>
                    <div class="symbol-item"><span>🏰</span><p>Resistència</p></div>
                    <div class="symbol-item"><span>⚔️</span><p>Honor</p></div>
                    <div class="symbol-item"><span>⚓</span><p>Arrels</p></div>
                    <div class="symbol-item"><span>🐲</span><p>Llegenda</p></div>
                </div>

                <h3 style="margin-top:20px;">🛠️ MÈTODE DE CREACIÓ</h3>
                <div class="method-row">
                    <div class="method-card"><strong>IA / Canva</strong><br><small>Ràpid i net. Bo per a esborranys.</small></div>
                    <div class="method-card"><strong>Llapis i paper</strong><br><small>Foto i puja-la. Més personal.</small></div>
                </div>

                <p class="save-hint">💾 Ves al Press Kit complet (<strong>MATCH DAY</strong>) quan vulguis registrar-hi els colors i el símbol triat. Aquesta sessió només et demanarà triar el símbol aquí.</p>

                <div class="inline-input-row">
                    <label>SÍMBOL TRIAT:</label>
                    <div class="icon-picker" id="s3-icon-picker">
                        <button onclick="saveInlineIcon('🦁')">🦁</button>
                        <button onclick="saveInlineIcon('🦅')">🦅</button>
                        <button onclick="saveInlineIcon('🏰')">🏰</button>
                        <button onclick="saveInlineIcon('⚔️')">⚔️</button>
                        <button onclick="saveInlineIcon('⚓')">⚓</button>
                        <button onclick="saveInlineIcon('🐲')">🐲</button>
                    </div>
                    <div class="color-pick-row">
                        <label>COLOR A:</label><input type="color" id="s3-col-a" value="#ff3300" onchange="saveInlineColor('a', this.value)">
                        <label>COLOR B:</label><input type="color" id="s3-col-b" value="#000000" onchange="saveInlineColor('b', this.value)">
                    </div>
                </div>
            </div>
        `,
        quiz: [
            { q: "Quants colors dominants ha de tenir un escut?", options: ["Un sol", "Màxim 2 (+1 accent)", "Com més millor"], correct: 1 },
            { q: "Com ha de ser un bon escut?", options: ["Molt detallat de prop", "Reconeixible a 100 m", "Fet amb moltes tipografies"], correct: 1 },
            { q: "Què és el 'timbre visual'?", options: ["Una tipografia", "La personalitat reconeixible en 1 segon", "Un tipus de color"], correct: 1 }
        ]
    },

    // ---------- S4 ----------
    {
        id: "S4",
        title: "EL SEGELL II · NOM, LEMA I HISTÒRIA",
        desc: "La mitologia fundacional del teu club.",
        duration: "1h",
        pressKitPiece: "lore",
        hubGameKey: null,
        objectives: [
            "Decidir el nom definitiu del club",
            "Escriure el lema (war cry) en ≤ 6 paraules",
            "Generar 3 peces de relat fundacional",
            "📜 Peça Press Kit: NOM + LEMA + HISTÒRIA"
        ],
        briefing: `
            <h4>📜 INTEL · MITOLOGIA I MOTIU RECURRENT (LEITMOTIV)</h4>
            <p>Els clubs amb ànima tenen un <strong>relat fundacional</strong> clar: qui els va fundar, per què, contra qui, amb quin somni. Aquest relat funciona com un <strong>leitmotiv</strong> — una idea curta que es repeteix i dona caràcter a tot allò que fa el club.</p>
            <p><strong>Exemples de leitmotiv que ja coneixes:</strong> la marxa imperial de Darth Vader a <em>Star Wars</em> (quan sona, saps que és el dolent sense veure'l), o els 4 acords de <em>Jurassic Park</em> (quan sonen, saps que ve el dinosaure). Al futbol: quan sones "Barça Barça Barça", la gent sap exactament qui ets sense que ho diguis.</p>
            <p>Per al lema, la regla és brutal: <strong>≤ 6 paraules</strong>. Si no ho pots dir en 6, no és un lema, és un discurs.</p>

            <div class="sa-callout sa-notebook">
                <h4>📓 APUNTS MÍNIMS · COPIA AIXÒ A LA LIBRETA</h4>
                <ul class="notebook-list">
                    <li><span class="nb-term">Leitmotiv</span><span class="nb-def">Motiu musical o narratiu curt que es repeteix per identificar un personatge o idea. <em>Ex: marxa imperial = Darth Vader apareix</em></span></li>
                    <li><span class="nb-term">Relat fundacional</span><span class="nb-def">La historia d'origen d'un club: qui el va fundar + per què + contra qui. Dona ànima a tot allò que fa el club.</span></li>
                    <li><span class="nb-term">Lema (War Cry)</span><span class="nb-def">Frase de ≤6 paraules que resumeix l'essència del club. Ha de poder cridar-se. <em>Ex: "Mai caminaràs sol" (Liverpool)</em></span></li>
                    <li><span class="nb-term">Mitologia de club</span><span class="nb-def">La narrativa compartida (rivals, miracles, tradicions) que fa sentir els seguidors part d'una cosa més gran que el futbol.</span></li>
                </ul>
            </div>

            <div class="theory-tool">
                <h3>📝 GENERADOR DE RELAT</h3>
                <p>Omple aquests camps. Es guarden automàticament al teu Press Kit.</p>
                <div class="lore-form">
                    <label>NOM DEL CLUB</label>
                    <input type="text" id="s4-name" placeholder="Ex: Reial Badalona FC" maxlength="30" oninput="saveInlineLore('name', this.value)">

                    <label>LEMA (≤ 6 paraules)</label>
                    <input type="text" id="s4-motto" placeholder="Ex: Junts fins al final" maxlength="40" oninput="saveInlineLore('motto', this.value)">

                    <label>ORIGEN · Qui va fundar el club i per què?</label>
                    <textarea id="s4-origin" rows="2" placeholder="Ex: Un grup d'obrers del port..." oninput="saveInlineLore('origin', this.value)"></textarea>

                    <label>GUERRA SAGRADA · Quin és el rival històric?</label>
                    <textarea id="s4-rival" rows="2" placeholder="Ex: El club del barri veí..." oninput="saveInlineLore('rival', this.value)"></textarea>

                    <label>BARRI / CIUTAT (t'ho demanaré a S5 per al càntic)</label>
                    <input type="text" id="s4-barri" placeholder="Ex: La Salut" oninput="saveInlineLore('barri', this.value)">
                </div>
                <p class="save-hint">💾 Cadascun d'aquests camps alimenta directament la <strong>plantilla Mad Libs</strong> de la sessió 5. No ho perdis.</p>
            </div>
        `,
        quiz: [
            { q: "Quina longitud màxima té un bon lema?", options: ["≤ 6 paraules", "Una frase llarga explicativa", "Un paràgraf"], correct: 0 },
            { q: "Què és un leitmotiv?", options: ["Un instrument", "Una idea curta que es repeteix i dona caràcter", "Una nota final"], correct: 1 },
            { q: "Per què importa el relat fundacional?", options: ["Per ocupar espai al dossier", "Dona munició emocional al càntic", "És un requisit legal"], correct: 1 }
        ]
    },

    // ---------- S5 ----------
    {
        id: "S5",
        title: "LA FÀBRICA DE CÀNTICS",
        desc: "Escriu la lletra del teu himne. Sense folis en blanc.",
        duration: "1h",
        pressKitPiece: "lyrics",
        hubGameKey: "var_musical",
        objectives: [
            "Triar una melodia base (contrafactum)",
            "Omplir una plantilla Mad Libs amb dades del Press Kit",
            "Validar la lletra contra les 4 restriccions",
            "✍️ Peça Press Kit: LLETRA DEL CÀNTIC"
        ],
        briefing: `
            <h4>🥁 INTEL · COM ES FAN ELS CÀNTICOS REALS</h4>
            <p>Secret que ningú explica: <strong>quasi cap càntic de grada és original</strong>. Tots agafen una melodia coneguda i li canvien la lletra. Això es diu <strong>contrafactum</strong> i té 500 anys d'història (el feien ja al Renaixement).</p>
            <p>Avui faràs exactament això. No inventes la melodia — la <strong>reutilitzes</strong>. I la lletra no la crees del no-res — l'<strong>omples</strong> amb dades que ja tens del teu Press Kit.</p>

            <div class="sa-callout sa-notebook">
                <h4>📓 APUNTS MÍNIMS · COPIA AIXÒ A LA LIBRETA</h4>
                <ul class="notebook-list">
                    <li><span class="nb-term">Contrafactum</span><span class="nb-def">Posar lletra nova sobre una melodia ja existent. Tècnica de 500 anys (Renaixement → avui). <em>Ex: "Go West" dels Pet Shop Boys → càntic de "Vamos campeones"</em></span></li>
                    <li><span class="nb-term">Mad Libs</span><span class="nb-def">Plantilla amb forats ([NOM_CLUB], [BARRI]...) que s'omple automàticament amb les dades del teu Press Kit.</span></li>
                    <li><span class="nb-term">Restricció creativa</span><span class="nb-def">Regla que limita les opcions i elimina el bloqueig del foli en blanc. <em>Ex: "màxim 8 paraules per vers"</em></span></li>
                    <li><span class="nb-term">Rima AABB</span><span class="nb-def">Versos parells rimen entre si (1-2, 3-4). <em>vs</em> Rima ABAB: versos alterns (1-3, 2-4).</span></li>
                </ul>
            </div>

            <div class="sa-callout sa-antiblank">
                <h4>🧱 LES 4 MULETES ANTI-FOLI-EN-BLANC</h4>
                <ol>
                    <li><strong>Melodia base</strong> → tria 1 de 5 (pas 1 aquí sota)</li>
                    <li><strong>Plantilla Mad Libs</strong> → tria 1 de 3 i es reblira sola (pas 2)</li>
                    <li><strong>Banc de rimes</strong> → tens vocabulari servit (pas 3)</li>
                    <li><strong>Restriccions</strong> → 4 regles que has de complir (pas 4)</li>
                </ol>
                <p>Quan arribis al pas 4, ja tindràs el càntic escrit. No "crees" — <em>executes</em>.</p>
            </div>

            <div class="theory-tool">
                <h3>🎵 PAS 1 · MELODIA BASE (contrafactum)</h3>
                <div id="contrafactum-list" class="contrafactum-list">
                    <!-- JS INJECTA -->
                </div>

                <h3 style="margin-top:25px;">📐 PAS 2 · PLANTILLA</h3>
                <div id="madlibs-templates" class="madlibs-templates">
                    <!-- JS INJECTA -->
                </div>

                <h3 style="margin-top:25px;">📚 PAS 3 · BANC DE RIMES (consulta quan t'encallis)</h3>
                <div id="rhyme-bank" class="rhyme-bank">
                    <!-- JS INJECTA -->
                </div>

                <h3 style="margin-top:25px;">✅ PAS 4 · REVISIÓ FINAL</h3>
                <textarea id="lyrics-final" class="lyrics-final" rows="6" placeholder="Aquí apareixerà la teva lletra generada. Pots editar-la abans de lliurar-la." oninput="saveInlineLyrics(this.value)"></textarea>
                <div id="restrictions-check" class="restrictions-check">
                    <!-- JS INJECTA checklist -->
                </div>

                <p class="save-hint">💾 Quan passis totes 4 restriccions, lliura la peça i passa a la sessió 6 (BandLab Beat).</p>
            </div>
        `,
        quiz: [
            { q: "Què és un contrafactum?", options: ["Un himne nou de zero", "Una lletra nova sobre una melodia coneguda", "Un tipus de percussió"], correct: 1 },
            { q: "Per què funcionen les restriccions creatives?", options: ["Redueixen opcions i maten el bloqueig", "Fan la feina més difícil", "És un capritx docent"], correct: 0 },
            { q: "D'on surten les dades per omplir la plantilla?", options: ["Te les inventes ara", "Del Press Kit que has fet a S3-S4", "Del company del costat"], correct: 1 }
        ]
    },

    // ---------- S6 ----------
    {
        id: "S6",
        title: "BANDLAB · EL BEAT",
        desc: "Converteix el teu ritme en un beat produït.",
        duration: "1h (intro + producció a BandLab)",
        pressKitPiece: "bandlab_beat",
        hubGameKey: null,
        objectives: [
            "Obrir un projecte nou a BandLab",
            "Replicar el patró ostinato de S1 amb la Drum Machine",
            "Exportar i enganxar l'enllaç al Press Kit",
            "🎛️ Peça Press Kit: BEAT BANDLAB"
        ],
        briefing: `
            <h4>🎛️ INTEL · DE L'OSTINATO AL BEAT PRODUÏT</h4>
            <p>A S1 vas crear un patró ostinato. A BandLab el reproduiràs amb sons de <strong>drum machine</strong> reals: bombo, caixa, charles i clap. Mateix patró, més cos.</p>
            <p>Regla pràctica: <strong>120 BPM</strong> és el tempo de marxa universal. Qualsevol cosa entre 100 i 130 funciona per a grada. No passis mai de 140 — la gent no pot picar tan ràpid.</p>

            <div class="sa-callout sa-notebook">
                <h4>📓 APUNTS MÍNIMS · COPIA AIXÒ A LA LIBRETA</h4>
                <ul class="notebook-list">
                    <li><span class="nb-term">Drum machine</span><span class="nb-def">Instrument electrònic (o programa) que simula percussió de forma programable. <em>Ex: Beat Maker de BandLab</em></span></li>
                    <li><span class="nb-term">Passos / Steps</span><span class="nb-def">Cada casella de la graella rítmica = un temps de la divisió del compàs. Activar = so; desactivar = silenci.</span></li>
                    <li><span class="nb-term">Tempo de grada</span><span class="nb-def">Entre 100-130 BPM. 120 BPM = tempo de marxa (el més universal). Per sobre de 140 BPM la gent no pot seguir el ritme picant de mans.</span></li>
                    <li><span class="nb-term">BandLab</span><span class="nb-def">Estudi de gravació online i gratuït. Permet crear beats, gravar veu i compartir amb un enllaç públic.</span></li>
                </ul>
            </div>

            <div class="theory-tool">
                <h3>📋 PASSOS A BANDLAB</h3>
                <ol class="step-list">
                    <li>Obre <a href="https://www.bandlab.com/" target="_blank"><strong>bandlab.com</strong></a> i crea un projecte nou ("Beat Maker").</li>
                    <li>Fixa el tempo a <strong>120 BPM</strong>.</li>
                    <li>Replica el patró que vas fer a S1 (bombo als passos 1 i 3, clap als passos 2 i 4).</li>
                    <li>Afegeix 1 capa més (charles o percussió secundària) per donar-li vida.</li>
                    <li>Exporta o copia l'<strong>enllaç públic</strong> del projecte.</li>
                </ol>

                <h3 style="margin-top:20px;">🔗 ENLLAÇ DEL TEU BEAT</h3>
                <input type="text" id="s6-link" class="link-input" placeholder="https://www.bandlab.com/revision/..." oninput="saveInlineLink('bandlab_beat', this.value)">
                <p class="save-hint">💾 Enganxa aquí l'enllaç del teu beat. Es desarà com la peça 5 del Press Kit.</p>
            </div>
        `,
        quiz: [
            { q: "A quin tempo funciona millor una grada?", options: ["60 BPM", "120 BPM (tempo de marxa)", "180 BPM"], correct: 1 },
            { q: "Per què el mateix patró de S1 serveix a BandLab?", options: ["Perquè la web i BandLab són el mateix", "Perquè l'ostinato és agnòstic de les eines", "Per casualitat"], correct: 1 }
        ]
    },

    // ---------- S7 ----------
    {
        id: "S7",
        title: "LA VEU DE L'ESTADI",
        desc: "Famílies instrumentals, freqüència de tall i 'Lo-lo-lo'.",
        duration: "1h",
        pressKitPiece: null,
        hubGameKey: null,
        objectives: [
            "Entendre per què certs instruments 'tallen' el soroll",
            "Saber per què el 'Lo-lo-lo' funciona universalment",
            "Preparar la gravació de veus de S8",
            "Fer una micro-prova de capes vocals"
        ],
        briefing: `
            <h4>🎺 INTEL · FREQÜÈNCIA DE TALL</h4>
            <p>Per què trompetes i no flautes a un estadi? Per la <strong>freqüència de tall</strong>. Cada instrument ocupa una franja de freqüències (Hz = vibracions per segon). Quan hi ha molt soroll ambient (50.000 persones cridant), els sons greus s'ofeguen primer. Els aguts es colen per damunt.</p>
            <ul>
                <li><strong>Bombos i graves</strong>: 40-100 Hz. No els <em>sents</em> — els <em>notes al pit</em>. Com als cinemes quan hi ha una explosió.</li>
                <li><strong>Veus humanes masculines</strong>: 100-400 Hz.</li>
                <li><strong>Veus femenines / infantils</strong>: 200-800 Hz.</li>
                <li><strong>Trompetes i brillantor</strong>: 400-2000 Hz. L'orella humana és <em>especialment sensible</em> aquí. Per això les trompetes tallen el soroll de la gent com un ganivet.</li>
            </ul>
            <p>📱 <strong>Prova-ho ara:</strong> posa el volum alt i tapa les orelles amb els palmells. El que queda és el grave (el bombo). Això és el que arriba al pit a l'estadi.</p>

            <h4>🗣️ PER QUÈ "LO-LO-LO"</h4>
            <p>El "Lo-lo-lo" no és mandra. És <strong>fonètica universal</strong>:</p>
            <ul>
                <li>La consonant <strong>L</strong> és fàcil per a tothom (no té oclusiva dura).</li>
                <li>La vocal <strong>O</strong> és oberta i sonora.</li>
                <li>No requereix conèixer l'idioma. Un turista holandès canta igual que un del barri.</li>
            </ul>
            <p>Resultat: <strong>100% de participació garantida</strong> a la grada.</p>

            <div class="sa-callout sa-notebook">
                <h4>📓 APUNTS MÍNIMS · COPIA AIXÒ A LA LIBRETA</h4>
                <ul class="notebook-list">
                    <li><span class="nb-term">Hz (Hertz)</span><span class="nb-def">Mesura de freqüència = vibracions per segon. Com més Hz, més agut el so.</span></li>
                    <li><span class="nb-term">Registres d'estadi</span><span class="nb-def">Bombo: 40–100 Hz (nota al pit) · Veus: 100–800 Hz · Trompetes: 400–2.000 Hz (tallen el soroll)</span></li>
                    <li><span class="nb-term">Freqüència de tall</span><span class="nb-def">La franja on un instrument "talla" el soroll ambient i es fa sentir per sobre de tot. <em>Trompetes tallen a 400-2000 Hz</em></span></li>
                    <li><span class="nb-term">Lo-lo-lo</span><span class="nb-def">Fonètica universal: "L" és la consonant més fàcil d'articular, "O" és oberta i sonora. Cap idioma requerit = 100% participació.</span></li>
                </ul>
            </div>

            <div class="theory-tool">
                <h3>🎤 MICRO-PROVA · 10 minuts a l'aula</h3>
                <p>A classe, en grup: 4 persones fan "Lo-lo-lo" en 4 alçades diferents (greu, mig-greu, mig, agut). Escolteu com es crea una <strong>polifonia espontània</strong>. Si gravés això a BandLab amb 4 pistes separades, seria una base coral llesta.</p>
                <p class="save-hint">📝 Aquesta sessió no genera peça. És la preparació mental per gravar a S8.</p>
            </div>
        `,
        quiz: [
            { q: "Per què el 'Lo-lo-lo' és universal?", options: ["És simple fonèticament i sense idioma", "Perquè sona bé", "Perquè és curt"], correct: 0 },
            { q: "En quina franja tallen les trompetes?", options: ["40-100 Hz", "400-2000 Hz", "5000-10000 Hz"], correct: 1 },
            { q: "Els bombos es senten sobretot...", options: ["A l'orella", "Al pit (com a pressió)", "Als peus"], correct: 1 }
        ]
    },

    // ---------- S8 ----------
    {
        id: "S8",
        title: "BANDLAB · LA VEU",
        desc: "Grava el teu himne complet: beat + lletra + Lo-lo-lo.",
        duration: "1h (intro + gravació a BandLab)",
        pressKitPiece: "bandlab_final",
        hubGameKey: "press",
        objectives: [
            "Obrir el projecte BandLab de S6",
            "Gravar la lletra de S5 sobre el beat",
            "Afegir una capa de Lo-lo-lo",
            "🎤 Peça Press Kit: HIMNE FINAL BANDLAB"
        ],
        briefing: `
            <h4>🎙️ INTEL · CAPES DE VEU</h4>
            <p>Un himne de grada mai és una sola veu. Sempre hi ha capes: <strong>veu principal</strong> (lletra) + <strong>cor</strong> (Lo-lo-lo). Això imita l'efecte multitud.</p>
            <p>A BandLab ho faràs amb <strong>2 pistes separades</strong>:</p>
            <ol>
                <li><strong>Pista 1</strong>: tu cantant/recitant la lletra (la de S5).</li>
                <li><strong>Pista 2</strong>: tu (o diverses persones) fent "Lo-lo-lo". Dóbla la pista per simular 4 veus.</li>
            </ol>

            <div class="sa-callout sa-notebook">
                <h4>📓 APUNTS MÍNIMS · COPIA AIXÒ A LA LIBRETA</h4>
                <ul class="notebook-list">
                    <li><span class="nb-term">Pistes (Tracks)</span><span class="nb-def">Cada capa de so independent en un projecte musical. Beat + veu principal + cor = mínim 3 pistes.</span></li>
                    <li><span class="nb-term">Doblatge vocal</span><span class="nb-def">Gravar la mateixa melodia dues o més vegades i superposar-les. El resultat sona com si cantés més gent.</span></li>
                    <li><span class="nb-term">Mix (Mescla)</span><span class="nb-def">Equilibri de volums entre pistes. Fórmula de grada: Beat 60% · Veu principal 100% · Cor 70%.</span></li>
                    <li><span class="nb-term">Durada vàlida</span><span class="nb-def">El himne ha de durar entre 20 i 60 segons (rúbrica de la SA). Massa curt = no arrenca; massa llarg = la gent el perd.</span></li>
                </ul>
            </div>

            <div class="theory-tool">
                <h3>📋 PASSOS A BANDLAB</h3>
                <ol class="step-list">
                    <li>Obre el projecte de S6 (ja té el beat).</li>
                    <li>Afegeix pista de veu amb el micro del Chromebook.</li>
                    <li>Grava la lletra (pots llegir-la del Press Kit).</li>
                    <li>Afegeix pista 2 i grava "Lo-lo-lo" al ritme del beat.</li>
                    <li>Mescla volums: <strong>beat 60% · veu 100% · cor 70%</strong>.</li>
                    <li>Comprova que dura entre 20 i 60 s (rúbrica).</li>
                    <li>Copia l'enllaç final.</li>
                </ol>

                <h3 style="margin-top:20px;">🔗 ENLLAÇ DEL HIMNE FINAL</h3>
                <input type="text" id="s8-link" class="link-input" placeholder="https://www.bandlab.com/revision/..." oninput="saveInlineLink('bandlab_final', this.value)">
                <p class="save-hint">💾 Aquest és el penúltim pas. Lliura la peça quan l'enllaç estigui viu.</p>
            </div>
        `,
        quiz: [
            { q: "Quantes pistes de veu a BandLab, mínim?", options: ["1", "2 (lletra + Lo-lo-lo)", "5"], correct: 1 },
            { q: "Durada vàlida del himne segons rúbrica?", options: ["10 s", "Entre 20 i 60 s", "Més de 2 min"], correct: 1 }
        ]
    },

    // ---------- S9 ----------
    {
        id: "S9",
        title: "FAKE O NO · VERIFICACIÓ",
        desc: "Repàs audiovisual de tot el tema. ¿Distingeixes el veritable del fals?",
        duration: "1h",
        pressKitPiece: null,
        hubGameKey: "fake_o_no",
        objectives: [
            "Passar el joc 'Fake o No' sencer",
            "Detectar referents visuals i sonors de tot el tema",
            "Revisar el propi Press Kit abans del Match Day",
            "Preparar mentalment la presentació final"
        ],
        briefing: `
            <h4>🧪 INTEL · L'OÏDA ENTRENADA</h4>
            <p>Has passat 8 sessions acumulant coneixement. Ara toca comprovar que reconeixes allò autèntic. El joc <strong>Fake o No?</strong> et passa 5 parelles de vídeos (bombo, bufanda, escut, Champions, megàfon) i has de decidir quin és real i quin és fake.</p>
            <p>Si fallaràs algun, tornes al briefing de la sessió corresponent. No és càstig — és afinar l'oïda.</p>

            <div class="sa-callout sa-notebook">
                <h4>📓 RESUM DE TOTA LA SA · ELS 8 CONCEPTES CLAU</h4>
                <ul class="notebook-list">
                    <li><span class="nb-term">Ostinato</span><span class="nb-def">Patró rítmic curt que es repeteix. Motor de qualsevol himne de grada. <em>Ex: PUM-PUM-CLAP</em></span></li>
                    <li><span class="nb-term">BPM · Tempo</span><span class="nb-def">Velocitat del ritme en Beats Per Minut. Tempo ideal de grada: 100-130 BPM.</span></li>
                    <li><span class="nb-term">Cadència V-I</span><span class="nb-def">Resolució de tensió → so de triomf. Base del so barroc de l'himne de la Champions.</span></li>
                    <li><span class="nb-term">Timbre visual</span><span class="nb-def">Reconeixibilitat d'un logotip en 1 segon. Regla: 2 colors + 1 símbol clar.</span></li>
                    <li><span class="nb-term">Contrafactum</span><span class="nb-def">Lletra nova sobre melodia coneguda. El mètode real de tots els càntics de grada.</span></li>
                    <li><span class="nb-term">Freqüència (Hz)</span><span class="nb-def">Vibracions per segon. Bombo: 40-100 Hz (pit). Trompetes: 400-2.000 Hz (tallen el soroll).</span></li>
                    <li><span class="nb-term">Lo-lo-lo</span><span class="nb-def">Fonètica universal = 100% participació garantida a la grada.</span></li>
                    <li><span class="nb-term">Press Kit</span><span class="nb-def">Document d'identitat complet del club: escut + lema + historia + beat + himne.</span></li>
                </ul>
            </div>

            <div class="theory-tool">
                <h3>🎮 ACCÉS AL JOC</h3>
                <p>Prem el botó. El joc s'obre en una nova finestra. Quan acabis, torna aquí i marca el check.</p>
                <button class="btn-glitch" onclick="openLink('fake_o_no')">🚀 OBRIR FAKE O NO?</button>

                <h3 style="margin-top:25px;">📋 CHECKLIST FINAL DEL PRESS KIT</h3>
                <p>Comprova que tens les 6 peces llestes. Si falta alguna, torna a la sessió corresponent.</p>
                <div id="pre-matchday-check" class="pre-matchday-check">
                    <!-- JS INJECTA estat de les 6 peces -->
                </div>
                <p class="save-hint">📝 Aquesta sessió no genera peça pròpia — valida les 6 existents.</p>
            </div>
        `,
        quiz: [
            { q: "Quin és l'objectiu de Fake o No?", options: ["Afinar el reconeixement audiovisual", "Guanyar punts", "Perdre el temps"], correct: 0 },
            { q: "Si no tens alguna peça del Press Kit, què has de fer?", options: ["Passar de tot", "Tornar a la sessió i completar-la", "Inventar-te-la al Match Day"], correct: 1 }
        ]
    },

    // ---------- S10 ----------
    {
        id: "S10",
        title: "MATCH DAY · ESTRENA",
        desc: "Presentació pública del Press Kit complet.",
        duration: "1h",
        pressKitPiece: null,
        hubGameKey: null,
        objectives: [
            "Obrir el Press Kit consolidat (stadium.html)",
            "Presentar el club davant la classe",
            "Reproduir el himne final",
            "🏆 OBJECTIU FINAL: ENTREGA DEL PRESS KIT"
        ],
        briefing: `
            <h4>🏟️ INTEL · ACÚSTICA I REVERBERACIÓ</h4>
            <p>Un estadi no és una sala de concerts. La reverberació natural crea un mur sonor que triga a morir — el que anomenem <strong>efecte boira de so</strong>. Això és el que fa que els himnes semblin més grans del que són.</p>
            <p>Avui toca presentar. Cada alumne/grup obre el seu Press Kit a <strong>stadium.html</strong>, el projecta, i reprodueix el himne de BandLab. La classe aplaudeix i cada club queda fundat oficialment.</p>

            <div class="sa-callout sa-notebook">
                <h4>📓 APUNTS MÍNIMS · COPIA AIXÒ A LA LIBRETA</h4>
                <ul class="notebook-list">
                    <li><span class="nb-term">Reverberació</span><span class="nb-def">El so rebota a les parets i tarda a desaparèixer. A un estadi pot durar 2-4 segons → crea un "eco" natural que amplia el so.</span></li>
                    <li><span class="nb-term">Efecte boira de so</span><span class="nb-def">La superposició de sons directes + sons reverberats → l'himne sona més massiu en directe que en gravació.</span></li>
                    <li><span class="nb-term">Press Kit</span><span class="nb-def">Document professional d'identitat d'un club esportiu. Conté: escut, colors, lema, historia, equipacions i himne.</span></li>
                    <li><span class="nb-term">Acta de fundació</span><span class="nb-def">El document final que "oficialitza" la creació d'un club. El vostre Press Kit és la vostra acta de fundació.</span></li>
                </ul>
            </div>

            <div class="theory-tool">
                <h3>🏆 OBRE EL PRESS KIT</h3>
                <p>Prem el botó per anar a l'editor final. Allà pots revisar i completar les dades que vulguis abans de generar l'acta de fundació.</p>
                <button class="btn-glitch" onclick="window.location.href='stadium.html'">⚽ OBRIR STADIUM GENERATOR</button>
            </div>
        `,
        quiz: [],
        gameType: "stadium_link"
    }
];

// =============================================================
// VAR QUESTIONS — banc per al repàs del joc VAR Musical.
// =============================================================
const VAR_QUESTIONS = [
    // S1 · Ritme & Ostinato
    { t: "L'ostinato és un patró rítmic que es repeteix.", v: true },
    { t: "El 'pum-pum-clap' de Queen és un exemple d'ostinato.", v: true },
    { t: "La psicoacústica estudia com el so ens influeix emocionalment.", v: true },
    { t: "L'instint de ramat fa que les grades se sincronitzin soles.", v: true },
    { t: "BPM vol dir 'Bombos Per Minut'.", v: false },
    // S2 · Barroc & Himnes
    { t: "L'himne de la Champions té origen en Händel (Barroc).", v: true },
    { t: "Una cadència V-I és una resolució cap a l'acord estable.", v: true },
    { t: "Les trompetes naturals no tenen pistons.", v: true },
    { t: "El Barroc és música del segle XX.", v: false },
    // S3-S4 · Identitat
    { t: "Un bon escut és reconeixible a 100 metres de distància.", v: true },
    { t: "Un lema ha de tenir com a màxim 6 paraules.", v: true },
    { t: "L'àliga sol simbolitzar llibertat i visió.", v: true },
    { t: "Un club pot tenir 10 colors dominants sense problema.", v: false },
    // S5 · Contrafactum
    { t: "Contrafactum vol dir crear una melodia totalment nova.", v: false },
    { t: "Reutilitzar una melodia coneguda és una tradició de fa 500 anys.", v: true },
    { t: "Les restriccions creatives ajuden a superar el folio en blanc.", v: true },
    // S6-S8 · Producció
    { t: "120 BPM és el tempo de marxa universal per a grada.", v: true },
    { t: "Un himne ha de tenir com a mínim 2 pistes de veu (lletra + cor).", v: true },
    { t: "Els bombos es noten sobretot al pit, no a l'orella.", v: true },
    { t: "El 'Lo-lo-lo' trenca la barrera de l'idioma.", v: true },
    // S9-S10 · Press Kit
    { t: "El Press Kit és l'acta de fundació del club.", v: true },
    { t: "Un himne vàlid ha de durar entre 20 i 60 segons.", v: true },
    { t: "L'efecte boira de so és la reverberació llarga d'un estadi.", v: true }
];

// =============================================================
// MENTOR DATA — diàleg del Cap de Grada.
// =============================================================
const MENTOR_DATA = {
    expertName: "CAP DE GRADA",
    greeting: "Ei! Aquí no volem turistes. Vens a aprendre a fer un himne que duri o només a mirar?",
    nodes: [
        {
            id: "start",
            text: "Què és el més important a la grada?",
            options: [
                { text: "Tenir la veu més bonica", next: "fail_voice" },
                { text: "Ritme compartit i actitud", next: "q2" }
            ]
        },
        {
            id: "fail_voice",
            text: "No som a l'òpera. A la grada crides i t'hi deixes la gola. Torna-hi.",
            options: [{ text: "D'acord", next: "start" }]
        },
        {
            id: "q2",
            text: "Com ha de ser una cançó per a 50.000 persones?",
            options: [
                { text: "Simple i repetitiva", next: "q3" },
                { text: "Llarga i complexa", next: "fail_complex" }
            ]
        },
        {
            id: "fail_complex",
            text: "Si la gent no la pot memoritzar en 10 segons, no funciona. Comença de nou.",
            options: [{ text: "D'acord", next: "start" }]
        },
        {
            id: "q3",
            text: "D'on surten les paraules del teu càntic?",
            options: [
                { text: "Me les invento ara", next: "fail_blank" },
                { text: "Del meu Press Kit (barri, lema, símbol)", next: "win" }
            ]
        },
        {
            id: "fail_blank",
            text: "Aquí és on cauen tots. Si parteixes de zero, no acabes. Usa el teu Press Kit.",
            options: [{ text: "Ara ho entenc", next: "q3" }]
        },
        {
            id: "win",
            text: "Ara parles com un de casa. Benvingut a la grada.",
            options: [{ text: "Som-hi!", next: "close" }]
        }
    ]
};
