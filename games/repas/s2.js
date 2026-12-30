/* Dades de repàs · Sessió 2 · Un himne i un escut */
window.REPAS = {
  session: "Sessió 2",
  title: "Un himne i un escut",
  accent: "#8a5a00",
  back: "../../index.html#s2",

  games: [
    { id: "cami",     title: "Línia del temps", desc: "Del Barroc a la Champions: posa els fets en ordre." },
    { id: "taula",    title: "La recepta de Händel", desc: "Què fa cada element i què notes quan sona." },
    { id: "parelles", title: "Identitat de club", desc: "Uneix cada idea amb el seu exemple." },
    { id: "cas",      title: "Què falla en aquest club?", desc: "Cada club té un problema d'identitat. Troba'l." },
    { id: "vf",       desc: "Barroc, leitmotiv i escut: cert o fals?" }
  ],

  zones: {
    barroc: { name: "Barroc (1600-1750)", color: "#8a5a00" },
    segle:  { name: "Segles XIX i XX",    color: "#2b5f8f" },
    avui:   { name: "Avui",               color: "#0f7a37" }
  },
  path: [
    { t: "Comença el Barroc",                 z: "barroc" },
    { t: "Neix Händel",                              z: "barroc" },
    { t: "S'estrena «Zadok the Priest» en una coronació",        z: "barroc" },
    { t: "Wagner lliga motius a personatges",   z: "segle" },
    { t: "Tony Britten escriu l'himne de la Champions", z: "segle" },
    { t: "Creeu l'himne del vostre club",                   z: "avui" }
  ],

  taula: {
    cols: ["Element", "Què és…", "Què notes…"],
    rows: [
      ["Cadència V-I",      "Un acord de tensió i un de repòs", "Que la frase ha arribat a casa"],
      ["Contrast dinàmic",  "Passar de piano a forte de cop",   "Un esclat després de l'espera"],
      ["Trompeta natural",  "Un tub llarg sense pistons",       "Solemnitat, com en una coronació"],
      ["Cor",               "Moltes persones cantant juntes",   "Que hi ha una multitud"]
    ]
  },

  parelles: [
    { a: "Leitmotiv", b: "Un motiu curt que et diu qui arriba" },
    { a: "Símbol",    b: "Un sol dibuix clar, com un far" },
    { a: "Colors",    b: "Només dos, i que contrastin" },
    { a: "Lema",      b: "«Els Far no s'apaguen»: sis paraules o menys" },
    { a: "Relat",     b: "Qui som, per què i contra què lluitem" }
  ],

  cas: {
    options: ["Massa símbols", "Massa colors", "Lema massa llarg", "Relat incomplet"],
    cases: [
      { t: "L'escut té una àguila, una muntanya, una pilota, una corona i un llamp.", ok: "Massa símbols", why: "amb un de sol n'hi ha prou; amb cinc no se'n recorda cap." },
      { t: "«Som un club que surt a la pista per donar-ho tot sempre que cal.»", ok: "Lema massa llarg", why: "té més de sis paraules i ningú el pot cridar." },
      { t: "La bandera és groga, lila, verda, taronja i blava.", ok: "Massa colors", why: "dos colors que contrastin es reconeixen de lluny." },
      { t: "«Som un grup de veïnes del port.» I ja no diu res més.", ok: "Relat incomplet", why: "diu qui són, però falta el per què i el contra què." },
      { t: "«Lluitem contra la foscor.» Però no expliquen qui són ni per què.", ok: "Relat incomplet", why: "només hi ha el contra què." },
      { t: "Han dibuixat un vaixell, un peix, una àncora i un far, tots de la mateixa mida.", ok: "Massa símbols", why: "tots són del mar, però cal triar-ne un." }
    ]
  },

  vf: [
    { t: "L'himne de la Champions s'inspira en una peça de Händel de 1727.", v: true,  why: "És «Zadok the Priest». Tony Britten en va fer l'himne el 1992." },
    { t: "«Zadok the Priest» es va escriure per a un partit de futbol.", v: false, why: "Era per a la coronació d'un rei, Jordi II d'Anglaterra." },
    { t: "La cadència V-I deixa la música en suspens.", v: false, why: "És al revés: el V crea tensió i l'I la resol." },
    { t: "La trompeta natural del Barroc no tenia pistons.", v: true, why: "Les notes es feien només amb els llavis i l'aire." },
    { t: "El relat d'un club ha d'explicar contra qui va: el rival.", v: false, why: "Ha de dir contra què: la por, la foscor, la mandra… Mai contra persones." },
    { t: "Un leitmotiv es pot transformar i continuar sent reconeixible.", v: true, why: "Pot sonar més lent, més greu o més fort, però amb les mateixes notes en el mateix ordre." }
  ]
};
