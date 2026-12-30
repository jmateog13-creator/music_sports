/* Dades de repàs · Sessió 1 · El batec de la grada */
window.REPAS = {
  session: "Sessió 1",
  title: "El batec de la grada",
  accent: "#0f7a37",
  back: "../../index.html#s1",

  games: [
    { id: "parelles",   title: "La música a l'esport", desc: "Uneix cada paraula amb el que vol dir." },
    { id: "cadena",     title: "Pas a pas", desc: "Ordena com es mesura un pols i com neix un càntic." },
    { id: "escala",     title: "La línia dels BPM", desc: "Situa cada tempo al seu lloc." },
    "encreuats",
    { id: "vf",         desc: "Pols, tempo i grada: separa el que és cert del que no." }
  ],

  parelles: [
    { a: "Pols",           b: "Els cops regulars que segueixes amb el peu" },
    { a: "BPM",            b: "Quants cops hi ha en un minut" },
    { a: "Ostinato",       b: "Un patró curt que es repeteix sense parar" },
    { a: "Sincronització", b: "Moure's o cantar tots al mateix temps" },
    { a: "Himne",          b: "La cançó que representa un club o una competició" },
    { a: "Càntic",         b: "Un vers curt que la grada canta de memòria" }
  ],

  cadena: [
    ["Busca el pols al coll o al canell", "Compta els batecs durant 15 segons", "Multiplica el resultat per 4", "Ja tens els BPM"],
    ["Una persona marca el pols amb un bombo", "La gent del costat s'hi afegeix", "Tothom pica sincronitzat", "Hi entra la lletra"],
    ["Tries un tempo de grada, com 112 BPM", "Escrius un ostinato de bombo i palmada", "El repeteixes en bucle", "Tens el Ritme Base del club"]
  ],

  escala: {
    ticks: ["100 BPM", "130 BPM"],
    boxes: [
      { id: "repos", name: "Massa lent",     sub: "Menys de 100 BPM",     c: "#2b5f8f" },
      { id: "grada", name: "Tempo de grada", sub: "De 100 a 130 BPM",     c: "#0f7a37" },
      { id: "rapid", name: "Massa ràpid",    sub: "Més de 130 BPM",       c: "#a3480a" }
    ],
    items: [
      { t: "Pols d'una persona asseguda: 70 BPM", box: "repos" },
      { t: "20 cops en 15 segons",                box: "repos" },
      { t: "28 cops en 15 segons",                box: "grada" },
      { t: "L'himne d'Els Far: 112 BPM",           box: "grada" },
      { t: "Dos cops per segon",                  box: "grada" },
      { t: "40 cops en 15 segons",                box: "rapid" },
      { t: "Tres cops per segon",                 box: "rapid" }
    ]
  },

  crossword: [
    { w: "POLS",      clue: "Cops regulars de la música. També en té el teu cor." },
    { w: "TEMPO",     clue: "La velocitat de la música." },
    { w: "OSTINATO",  clue: "Patró rítmic que es repeteix sense parar." },
    { w: "HIMNE",     clue: "Cançó que representa un club, un país o una competició." },
    { w: "CÀNTIC",    clue: "El que canta la grada, curt i de memòria." },
    { w: "GRADA",     clue: "Lloc on seu, i canta, l'afició." },
    { w: "BOMBO",     clue: "Tambor greu que marca el pols a l'estadi." },
    { w: "PALMADA",   clue: "Després de PUM-PUM ve el CLAP: una…" },
    { w: "QUATRE",    clue: "Número pel qual multipliques els cops de 15 segons." },
    { w: "MINUT",     clue: "Els BPM són els cops que hi ha en un…" }
  ],

  vf: [
    { t: "Si comptes 28 cops en 15 segons, el tempo és de 112 BPM.", v: true,  why: "28 × 4 = 112." },
    { t: "Un càntic de grada funciona millor a 180 BPM.", v: false, why: "A 180 no hi ha temps de picar i cantar. La franja de grada és 100-130." },
    { t: "Un ostinato canvia a cada compàs perquè ningú s'avorreixi.", v: false, why: "Un ostinato es repeteix igual. Per això tothom s'hi pot afegir." },
    { t: "En repòs, el cor d'una persona sol fer entre 60 i 100 batecs per minut.", v: true, why: "Per exemple, 70. En fer esport puja." },
    { t: "Milers de persones poden picar juntes sense assajar si senten un pols clar.", v: true, why: "És la sincronització: el pols comú diu quan toca el cop següent." },
    { t: "A l'esport, la música només serveix per celebrar victòries.", v: false, why: "També hi ha himnes, càntics per animar i música per entrenar." },
    { t: "BPM vol dir batecs per minut.", v: true, why: "Serveix per al cor i també per al tempo de la música." }
  ]
};
