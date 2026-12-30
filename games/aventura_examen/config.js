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
    'Bona nit a tothom i benvinguts al derbi! Soc El Speaker, la veu d\'aquest estadi.',
    'Aquesta nit el so el manes tu: ets el director/a de so del club.',
    'Si vols que la grada canti com una sola veu, hauràs de dominar-ho tot: el pols, l\'himne, la identitat, els càntics i la mescla.',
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

    // ── 2 · TRIVIA — S1 Pols, BPM i ostinato ──────────────────────────────
    { unit: 'Prova', title: 'El batec de la grada',
      narr: 'Primer, el pols: per què un ritme fa que milers de persones es moguin alhora.',
      bridge: [
        'Comencem pel batec de la grada.',
        'Amb un ostinato (un patró curt que es repeteix) i un tempo estable, tothom sap quan toca el cop següent: és la sincronització.'
      ],
      type: 'trivia', data: { hint: "Pensa en PUM-PUM-CLAP i en com es calculen els BPM: cops en 15 segons, per 4.", questions: [
        { q: 'Què és un ostinato?',
          options: ['Un patró rítmic curt que es repeteix sense parar (PUM-PUM)', 'Un canvi de piano a forte', 'Una escala de 5 notes', 'Un acord final'],
          answer: 'Un patró rítmic curt que es repeteix sense parar (PUM-PUM)' },
        { q: 'Comptes 28 cops en 15 segons. A quin tempo va la grada?',
          options: ['112 BPM', '28 BPM', '56 BPM', '224 BPM'],
          answer: '112 BPM' },
        { q: 'Quin d\'aquests tempos va millor per fer cantar una grada?',
          options: ['115 BPM', '70 BPM, com un cor en repòs', '165 BPM', '200 BPM'],
          answer: '115 BPM' },
        { q: 'Per què milers de persones poden picar juntes sense assajar?',
          options: ['Perquè segueixen el mateix pols: se sincronitzen', 'Perquè tothom sap llegir partitures', 'Perquè canten molt fort', 'Perquè cadascú porta el seu tempo'],
          answer: 'Perquè segueixen el mateix pols: se sincronitzen' }
      ] } },

    // ── 3 · TRIVIA — S2 L'himne barroc ────────────────────────────────────
    { unit: 'Prova', title: 'Neix una llegenda · L\'himne',
      narr: 'A la sortida dels equips ha de sonar un himne que posi la pell de gallina. La recepta ve del Barroc.',
      bridge: [
        'L\'himne de la Champions (Tony Britten, 1992) s\'inspira en «Zadok the Priest», que Händel va escriure el 1727, en ple Barroc (1600-1750).',
        'Les seves armes: la cadència V-I que resol, el contrast dinàmic i les trompetes: els seus harmònics arriben on l\'oïda és molt sensible (2.000-5.000 Hz).'
      ],
      type: 'trivia', data: { hint: "Pensa en la coronació de 1727: tensió, calma i, de cop, tot el cor.", questions: [
        { q: 'En quina obra s\'inspira l\'himne de la Champions?',
          options: ['«Zadok the Priest», de Händel', '«La primavera», de Vivaldi', 'La «Novena», de Beethoven', '«When the Saints», tradicional'],
          answer: '«Zadok the Priest», de Händel' },
        { q: 'Per a què serveix la cadència V-I?',
          options: ["Resoldre la tensió: sona a arribada", 'Començar una cançó', 'Pujar el volum', 'Canviar de to constantment'],
          answer: "Resoldre la tensió: sona a arribada" },
        { q: 'Un contrast dinàmic és…',
          options: ['Un canvi brusc de piano (suau) a forte (fort)', 'Repetir sempre la mateixa nota', 'Un patró de percussió', 'Un tipus de rima'],
          answer: 'Un canvi brusc de piano (suau) a forte (fort)' },
        { q: 'Per què les trompetes naturals funcionen tan bé en un himne d\'estadi?',
          options: ['Els seus harmònics arriben on l\'oïda és molt sensible', 'Perquè tenen pistons molt ràpids', 'Perquè fan un so greu i fosc', 'Perquè sonen més fluix que la grada'],
          answer: 'Els seus harmònics arriben on l\'oïda és molt sensible' }
      ] } },

    // ── 4 · TRIVIA — S2 Identitat del club (NPC Speaker) ──────────────────
    { unit: 'Prova', title: 'La identitat del club',
      narr: 'Un club és un escut, uns colors i un relat. Tot ha de dir qui sou en un segon.',
      type: 'trivia', data: { hint: "Un club es reconeix en un segon: amb la vista, amb el relat i amb un motiu curt.", questions: [
        { q: 'Quina és la regla d\'un bon escut?',
          options: ['Un símbol i dos colors que contrastin', 'Com més colors, millor', 'Sempre blanc i negre', 'Tres símbols i cinc colors'],
          answer: 'Un símbol i dos colors que contrastin' },
        { q: 'Un bon escut ha de ser…',
          options: ['Fàcil de reconèixer de lluny i d\'un cop d\'ull', 'Ple de detalls petits', 'Igual per a tots els clubs', 'Sense cap símbol'],
          answer: 'Fàcil de reconèixer de lluny i d\'un cop d\'ull' },
        { q: 'Un leitmotiv és…',
          options: ['Un motiu musical curt que identifica algú o alguna cosa', 'Un canvi de tempo', "Un color de l'escut", 'Una rima'],
          answer: 'Un motiu musical curt que identifica algú o alguna cosa' },
        { q: 'El relat fundacional d\'un club respon a…',
          options: ['Qui som, per què i contra què lluitem', "Quant costa l'entrada", 'El nom del president', "El resultat d'ahir"],
          answer: 'Qui som, per què i contra què lluitem' }
      ] },
      npc: { name: 'El Speaker', avatar: AV_SPEAKER, lines: [
        'Escolta bé, director/a: la grada s\'enamora d\'un club abans de sentir-lo jugar.',
        'Un escut nítid, dos colors i un bon relat es recorden durant anys.',
        'Si la identitat és clara, el càntic surt sol. Endavant!'
      ] } },

    // ── 5 · CHOICE — decisió d'identitat ──────────────────────────────────
    { unit: 'Prova', title: 'Sala de trofeus · Forja la llegenda',
      narr: 'El club necessita ànima. Tu decideixes com s\'explicarà la seva història.',
      type: 'choice', data: {
        text: 'Sobre què construeixes la identitat del club?',
        hint: 'Cada camí és vàlid: defineix el caràcter del club.',
        options: [
          { label: '🛡️ L\'escut i els colors: reconeixibles en 1 segon', memory: 'Vas construir la identitat sobre un escut nítid: reconeixible a l\'instant.' },
          { label: '📖 El relat fundacional: qui, per què i contra què', memory: 'Vas construir la identitat sobre un bon relat: el club amb ànima.' },
          { label: '📣 El lema: sis paraules com a màxim, per a tothom', memory: 'Vas construir la identitat sobre un lema curt: fàcil de cridar a la grada.' }
        ] } },

    // ── 6 · TRIVIA — S3 La fàbrica de càntics ─────────────────────────────
    { unit: 'Prova', title: 'La fàbrica de càntics',
      narr: 'Un càntic no s\'improvisa: es fabrica amb trucs de segles.',
      bridge: [
        'El truc principal és el contrafactum: lletra nova sobre una melodia que tothom ja sap.',
        'I quatre regles: 8 paraules com a màxim per vers, rima, el nom del club dues vegades o més i un Lo-lo-lo.'
      ],
      type: 'trivia', data: { hint: "Recorda les 4 regles del càntic i com canvia la lletra sobre una melodia coneguda.", questions: [
        { q: 'En què consisteix el «contrafactum»?',
          options: ['Posar lletra nova sobre una melodia ja existent', 'Inventar una melodia totalment nova', 'Canviar el tempo', 'Traduir una cançó'],
          answer: 'Posar lletra nova sobre una melodia ja existent' },
        { q: 'Quin d\'aquests versos compleix la regla de les 8 paraules?',
          options: ['«i des del port venim a cantar»', '«i des del port de la ciutat venim tots a cantar»', '«avui totes les persones del barri hem vingut aquí a cantar»', '«cantarem i ballarem i saltarem fins que s\'acabi tot el partit»'],
          answer: '«i des del port venim a cantar»' },
        { q: 'En una rima AABB, quins versos rimen?',
          options: ['Els consecutius (1-2, 3-4)', "L'1 amb el 3 i el 2 amb el 4", 'Cap vers rima', 'Tots rimen amb tots'],
          answer: 'Els consecutius (1-2, 3-4)' },
        { q: 'Un bon lema de club ha de tenir…',
          options: ['Sis paraules com a màxim, fàcils de cridar', 'Mínim 20 paraules', 'Una rima impossible', 'Cap paraula'],
          answer: 'Sis paraules com a màxim, fàcils de cridar' }
      ] } },

    // ── 7 · TRIVIA — S3 La veu de l'estadi ────────────────────────────────
    { unit: 'Prova', title: 'La veu de l\'estadi',
      narr: 'Per què un «Lo-lo-lo» el canta igual un aficionat de Tòquio que un del barri?',
      bridge: [
        'La clau són les síl·labes: fàcils de dir i sense idioma.',
        'La consonant L flueix sense esforç i la vocal O deixa la boca oberta: per això el «Lo-lo-lo» el pot cantar tothom.'
      ],
      type: 'trivia', data: { hint: "Pensa en com se sent un estadi ple: quins sons passen i quins queden tapats.", questions: [
        { q: 'Per què el «Lo-lo-lo» funciona a qualsevol estadi del món?',
          options: ['No té idioma: tothom el pot cantar igual', 'Només el saben els locals', 'És molt difícil de cantar', 'Necessita una partitura'],
          answer: 'No té idioma: tothom el pot cantar igual' },
        { q: 'Per què la consonant «L» és ideal per a un càntic?',
          options: ['És fàcil de dir i es pot allargar', 'És molt aguda', 'Costa molt de pronunciar', 'Només funciona en anglès'],
          answer: 'És fàcil de dir i es pot allargar' },
        { q: 'Més Hz (Hertz) vol dir un so…',
          options: ['Més agut', 'Més greu', 'Més fluix', 'Més llarg'],
          answer: 'Més agut' },
        { q: 'El cor sona tan fort que no s\'entén la lletra. Com se\'n diu, d\'això?',
          options: ['Emmascarament', 'Ostinato', 'Contrafactum', 'Cadència'],
          answer: 'Emmascarament' }
      ] } },

    // ── 8 · TRIVIA final — Producció (NPC DJ RIVAL) ───────────────────────
    { unit: 'Prova', title: 'Duel de cabines · Contra el DJ RIVAL',
      narr: 'A la cabina de l\'equip visitant, el DJ RIVAL puja el volum per tapar-te. Cinc preguntes decideixen quin so mana a l\'estadi.',
      type: 'trivia', data: { hint: "Imagina les pistes del DAW: ritme, veu i cor. Què ha d'anar al davant?", questions: [
        { q: 'Quines són les tres capes d\'un himne de grada?',
          options: ['Ritme, veu i cor', 'Piano, forte i mig', 'Escut, lema i colors', 'Rima, vers i estrofa'],
          answer: 'Ritme, veu i cor' },
        { q: 'A la mescla no s\'entén la lletra. Què fas primer?',
          options: ['Abaixo el cor i deixo la veu al davant', 'Apujo totes les pistes', 'Afegeixo tres instruments més', 'Trec la veu principal'],
          answer: 'Abaixo el cor i deixo la veu al davant' },
        { q: 'El doblatge vocal (gravar la mateixa melodia més d\'un cop) serveix per…',
          options: ['Fer que el cor soni més gran i ple', 'Fer-lo més curt', 'Baixar el volum', 'Esborrar la veu'],
          answer: 'Fer que el cor soni més gran i ple' },
        { q: 'Quant ha de durar l\'himne del vostre club?',
          options: ['Entre 20 i 60 segons', 'Menys de 3 segons', 'Més de 10 minuts', 'Exactament 1 hora'],
          answer: 'Entre 20 i 60 segons' },
        { q: 'Què fa que una grada soni gran de debò?',
          options: ["Que tothom canti sincronitzat amb el mateix pols", 'Que cadascú cridi al seu ritme', 'Que ningú se sàpiga la lletra', 'Pujar el volum fins a distorsionar'],
          answer: "Que tothom canti sincronitzat amb el mateix pols" }
      ] },
      npc: { name: 'DJ RIVAL', avatar: AV_DJRIVAL, lines: [
        'Ep, director/a! Soc el DJ de l\'equip visitant.',
        'La meva grada també ve a cantar, i avui he portat uns altaveus enormes.',
        'Però el volum no ho és tot. Demostra\'m que saps de so i, al final, cantem tots.'
      ] } }
  ]
};

export default CAS;
