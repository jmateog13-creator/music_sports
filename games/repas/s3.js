/* Dades de repàs · Sessió 3 · La veu de l'estadi */
window.REPAS = {
  session: "Sessió 3",
  title: "La veu de l'estadi",
  accent: "#1f5fa8",
  back: "../../index.html#s3",

  games: [
    { id: "cas",        title: "AABB, ABAB o cap?", desc: "Mira les paraules finals i digues quin esquema de rima hi ha." },
    { id: "classifica", title: "Les tres capes", desc: "Posa cada element a la capa que li toca." },
    { id: "parelles",   title: "Paraules d'estudi", desc: "Uneix cada terme amb el seu significat." },
    { id: "quefaries",  title: "A la taula de mescles", desc: "Graves l'himne del club. Fes que s'entengui la lletra." },
    { id: "vf",         desc: "Contrafactum, regles i freqüències: cert o fals?" }
  ],

  cas: {
    options: ["AABB", "ABAB", "No rima"],
    cases: [
      { t: "Els versos acaben en: aquí · fi · cantar · guanyar", ok: "AABB", why: "1 rima amb 2 (aquí / fi) i 3 amb 4 (cantar / guanyar)." },
      { t: "Els versos acaben en: crema · cor · problema · or",  ok: "ABAB", why: "1 rima amb 3 (crema / problema) i 2 amb 4 (cor / or)." },
      { t: "Els versos acaben en: foc · lloc · crida · vida",    ok: "AABB", why: "foc / lloc i crida / vida van de dos en dos." },
      { t: "Els versos acaben en: grans · port · mans · fort",   ok: "ABAB", why: "les rimes es creuen: grans / mans i port / fort." },
      { t: "Els versos acaben en: pista · mar · blau · sempre",  ok: "No rima", why: "cap final sona igual que un altre." },
      { t: "Els versos acaben en: espera · primavera · precisió · campió", ok: "AABB", why: "espera / primavera i precisió / campió." }
    ]
  },

  classifica: {
    boxes: [
      { id: "ritme", name: "Ritme", sub: "Aguanta el pols",       c: "#8a5a00" },
      { id: "veu",   name: "Veu",   sub: "Porta la lletra",       c: "#0f7a37" },
      { id: "cor",   name: "Cor",   sub: "Fa sonar a multitud",   c: "#1f5fa8" }
    ],
    items: [
      { t: "El bombo",                               box: "ritme" },
      { t: "Les palmades",                           box: "ritme" },
      { t: "L'ostinato PUM-PUM-CLAP",                box: "ritme" },
      { t: "Una persona que canta els versos",       box: "veu" },
      { t: "El que s'ha d'entendre per sobre de tot", box: "veu" },
      { t: "El Lo-lo-lo de tothom",                  box: "cor" },
      { t: "La mateixa frase gravada quatre cops",   box: "cor" }
    ]
  },

  parelles: [
    { a: "Contrafactum",   b: "Lletra nova sobre una melodia que ja existia" },
    { a: "Emmascarament",  b: "Un so tapa un altre que és a la mateixa zona de freqüències" },
    { a: "Doblatge",       b: "Gravar la mateixa veu més d'un cop per sumar-la" },
    { a: "Mescla",         b: "Decidir el volum de cada capa" },
    { a: "Hertz (Hz)",     b: "Vibracions per segon: com més n'hi ha, més agut" }
  ],

  quefaries: {
    intro: "Teniu el ritme, la veu i el cor gravats. Cada decisió canvia el que s'entén.",
    meter: "Lletra entenedora",
    cost: 20,
    end: "A la vostra mescla, la lletra s'entén un <b>{x}%</b>.",
    steps: [
      { q: "Abans de gravar la lletra, comproves els versos. Un en té 12 paraules.", opts: [
        { t: "El retallo a 8 o menys", ok: true, cons: "Amb 8 paraules com a màxim, la grada pot respirar." },
        { t: "El canto més de pressa", cons: "Si cal córrer, ningú entén les paraules." },
        { t: "El deixo: queda més poètic", cons: "La grada l'ha de poder cantar a la primera." } ] },
      { q: "La veu i el cor sonen igual de forts i no s'entén res…", opts: [
        { t: "Abaixo el cor", ok: true, cons: "El cor és a la mateixa zona que la veu i l'emmascarava." },
        { t: "Ho apujo tot", cons: "Si puja tot, el que tapa la veu també puja." },
        { t: "Trec la veu", cons: "Sense veu principal no hi ha lletra." } ] },
      { q: "Vols que soni com cent persones, però sou quatre…", opts: [
        { t: "Gravem el Lo-lo-lo diverses vegades i el sumem", ok: true, cons: "És el doblatge: cada presa és una mica diferent i sona a multitud." },
        { t: "Una sola persona crida molt", cons: "Cridar sona a una persona cridant, no a una grada." },
        { t: "Apugem el bombo", cons: "El bombo dona pols, però no fa de multitud." } ] },
      { q: "El bombo gairebé no se sent, però la lletra és clara…", opts: [
        { t: "Apujo una mica el ritme i torno a escoltar", ok: true, cons: "El bombo és greu: es pot apujar una mica sense tapar gaire la veu." },
        { t: "Afegeixo tres instruments més", cons: "Més capes, més coses que tapen la lletra." },
        { t: "Poso el bombo més fort que la veu", cons: "La veu ha d'anar davant." } ] }
    ]
  },

  vf: [
    { t: "Un contrafactum canvia la lletra i manté la melodia.", v: true, why: "Per això la grada el pot cantar de seguida: la melodia ja la coneix." },
    { t: "El nom del club hi ha de sortir dues vegades o més.", v: true, why: "És una de les quatre regles del càntic." },
    { t: "El Lo-lo-lo és un farciment que cal evitar.", v: false, why: "Deixa cantar també qui no se sap la lletra. És una de les quatre regles." },
    { t: "Dos sons que són a la mateixa zona de freqüències es poden tapar l'un a l'altre.", v: true, why: "És l'emmascarament." },
    { t: "En l'esquema ABAB rimen el primer vers i el segon.", v: false, why: "Rimen el primer amb el tercer i el segon amb el quart." },
    { t: "La trompeta es distingeix enmig del soroll perquè té harmònics on l'oïda és molt sensible.", v: true, why: "Els seus harmònics arriben a la zona de 2.000 a 5.000 Hz." }
  ]
};
