// ============================================================================
// content.js — Pools de contingut musical compartits per TOTES les aventures.
// Font: 5.Documentacion/03_Reglas_Temáticas_9Grid (Tema_01 Figures, Tema_02
// Notes, Tema_06 Instruments). El motor NO coneix aquest contingut: se li
// injecta. Aquí viu el "què"; a puzzles.js viu el "com"; al config.js de cada
// joc, el "amb quina cara".
// ============================================================================
'use strict';

// ─── Utils ──────────────────────────────────────────────────────────────────
export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function sample(arr, n) { return shuffle(arr).slice(0, n); }
export function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
export function midiToFreq(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }

// ─── NOTES (Clau de Sol) ─────────────────────────────────────────────────────
// pos = posició al pentagrama segons Tema_02 (E4=0 = primera línia inferior;
// cada +1 = una línia amunt; els mig-passos són espais). Serveix per dibuixar.
export const NOTES = Object.freeze([
  { la: 'Do',  en: 'C4', midi: 60, pos: -2 },
  { la: 'Re',  en: 'D4', midi: 62, pos: -1 },
  { la: 'Mi',  en: 'E4', midi: 64, pos: 0 },
  { la: 'Fa',  en: 'F4', midi: 65, pos: 0.5 },
  { la: 'Sol', en: 'G4', midi: 67, pos: 1 },
  { la: 'La',  en: 'A4', midi: 69, pos: 1.5 },
  { la: 'Si',  en: 'B4', midi: 71, pos: 2 },
  { la: 'Do',  en: 'C5', midi: 72, pos: 2.5 },
  { la: 'Re',  en: 'D5', midi: 74, pos: 3 },
  { la: 'Mi',  en: 'E5', midi: 76, pos: 3.5 },
  { la: 'Fa',  en: 'F5', midi: 77, pos: 4 },
  { la: 'Sol', en: 'G5', midi: 79, pos: 4.5 },
  { la: 'La',  en: 'A5', midi: 81, pos: 5 }
]);

export const NOTE_NAMES = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];

// Notes "netes" per nivell (línies vs espais vs línies addicionals).
export const NOTES_LINIES  = NOTES.filter(n => Number.isInteger(n.pos) && n.pos >= 0 && n.pos <= 4);
export const NOTES_ESPAIS  = NOTES.filter(n => !Number.isInteger(n.pos) && n.pos > 0 && n.pos < 4);
export const NOTES_BASIC   = NOTES.filter(n => n.pos >= 0 && n.pos <= 4);
export const NOTES_TOTES   = NOTES.slice();

// Pistes textuals (Tema_02 §7). Codificació posicional per generar enigmes.
export const NOTA_PISTA_POSICIONAL = Object.freeze({
  C4: 'descansa just sota el pentagrama, abraçada per una línia addicional inferior',
  D4: "ocupa l'espai just sota la primera línia del pentagrama",
  E4: 'habita la primera línia, la més baixa de totes',
  F4: 'viu al primer espai, just sobre la primera línia',
  G4: 'es dibuixa sobre la segona línia, allà on neix la clau',
  A4: 'es troba al segon espai del pentagrama',
  B4: 'ocupa la tercera línia, just al cor del pentagrama',
  C5: 'habita el tercer espai, just sobre la línia central',
  D5: 'reposa a la quarta línia del pentagrama',
  E5: "s'allotja al quart espai, a prop del cel",
  F5: 'corona la cinquena i última línia del pentagrama'
});

export const NOTA_PISTA_FUNCIONAL = Object.freeze({
  C4: 'és la tònica greu, repòs absolut del to',
  D4: 'és la supertònica, un graó tímid sobre el repòs',
  E4: "és la mediant, l'ànima dolça del to",
  F4: 'és la subdominant, suspesa entre repòs i tensió',
  G4: 'és la dominant, el to brillant que crida al retorn',
  A4: 'és la submediant, fosca i contemplativa',
  B4: 'és la sensible, que sospira cap a la tònica',
  C5: 'és la tònica a l’octava alta, el cim lluminós del to'
});

// ─── ALTERACIONS (Tema_02 §2) ────────────────────────────────────────────────
export const ALTERACIONS = Object.freeze([
  { sym: '♯', nom: 'Sostingut', efecte: 'Puja un semitò' },
  { sym: '♭', nom: 'Bemoll',    efecte: 'Baixa un semitò' },
  { sym: '♮', nom: 'Becaire',   efecte: 'Anul·la l’alteració' }
]);

// ─── FIGURES RÍTMIQUES (Tema_01 §1) ──────────────────────────────────────────
// val = valor en negres. sym = glif musical (amb fallback de nom sempre visible).
export const FIGURES = Object.freeze([
  { nom: 'Rodona',      sym: '𝅝',  val: 4 },
  { nom: 'Blanca',      sym: '𝅗𝅥', val: 2 },
  { nom: 'Negra',       sym: '♩',  val: 1 },
  { nom: 'Corxera',     sym: '♪',  val: 0.5 },
  { nom: 'Semicorxera', sym: '𝅘𝅥𝅯', val: 0.25 }
]);
export const FIG = Object.freeze(Object.fromEntries(FIGURES.map(f => [f.nom, f])));

export const COMPASSOS = Object.freeze([
  { nom: '4/4', pulsos: 4 },
  { nom: '3/4', pulsos: 3 },
  { nom: '2/4', pulsos: 2 }
]);

// ─── INSTRUMENTS (Tema_06) ───────────────────────────────────────────────────
// Famílies simplificades per a joc ESO. icon = emoji (best-effort; el nom sempre
// és visible com a fallback). timbre = descriptor del Tema_06 §3 quan existeix.
export const FAMILIES = ['Corda', 'Vent-fusta', 'Vent-metall', 'Percussió', 'Tecla'];

// Icones d'instrument: sprites generats (Higgsfield, truc sprite-sheet) amb fons
// transparent → skin-neutres. Ruta relativa a la pàgina del joc (09-Examens/<joc>/).
const II = s => `<img class="inst-ico" src="../_motor_aventura/assets/instruments/${s}.png" alt="" loading="lazy">`;

export const INSTRUMENTS = Object.freeze([
  { nom: 'Violí',      fam: 'Corda',       icon: II('violi'),      timbre: 'brillant, líric i expressiu' },
  { nom: 'Viola',      fam: 'Corda',       icon: II('viola'),      timbre: 'càlid i vellutat' },
  { nom: 'Violoncel',  fam: 'Corda',       icon: II('violoncel'),  timbre: 'càlid, profund i melancòlic' },
  { nom: 'Contrabaix', fam: 'Corda',       icon: II('contrabaix'), timbre: 'greu i fosc' },
  { nom: 'Guitarra',   fam: 'Corda',       icon: II('guitarra'),   timbre: 'íntim i harmònic' },
  { nom: 'Arpa',       fam: 'Corda',       icon: II('arpa'),       timbre: 'cristal·lí i eteri' },

  { nom: 'Flauta',     fam: 'Vent-fusta',  icon: II('flauta'),     timbre: 'cristal·lí, eteri i àgil' },
  { nom: 'Clarinet',   fam: 'Vent-fusta',  icon: II('clarinet'),   timbre: 'fosc, rodó i versàtil' },
  { nom: 'Oboè',       fam: 'Vent-fusta',  icon: II('oboe'),       timbre: 'nasal, pastoral i incisiu' },
  { nom: 'Fagot',      fam: 'Vent-fusta',  icon: II('fagot'),      timbre: 'greu i una mica còmic' },
  { nom: 'Saxòfon',    fam: 'Vent-fusta',  icon: II('saxofon'),    timbre: 'càlid i expressiu' },

  { nom: 'Trompeta',   fam: 'Vent-metall', icon: II('trompeta'),   timbre: 'metàl·lic, brillant i heroic' },
  { nom: 'Trombó',     fam: 'Vent-metall', icon: II('trombo'),     timbre: 'majestuós i potent' },
  { nom: 'Trompa',     fam: 'Vent-metall', icon: II('trompa'),     timbre: 'rodó i noble' },
  { nom: 'Tuba',       fam: 'Vent-metall', icon: II('tuba'),       timbre: 'profund, fosc i lent' },

  { nom: 'Timbal',     fam: 'Percussió',   icon: II('timbal'),     timbre: 'greu i ressonant' },
  { nom: 'Caixa',      fam: 'Percussió',   icon: II('caixa'),      timbre: 'sec i cortant' },
  { nom: 'Xilòfon',    fam: 'Percussió',   icon: II('xilofon'),    timbre: 'brillant i punxegut' },
  { nom: 'Triangle',   fam: 'Percussió',   icon: II('triangle'),   timbre: 'agut i cristal·lí' },
  { nom: 'Bombo',      fam: 'Percussió',   icon: II('bombo'),      timbre: 'molt greu i profund' },

  { nom: 'Piano',      fam: 'Tecla',       icon: II('piano'),      timbre: 'percussiu i versàtil' },
  { nom: 'Orgue',      fam: 'Tecla',       icon: II('orgue'),      timbre: 'ample i majestuós' },
  { nom: 'Clavecí',    fam: 'Tecla',       icon: II('claveci'),    timbre: 'metàl·lic i antic' }
]);

export function instrumentsByFamily(fam) {
  return INSTRUMENTS.filter(i => i.fam === fam);
}

// ─── ESCALA DIATÒNICA (per ordenar, Tema_02) ─────────────────────────────────
// Ordre ascendent de les 7 notes naturals. scaleBuilder demana reconstruir-lo.
export const ESCALA = Object.freeze(['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si']);

// Noms d'interval diatònic segons la distància (nombre de graus, uníson = 1).
export const INTERVAL_NOMS = Object.freeze({
  1: 'Uníson', 2: 'Segona', 3: 'Tercera', 4: 'Quarta',
  5: 'Quinta', 6: 'Sexta', 7: 'Sèptima', 8: 'Octava'
});
// Interval diatònic entre dues notes de NOTES (per posició a l'escala global).
export function intervalBetween(a, b) { return Math.abs(NOTES.indexOf(a) - NOTES.indexOf(b)) + 1; }

// ─── TEMPI / AIRES (Tema_00) ─────────────────────────────────────────────────
export const TEMPI = Object.freeze([
  { nom: 'Largo',    bpm: '40–60',   desc: 'molt lent, ample i solemne' },
  { nom: 'Adagio',   bpm: '66–76',   desc: 'lent i tranquil' },
  { nom: 'Andante',  bpm: '76–108',  desc: 'a pas de passeig' },
  { nom: 'Moderato', bpm: '108–120', desc: 'moderat, ni ràpid ni lent' },
  { nom: 'Allegro',  bpm: '120–168', desc: 'ràpid, viu i alegre' },
  { nom: 'Presto',   bpm: '168–200', desc: 'molt ràpid, vertiginós' }
]);

// ─── DINÀMIQUES (Tema_00 §intensitat) ────────────────────────────────────────
// nivell = ordre de menys a més fort (per a dynamicsOrder).
export const DINAMIQUES = Object.freeze([
  { sym: 'pp', nom: 'pianissimo', nivell: 0, desc: 'molt fluix' },
  { sym: 'p',  nom: 'piano',      nivell: 1, desc: 'fluix' },
  { sym: 'mp', nom: 'mezzo piano', nivell: 2, desc: 'una mica fluix' },
  { sym: 'mf', nom: 'mezzo forte', nivell: 3, desc: 'una mica fort' },
  { sym: 'f',  nom: 'forte',      nivell: 4, desc: 'fort' },
  { sym: 'ff', nom: 'fortissimo', nivell: 5, desc: 'molt fort' }
]);

// ─── SÍMBOLS musicals (Tema_02 ampliat) ──────────────────────────────────────
// Es mostra sym + nom (fallback), i es pregunta pel significat → robust si el
// glif no renderitza en alguna font.
export const SIMBOLS = Object.freeze([
  { sym: '𝄞', nom: 'Clau de sol',   desc: 'fixa el Sol a la segona línia' },
  { sym: '♯',  nom: 'Sostingut',     desc: 'puja la nota un semitò' },
  { sym: '♭',  nom: 'Bemoll',        desc: 'baixa la nota un semitò' },
  { sym: '♮',  nom: 'Becaire',       desc: 'anul·la l’alteració anterior' },
  { sym: '𝄽', nom: 'Silenci de negra', desc: 'un temps de silenci' },
  { sym: '𝄐', nom: 'Calderó',        desc: 'allarga la nota a voluntat' },
  { sym: ':||', nom: 'Barra de repetició', desc: 'torna a tocar la secció' },
  { sym: '·',  nom: 'Punt (puntet)', desc: 'allarga la nota la meitat del seu valor' }
]);

// ─── LECCIONS ENTRE NIVELLS ──────────────────────────────────────────────────
// El narrador de cada joc "fa de mestre" entre nivells: en entrar a una prova
// per primera vegada, explica el concepte que ve (pedagogia invisible). Cada
// config pot substituir-ho amb `bridge: [...]` a la prova; si no, s'usa això.
export const TEACHINGS = Object.freeze({
  noteRead: [
    'Ara toca llegir notes al pentagrama. Recorda: la clau de sol neix envoltant la segona línia — aquella línia sempre és Sol.',
    'A les línies hi viuen Mi, Sol, Si, Re i Fa (de baix a dalt). Als espais, Fa, La, Do i Mi.',
    'Si dubtes, compta des del Sol de la clau, graó a graó. Endavant: quatre notes t\'esperen.'
  ],
  noteEnigma: [
    'Aquesta prova no et mostrarà la nota: te la descriurà amb paraules, com una endevinalla.',
    'Escolta bé la pista: pot parlar del LLOC de la nota al pentagrama, o del seu PAPER dins del to de Do (tònica, dominant, sensible...).',
    'Llegeix a poc a poc i imagina el pentagrama al cap. Quatre enigmes: som-hi.'
  ],
  fillMeasure: [
    'Ara treballarem el compàs: una capsa de temps que s\'ha d\'omplir EXACTAMENT, ni més ni menys.',
    'Cada figura val el seu temps: la negra 1, la blanca 2, la rodona 4... i la corxera només mig.',
    'Suma amb calma fins al número del compàs i segella\'l. Quatre compassos: a omplir!'
  ],
  equivalence: [
    'Toca parlar d\'equivalències: cada figura val el DOBLE de la següent més petita.',
    'Una rodona són 2 blanques; una blanca, 2 negres; una negra, 2 corxeres; una corxera, 2 semicorxeres.',
    'Quan et preguntin quantes en caben, divideix el valor gran entre el petit. Quatre reptes: endavant.'
  ],
  instrumentFamily: [
    'Ara, les famílies d\'instruments. Cada instrument pertany a una família segons COM produeix el so.',
    'Corda: vibren cordes. Vent-fusta i vent-metall: vibra l\'aire dins d\'un tub. Percussió: es colpeja. Tecla: teclat que dispara el so.',
    'Mira bé cada instrument i pensa com sona abans de classificar-lo. Va!'
  ],
  timbreId: [
    'Aquesta prova entrena l\'oïda fina: el TIMBRE, el color del so.',
    'Dues notes iguals sonen diferents en un violí i en una trompeta: això és el timbre — brillant, càlid, fosc, metàl·lic, cristal·lí...',
    'Llegeix la descripció del so i imagina\'l. Quatre timbres per reconèixer.'
  ],
  trivia: [
    'Hem arribat a la prova final: tot el que has treballat, barrejat: ritme, himnes, càntics i capes.',
    'No hi ha trucs nous: només cal recordar el camí fet. Respira i confia en el que ja saps.',
    'Cinc preguntes et separen del final. Endavant!'
  ],
  intervalId: [
    'Un interval és la DISTÀNCIA entre dues notes, comptada en graus de l\'escala.',
    'Compta les dues notes incloses: de Do a Sol hi ha Do-Re-Mi-Fa-Sol = cinc graus → una quinta.',
    'Escolta les dues notes i compta els graons. Endavant.'
  ],
  melodyContour: [
    'Tota melodia dibuixa un perfil: pot pujar, baixar, quedar-se igual o fer ones.',
    'No cal saber les notes exactes: només cap on es MOU el so. Fes servir l\'oïda.',
    'Escolta amb atenció i digues quin camí traça.'
  ],
  tempoMatch: [
    'El tempo (o aire) és la velocitat de la música, del Largo (molt lent) al Presto (vertiginós).',
    'Cada nom italià té el seu ritme de pols: Adagio passeja, Allegro corre.',
    'Relaciona cada aire amb la seva velocitat.'
  ],
  oddOneOut: [
    'A vegades el detall que no encaixa ho revela tot: l\'intrús.',
    'Mira bé el grup: tres comparteixen una propietat (família, valor, tipus) i un s\'escapa.',
    'Assenyala el que no hi pertany.'
  ],
  rhythmTap: [
    'El ritme és un patró de durades en el temps. Ara l\'hauràs de reproduir.',
    'Escolta (o llegeix) la seqüència i repeteix-la tocant amb el mateix ordre i pauses.',
    'No corris: la precisió pesa més que la velocitat.'
  ],
  chordBuild: [
    'Un acord és un grapat de notes que sonen alhora. L\'acord perfecte major es forma amb 1a-3a-5a.',
    'Do major = Do + Mi + Sol. Tria les notes justes per encendre el conjur.',
    'Selecciona les notes de l\'acord i confirma.'
  ],
  scaleBuilder: [
    'Una escala és una escala de veritat: graons ordenats de greu a agut.',
    'L\'escala natural és Do-Re-Mi-Fa-Sol-La-Si. Reconstrueix-la en ordre ascendent.',
    'Col·loca les notes del graó més baix al més alt.'
  ],
  dynamicsOrder: [
    'La dinàmica és la INTENSITAT: com de fluix o de fort sona la música.',
    'De més fluix a més fort: pp (pianissimo) · p · mp · mf · f · ff (fortissimo).',
    'Ordena els matisos del més suau al més potent.'
  ],
  symbolMatch: [
    'La partitura és plena de símbols; cadascun dóna una ordre precisa.',
    'Clau, sostingut, bemoll, becaire, silenci, calderó… cada signe té el seu significat.',
    'Relaciona cada símbol amb el que fa.'
  ]
});
