// ============================================================================
// config.js — NIT DE DERBI · aventura_examen de "Música i Esport".
// Repàs-examen narratiu de tota la teoria de la SA (La banda sonora de l'estadi).
// L'alumne, DIRECTOR/A DE SO del club, prepara la nit del derbi: cada prova
// revela un dígit del CODI DE MEGAFONIA que dispara l'himne a la sortida.
// Mecànica MIXTA: trivia + choice. NO toca engine.js / puzzles.js.
// ============================================================================
'use strict';

/* ── Assets Higgsfield (Fase 2 · dirección estadi de nit) ── */
const img = (f) => `<img src="${f}" alt="" style="width:100%;height:auto">`;

const AV_SPEAKER = img('narrator.png');    // El Speaker · la veu de l'estadi
const AV_DJRIVAL = img('npc_djrival.png'); // DJ RIVAL · el so de l'equip visitant

const CAS = {
  id: 'aventura_examen_sports', prefix: 'SP',
  title: 'Nit de Derbi',
  flag: '🏟️ AULATECH · LA BANDA SONORA DE L\'ESTADI · NIT DE DERBI 🏟️',
  emblem: '<img class="emb" src="emblem.svg" alt="">',
  tagline: '<b class="land-subtitle">Música i Esport · el repàs jugable de la SA</b>"Estadi ple, nit de derbi. Ets el director/a de so del club i, si l\'himne no sona perfecte a la sortida dels equips, la grada no s\'encén. Tota la teva feina es decideix aquesta nit."',
  credit: 'Vuit proves de so d\'estadi. Cada prova superada revela un dígit del codi de megafonia. Cada equip, un codi únic.',
  startLabel: '▶ Saltar a l\'estadi',
  digitLabel: 'Dígit del codi de megafonia',
  narratorName: 'El Speaker',
  narratorAvatar: AV_SPEAKER,
  freezeIcon: '📣', freezeTitle: 'Micròfon obert',
  freezeMsg: 'La megafonia s\'acobla uns segons. Respira, ajusta el nivell i torna-ho a provar: un bon director de so no s\'atabala mai.',

  intro: [
    'Bona nit a tothom i benvinguts al derbi! Sóc El Speaker, la veu d\'aquest estadi.',
    'Aquesta nit el so el manes tu: ets el director/a de so del club.',
    'Si vols que la grada canti com una sola veu, hauràs de dominar-ho tot: la psicoacústica, l\'himne, la identitat, els càntics i la producció.',
    'Vuit proves. Cada encert em dona un dígit del codi de megafonia que dispara l\'himne.',
    'Salta a la gespa. L\'estadi és teu!'
  ],
  victory: [
    'CODI CORRECTE! La megafonia s\'obre i l\'himne ressona a tot l\'estadi!',
    'Has convertit una graderia de desconeguts en un sol cor: has entès per què la música mou masses.',
    'Aixeca el cap: aquesta nit, la banda sonora de l\'estadi porta el teu nom. Imprimeix la teva acreditació!'
  ],
  finalTitle: 'El Codi de Megafonia',
  finalPrompt: 'Tens els vuit dígits de la nit. Introdueix el codi complet per disparar l\'himne a la sortida dels equips.',
  victoryTitle: '🏟️ Estadi Encès · Himne Disparat',

  trials: [
    // ── 1 · CHOICE — arribada a l'estadi ──────────────────────────────────
    { unit: 'Prova', title: 'Vestidor de so · Comença la nit',
      narr: 'Falten hores per al derbi. A la cabina de so, els nivells encara estan a zero i la grada arriba buida.',
      type: 'choice', data: {
        text: 'Com prepares la nit?',
        hint: 'No hi ha resposta dolenta: el teu estil de director/a de so et defineix.',
        options: [
          { label: '🎚️ Amb precisió: revisar cada pista i cada nivell', memory: 'Vas preparar la nit amb precisió: cada pista revisada abans del xiulet.' },
          { label: '🔥 Amb energia: pensar en com encendre la grada', memory: 'Vas prioritzar l\'emoció: pensar primer en com encendre la graderia.' },
          { label: '👂 Amb oïda: escoltar l\'estadi buit i imaginar-lo ple', memory: 'Vas confiar en la teva oïda per imaginar l\'estadi ple des del silenci.' }
        ] } },

    // ── 2 · TRIVIA — S1 Psicoacústica i ostinato ──────────────────────────
    { unit: 'Prova', title: 'El batec de la grada',
      narr: 'Primer, la ciència: per què un ritme fa que milers de persones es moguin alhora.',
      bridge: [
        'Comencem pel batec de la grada.',
        'Un ostinato (patró curt que es repeteix) + un BPM estable fan que el cervell s\'hi sincronitzi: és la psicoacústica en acció.'
      ],
      type: 'trivia', data: { questions: [
        { q: 'Què és un ostinato?',
          options: ['Un patró rítmic curt que es repeteix sense parar (PUM-PUM)', 'Un canvi de piano a forte', 'Una escala de 5 notes', 'Un acord final'],
          answer: 'Un patró rítmic curt que es repeteix sense parar (PUM-PUM)' },
        { q: 'Què estudia la psicoacústica?',
          options: ['Com el so afecta el cervell i el comportament', 'La forma dels estadis', 'Les regles del futbol', 'Els colors dels escuts'],
          answer: 'Com el so afecta el cervell i el comportament' },
        { q: 'A quants BPM batega, aproximadament, el cor humà en repòs?',
          options: ['Uns 70 BPM', '140 BPM', '200 BPM', '40 BPM'],
          answer: 'Uns 70 BPM' },
        { q: 'Quan el cervell detecta un BPM estable, la gent…',
          options: ["S'uneix al ritme (sincronia de fase)", 'Deixa de cantar', 'Es cansa de seguida', 'Perd el ritme'],
          answer: "S'uneix al ritme (sincronia de fase)" }
      ] } },

    // ── 3 · TRIVIA — S2 L'himne barroc ────────────────────────────────────
    { unit: 'Prova', title: 'Naix una llegenda · L\'himne',
      narr: 'A la sortida dels equips ha de sonar un himne que posi la pell de gallina. La recepta ve del barroc.',
      bridge: [
        'L\'himne de la Champions imita l\'estil barroc (1600–1750): brillant, solemne i molt expressiu.',
        'Les seves armes: la cadència V-I que resol, el contrast dinàmic i les trompetes que tallen el soroll.'
      ],
      type: 'trivia', data: { questions: [
        { q: 'Quin estil musical imita l\'himne de la Champions?',
          options: ['El barroc (1600–1750), brillant i solemne', 'El romàntic', "L'electrònica", 'El medieval'],
          answer: 'El barroc (1600–1750), brillant i solemne' },
        { q: 'Per a què serveix la cadència V-I?',
          options: ["Resoldre la tensió: l'oïda la percep com un final", 'Començar una cançó', 'Pujar el volum', 'Canviar de to constantment'],
          answer: "Resoldre la tensió: l'oïda la percep com un final" },
        { q: 'Un contrast dinàmic és…',
          options: ['Un canvi brusc de piano (suau) a forte (fort)', 'Repetir sempre la mateixa nota', 'Un patró de percussió', 'Un tipus de rima'],
          answer: 'Un canvi brusc de piano (suau) a forte (fort)' },
        { q: 'Per què les trompetes naturals funcionen tan bé en un himne d\'estadi?',
          options: ['Fan un so brillant i penetrant que talla el soroll de la multitud', 'Sonen molt fluix', 'Fan un so greu i fosc', 'No es poden afinar'],
          answer: 'Fan un so brillant i penetrant que talla el soroll de la multitud' }
      ] } },

    // ── 4 · TRIVIA — S3 Identitat del club (NPC Speaker) ──────────────────
    { unit: 'Prova', title: 'La identitat del club',
      narr: 'Un club és un escut, uns colors i un relat. Tot ha de dir qui sou en un segon.',
      type: 'trivia', data: { questions: [
        { q: 'Què diu la «regla dels 2 colors» d\'un escut?',
          options: ['Màxim 2 colors dominants + 1 accent opcional', 'Com més colors, millor', 'Sempre blanc i negre', 'Un sol color per sempre'],
          answer: 'Màxim 2 colors dominants + 1 accent opcional' },
        { q: 'Un bon escut ha de ser…',
          options: ['Reconeixible en 1 segon, amb un símbol únic dominant', 'Ple de detalls petits', 'Igual per a tots els clubs', 'Sense cap símbol'],
          answer: 'Reconeixible en 1 segon, amb un símbol únic dominant' },
        { q: 'Un leitmotiv és…',
          options: ['Un motiu curt que es repeteix per identificar algú (com la marxa imperial)', 'Un canvi de tempo', "Un color de l'escut", 'Una rima'],
          answer: 'Un motiu curt que es repeteix per identificar algú (com la marxa imperial)' },
        { q: 'El relat fundacional d\'un club respon a…',
          options: ['Qui + per què + contra qui', "Quant costa l'entrada", 'El nom del president', "El resultat d'ahir"],
          answer: 'Qui + per què + contra qui' }
      ] },
      npc: { name: 'El Speaker', avatar: AV_SPEAKER, lines: [
        'Escolta bé, director/a: la grada s\'enamora d\'un club abans de sentir-lo jugar.',
        'Un escut nítid, dos colors i un bon relat fan més que mil victòries.',
        'Si la identitat és clara, el càntic surt sol. Endavant!'
      ] } },

    // ── 5 · CHOICE — decisió d'identitat ──────────────────────────────────
    { unit: 'Prova', title: 'Sala de trofeus · Forja la llegenda',
      narr: 'El club necessita ànima. Tens a les mans com es contarà la seva història.',
      type: 'choice', data: {
        text: 'Sobre què construeixes la identitat del club?',
        hint: 'Cada camí és vàlid: defineix el caràcter del club.',
        options: [
          { label: '🛡️ L\'escut i els colors: reconeixibles en 1 segon', memory: 'Vas construir la identitat sobre un escut nítid: reconeixible a l\'instant.' },
          { label: '📖 El relat fundacional: qui, per què i contra qui', memory: 'Vas construir la identitat sobre un bon relat: el club amb ànima.' },
          { label: '📣 El lema: un crit de ≤ 6 paraules per a tothom', memory: 'Vas construir la identitat sobre un lema curt: fàcil de cridar a la grada.' }
        ] } },

    // ── 6 · TRIVIA — S4 La fàbrica de càntics ─────────────────────────────
    { unit: 'Prova', title: 'La fàbrica de càntics',
      narr: 'Un càntic no s\'improvisa: es fabrica amb trucs de segles.',
      bridge: [
        'El truc mestre és el contrafactum: lletra nova sobre una melodia que tothom ja sap.',
        'I la restricció creativa (una plantilla, una rima fixa) elimina el bloqueig del foli en blanc.'
      ],
      type: 'trivia', data: { questions: [
        { q: 'En què consisteix el «contrafactum»?',
          options: ['Posar lletra nova sobre una melodia ja existent', 'Inventar una melodia totalment nova', 'Canviar el tempo', 'Traduir una cançó'],
          answer: 'Posar lletra nova sobre una melodia ja existent' },
        { q: 'Per a què serveix una restricció creativa (una regla que limita)?',
          options: ['Eliminar el bloqueig del foli en blanc', 'Complicar-ho tot', 'Prohibir cantar', 'Fer la cançó infinita'],
          answer: 'Eliminar el bloqueig del foli en blanc' },
        { q: 'En una rima AABB, quins versos rimen?',
          options: ['Els consecutius (1-2, 3-4)', "L'1 amb el 3 i el 2 amb el 4", 'Cap vers rima', 'Tots rimen amb tots'],
          answer: 'Els consecutius (1-2, 3-4)' },
        { q: 'Un bon lema (war cry) de club ha de tenir…',
          options: ['≤ 6 paraules, fàcil de cridar', 'Mínim 20 paraules', 'Una rima impossible', 'Cap paraula'],
          answer: '≤ 6 paraules, fàcil de cridar' }
      ] } },

    // ── 7 · TRIVIA — S5 La veu de l'estadi ────────────────────────────────
    { unit: 'Prova', title: 'La veu de l\'estadi',
      narr: 'Per què un «Lo-lo-lo» el canta igual un aficionat de Tòquio que un del barri?',
      bridge: [
        'La clau és la fonètica: sons oberts i fàcils que no tenen idioma.',
        'La consonant L flueix sense esforç i la vocal O projecta la veu: per això el «Lo-lo-lo» triomfa a tot el món.'
      ],
      type: 'trivia', data: { questions: [
        { q: 'Per què el «Lo-lo-lo» funciona a qualsevol estadi del món?',
          options: ['No té idioma: tothom el pot cantar igual', 'Només el saben els locals', 'És molt difícil de cantar', 'Necessita una partitura'],
          answer: 'No té idioma: tothom el pot cantar igual' },
        { q: 'Per què la consonant «L» és ideal per a un càntic?',
          options: ['És fàcil per a tothom: no té oclusiva dura i flueix', 'És molt aguda', 'Costa molt de pronunciar', 'Només funciona en anglès'],
          answer: 'És fàcil per a tothom: no té oclusiva dura i flueix' },
        { q: 'Més Hz (Hertz) vol dir un so…',
          options: ['Més agut', 'Més greu', 'Més fluix', 'Més llarg'],
          answer: 'Més agut' },
        { q: 'La «freqüència de tall» és…',
          options: ["La franja on un instrument es fa sentir per sobre del soroll ambient", 'El volum màxim', 'El final de la cançó', 'El nombre de pistes'],
          answer: "La franja on un instrument es fa sentir per sobre del soroll ambient" }
      ] } },

    // ── 8 · TRIVIA final — Producció (NPC DJ RIVAL) ───────────────────────
    { unit: 'Prova', title: 'Duel de cabines · Contra el DJ RIVAL',
      narr: 'A la cabina de l\'equip visitant, el DJ RIVAL puja el volum per tapar-te. Cinc proves decideixen quin so mana a l\'estadi.',
      type: 'trivia', data: { questions: [
        { q: 'Quantes pistes mínimes té un càntic ben produït (beat + veu + cor)?',
          options: ['3 pistes', '1 pista', '10 pistes', 'Cap pista'],
          answer: '3 pistes' },
        { q: 'Una drum machine és…',
          options: ['Un instrument electrònic programable que simula percussió', 'Un tipus de trompeta', 'Un escut de club', 'Una rima'],
          answer: 'Un instrument electrònic programable que simula percussió' },
        { q: 'El doblatge vocal (gravar la melodia dues vegades superposades) serveix per…',
          options: ['Fer que el cor soni més gran i ple', 'Fer-lo més curt', 'Baixar el volum', 'Esborrar la veu'],
          answer: 'Fer que el cor soni més gran i ple' },
        { q: 'Quina durada ha de tenir un bon càntic d\'estadi?',
          options: ['Entre 20 i 60 segons', 'Menys de 3 segons', 'Més de 10 minuts', 'Exactament 1 hora'],
          answer: 'Entre 20 i 60 segons' },
        { q: 'Contra el DJ rival, la millor arma de l\'estadi és…',
          options: ["Una grada sincronitzada cantant a l'uníson", 'Cridar sense cap ritme', 'El silenci total', 'Pujar el volum fins a distorsionar'],
          answer: "Una grada sincronitzada cantant a l'uníson" }
      ] },
      npc: { name: 'DJ RIVAL', avatar: AV_DJRIVAL, lines: [
        'Ep, director/a de pa sucat amb oli! Sóc el DJ de l\'equip visitant.',
        'La meva graderia farà més soroll que la teva banda desafinada. Pujaré el volum fins a rebentar-te.',
        'Però si demostres que domines el so… potser t\'escolto. Comença, si t\'atreveixes.'
      ] } }
  ]
};

export default CAS;
