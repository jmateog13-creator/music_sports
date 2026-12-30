/* ============================================================
   MÚSICA I ESPORT — "La banda sonora de l'estadi"
   Press Kit · Expedient de Club · Contingut (SA)
   ------------------------------------------------------------
   29-12-2026 (Javier, D-1625 i D-1628): mateix format que Música i Salut.
   3 sessions de teoria + el projecte com a sessió 4, per fases:
     aprèn amb Els Far → fitxa i lletra → assaig al DAW → el vostre himne → Match Day.
   Fora BandLab: l'himne es fa al DAW d'AulaTech (#himne=assaig | #himne=nou).
   Tipus de block: els de js/book.js (iguals que a musica_salut).
   ============================================================ */

const DAW = "../../2.2.Aulatech_Studio/aulatech_daw/index.html";

const SA = {
  id: "musica_esport",
  title: "La banda sonora de l'estadi",
  subtitle: "Música i Esport",
  tag: "PRESS KIT · EXPEDIENT DE CLUB",
  cta: "Saltar a l'estadi",
  intro: "Per què milers de persones que no es coneixen acaben cantant alhora? D'on surt l'himne de la Champions? Com es fabrica un càntic? En tres sessions ho descobrirem, i després <strong>ho fareu vosaltres</strong>.",
  mission: "La missió final: en equip, <strong>fundar un club inventat</strong>, de l'esport que vulgueu, i crear el seu <strong>himne</strong>: ritme, lletra, veu i cor, muntat al DAW d'AulaTech.",

  /* ==================== MAPA CONCEPTUAL GLOBAL ==================== */
  globalMap: {
    central: "La banda sonora de l'estadi",
    nodes: [
      { session: 1, icon: "🏟️", label: "Música i esport", c: "#0f7a37", detail: ["<b>Himnes</b>: donen identitat.", "<b>Càntics</b>: els crea la grada per animar.", "<b>Entrenament</b>: el ritme ajuda a mantenir l'esforç.", "<b>Celebracions</b>: marquen el moment."] },
      { session: 1, icon: "⏱️", label: "BPM", c: "#2563eb", tag: "100-130", detail: ["<i>Batecs per minut: la velocitat del pols.</i>", "Cor en repòs: uns <b>70</b>.", "Tempo de grada: de <b>100 a 130</b>.", "Es calcula: batecs en 15 segons <b>× 4</b>."] },
      { session: 1, icon: "🥁", label: "Ostinato", c: "#b45309", detail: ["<i>Patró curt que es repeteix sense parar.</i>", "Exemple: PUM-PUM-CLAP.", "Com més curt i clar, més gent s'hi afegeix."] },
      { session: 1, icon: "🌊", label: "Sincronització", c: "#8b5cf6", detail: ["Amb un pols <b>estable</b>, el cervell preveu el cop següent.", "Per això piquem de mans <b>alhora</b> sense assajar."] },

      { session: 2, icon: "👑", label: "De la coronació a l'estadi", c: "#2563eb", detail: ["<b>1727</b>: Händel compon «Zadok the Priest» per a la coronació de Jordi II.", "<b>1992</b>: Tony Britten s'hi inspira per a l'himne de la Champions."] },
      { session: 2, icon: "🎺", label: "Les armes del Barroc", c: "#b45309", tag: "1600-1750", detail: ["<b>Cadència V-I</b>: tensió que arriba a casa.", "<b>Contrast dinàmic</b>: de fluix a fort.", "<b>Trompetes naturals</b>: so brillant, sense pistons."] },
      { session: 2, icon: "🛡️", label: "L'escut", c: "#0f7a37", detail: ["<b>1 símbol</b> amb significat.", "<b>2 colors</b> amb molt contrast.", "S'ha de reconèixer en <b>1 segon</b>."] },
      { session: 2, icon: "📜", label: "El relat", c: "#be123c", detail: ["<b>Relat</b>: qui + per què + contra què.", "<b>Lema</b>: 6 paraules com a màxim.", "<b>Leitmotiv</b>: motiu musical curt que identifica algú."] },

      { session: 3, icon: "✍️", label: "Contrafactum", c: "#8b5cf6", detail: ["<i>Lletra nova sobre una melodia que ja existeix.</i>", "Cada <b>nota</b> necessita la seva <b>síl·laba</b>."] },
      { session: 3, icon: "📏", label: "Les 4 regles del càntic", c: "#be123c", detail: ["<b>8 paraules</b> per vers, com a màxim.", "Rima <b>AABB</b> o <b>ABAB</b>.", "El nom del club, <b>2 vegades</b>.", "Un <b>Lo-lo-lo</b>."] },
      { session: 3, icon: "🔊", label: "Emmascarament", c: "#b45309", detail: ["Un so fort <b>en tapa</b> un altre que ocupa les mateixes freqüències.", "Per això una veu sola no se sent en un estadi ple, i una trompeta sí."] },
      { session: 3, icon: "🎚️", label: "Les capes de l'himne", c: "#0f7a37", tag: "60·100·70", detail: ["<b>Ritme</b>: la base.", "<b>Veu</b>: la lletra, per davant de tot.", "<b>Cor</b>: el Lo-lo-lo, doblat perquè soni a més gent."] },

      { session: 4, icon: "🏆", label: "L'himne del club", detail: ["<b>Aprèn → Fitxa i lletra → Assaig → Himne → Match Day</b>."] },
      { session: 4, icon: "✅", label: "Un himne vàlid", detail: ["Entre <b>20 i 60 segons</b>.", "S'hi senten <b>ritme, veu i cor</b>, a temps."] }
    ]
  },

  /* ==================== QUIZ "HAS ESCOLTAT?" ==================== */
  quiz: [
    { type: "mcq", q: "Quin tempo va millor perquè canti una grada sencera?", options: ["60 BPM", "115 BPM", "175 BPM", "És igual"], correct: 1 },
    { type: "mcq", q: "Què vol dir la cadència V-I?", options: ["Que la música s'accelera", "Que la tensió es resol i sona a final", "Que canten cinc persones i després una", "Que la melodia és trista"], correct: 1 },
    { type: "tf", q: "Un ostinato és un patró curt que es repeteix.", correct: true },
    { type: "tf", q: "Gairebé tots els càntics de grada tenen una melodia nova, inventada de zero.", correct: false },
    { type: "open", q: "Com es diu posar lletra nova a una melodia que ja existeix?", keywords: ["contrafactum"] },
    { type: "open", q: "Digues una de les tres capes d'un himne de grada.", keywords: ["ritme", "veu", "cor", "beat", "base"] }
  ],

  sessions: [
    /* ==================== SESSIÓ 1 ==================== */
    {
      id: "s1", number: 1, code: "EXP-01",
      title: "El batec de la grada", subtitle: "Pols, BPM i ostinato",
      icon: "🥁", accent: "#0F7A37",
      summary: "Per què milers de persones piquen de mans alhora sense haver assajat mai.",
      jocs: [
        { title: "Repàs: El batec de la grada", icon: "🧩", type: "Parelles · ordena · BPM · encreuats · V/F", url: "games/repas/index.html?s=s1" },
        { title: "El pols de la classe", icon: "⏱️", type: "Compta els teus batecs · calcula els BPM", url: "games/pols_classe/index.html", mode: "aula" },
        { title: "L'onada perfecta", icon: "🌊", type: "Ritme · toca a temps", url: "games/onada_perfecta/index.html" },
        { title: "La cursa del tempo", icon: "🏁", type: "Oïda · compta i troba el BPM", url: "games/tempo_racer/index.html" }
      ],
      pages: [
        { label: "La connexió", blocks: [
          { type: "lead", text: "La música és a tot arreu, a l'esport: abans, durant i després del partit. I cada vegada hi fa una <strong>feina diferent</strong>." },
          { type: "grid", items: [
            { icon: "🏟️", title: "Himnes", text: "Donen <strong>identitat</strong>. Sonen quan surten els equips." },
            { icon: "📣", title: "Càntics de grada", text: "Els crea i els canta <strong>el públic</strong> per animar." },
            { icon: "🎧", title: "Música d'entrenament", text: "Un ritme constant ajuda a <strong>mantenir l'esforç</strong>." },
            { icon: "🎉", title: "Celebracions", text: "Uns segons de música que diuen: <strong>hem guanyat</strong>." }
          ]},
          { type: "image", src: "assets/img/grada_kop.jpg", alt: "La grada del Kop, a l'estadi d'Anfield, plena de gent",
            caption: "El Kop d'Anfield (Liverpool). Milers de veus alhora, sense director.", credit: "geograph.org.uk · Wikimedia Commons · CC BY-SA 2.0" },
          { type: "aside", text: "«You'll Never Walk Alone», l'himne del Liverpool, no es va escriure per al futbol: ve d'un musical de Broadway de 1945. La grada el va adoptar als anys seixanta." }
        ]},
        { label: "Pols i BPM", blocks: [
          { type: "lead", text: "Tota la música que es pot picar amb el peu té un <strong>pols</strong>: un cop que es repeteix sempre a la mateixa distància, com el del teu cor." },
          { type: "define", term: "Definició · BPM", text: "<strong>Batecs per minut</strong>: quants polsos hi ha en un minut. Com més BPM, més ràpida és la música." },
          { type: "flow", title: "Com es calculen els BPM", steps: [
            { icon: "⏱️", name: "1 · Compta", text: "Compta els batecs durant 15 segons." },
            { icon: "✍️", name: "2 · Multiplica", text: "Multiplica per 4: un minut té quatre trossos de 15 segons." },
            { icon: "✅", name: "3 · Ja ho tens", text: "28 batecs × 4 = 112 BPM." }
          ]},
          { type: "grid", chips: true, items: [
            { icon: "😌", c: "#2563eb", title: "Uns 70 BPM", text: "El cor en repòs (de 60 a 100 és normal)." },
            { icon: "📣", c: "#0f7a37", title: "De 100 a 130 BPM", text: "Tempo de grada: viu i fàcil de picar." },
            { icon: "😖", c: "#dc2626", title: "Més de 130 BPM", text: "Massa ràpid: tu hi arribes, però costa que milers de persones vagin juntes." }
          ]},
          { type: "activity", code: "1.1", title: "El pols de la classe", place: "A classe", objectiu: "Mesurar el teu pols i calcular-ne els BPM.",
            enunciat: "Busca't el pols al coll o al canell. La pantalla marca <strong>15 segons</strong>: compta els batecs i multiplica per 4. Es fa <strong>dues vegades</strong>: en repòs i després de mig minut de moviment. Si no vols moure't o no et trobes el pols, fas de cronometrador/a i calcules amb les dades d'exemple." },
          { type: "game", icon: "⏱️", title: "El pols de la classe", mode: "aula", desc: "El rellotge de 15 segons, la línia de BPM i el full per imprimir.", url: "games/pols_classe/index.html" }
        ]},
        { label: "L'ostinato", blocks: [
          { type: "lead", text: "Què fa que tothom s'hi afegeixi? Un patró tan curt que, quan l'has sentit dues vegades, <strong>ja te'l saps</strong>." },
          { type: "define", term: "Definició · Ostinato", text: "Patró rítmic o melòdic <strong>curt que es repeteix</strong> sense parar. El més famós dels estadis: <strong>PUM-PUM-CLAP</strong>, el de «We Will Rock You» (Queen, 1977)." },
          { type: "flow", title: "Com s'encomana un ritme", steps: [
            { icon: "🥁", name: "Un patró curt", text: "Algú comença i no para." },
            { icon: "🧠", name: "El cervell preveu", text: "Amb un pols estable, sap quan vindrà el cop següent." },
            { icon: "🌊", name: "Sincronització", text: "Cada vegada més gent pica al mateix moment." }
          ]},
          { type: "game", icon: "🌊", title: "Tota la grada alhora", desc: "Tres proves per trobar què fa que una grada piqui junta: el ritme, l'escolta i el tempo.", url: "Sincronia_Grada/index.html",
            repte: { min: 8, items: [
              "Quin patró fa que la grada es posi d'acord <b>més de pressa</b>? Com és?",
              "Tria el patró més complicat. Què li passa a la grada?",
              "Explica amb les teves paraules què vol dir <b>sincronització</b>."
            ] } },
          { type: "activity", inline: true, code: "", title: "El contagi", place: "A classe", objectiu: "Veure com un ritme s'encomana de debò.",
            enunciat: "Una persona (qui vulgui) pica PUM-PUM-CLAP a la taula. Ningú no diu res: cadascú s'hi afegeix quan ho senti. Cronometreu quant triga la classe a anar a una. Repetiu-ho amb un patró llarg i estrany. Qui no vulgui picar, porta el cronòmetre." }
        ]},
        { label: "El vostre ritme", blocks: [
          { type: "lead", text: "Primera peça del vostre club: el <strong>Ritme Base</strong>, un ostinato de <strong>dos compassos</strong> amb bombo i palmes. El fareu servir a l'himne." },
          { type: "factbox", check: true, title: "Un bon Ritme Base", items: [
            "Es pot picar amb <b>les mans i els peus</b>.",
            "Va entre <b>100 i 130 BPM</b>.",
            "Té <b>espais buits</b>: si ho omples tot, ningú no el pot seguir.",
            "Quan l'has sentit <b>dues vegades</b>, ja te'l saps."
          ]},
          { type: "game", icon: "🥁", title: "El Ritme Base", desc: "Encén les caselles de bombo i de palmes, tria el BPM i escolta. Quan us agradi, ja està: es desa sol.", url: "Sequenciador_Ostinato/index.html",
            repte: { min: 10, items: [
              "Quin BPM heu triat, i <b>per què</b>?",
              "En quins temps sona el <b>bombo</b>? I les <b>palmes</b>?",
              "Pica'l a la taula amb algú que no l'hagi sentit. Quantes voltes ha necessitat per seguir-lo?"
            ] } }
        ]},
        { label: "🗺️ Mapa", blocks: [ { type: "map-global" } ] }
      ]
    },

    /* ==================== SESSIÓ 2 ==================== */
    {
      id: "s2", number: 2, code: "EXP-02",
      title: "Un himne i un escut", subtitle: "El Barroc, la Champions i la identitat d'un club",
      icon: "🏆", accent: "#2563EB",
      summary: "Com un músic de fa 300 anys va acabar als estadis, i com es fa un club que es reconeix en un segon.",
      jocs: [
        { title: "Repàs: Un himne i un escut", icon: "🧩", type: "Línia del temps · parelles · casos · V/F", url: "games/repas/index.html?s=s2" },
        { title: "La corba de l'himne", icon: "📈", type: "Escolta i dibuixa la tensió", url: "games/corba_himne/index.html", mode: "aula" },
        { title: "Simon barroc", icon: "🎺", type: "Memòria, orella i clímax", url: "games/simon_barroc/index.html" },
        { title: "De qui és aquest leitmotiv?", icon: "🎬", type: "Oïda · motius i identitat", url: "games/leitmotiv/index.html" }
      ],
      pages: [
        { label: "Del rei a la Champions", blocks: [
          { type: "lead", text: "L'himne més conegut del futbol europeu té avi: una peça escrita <strong>per coronar un rei</strong>, fa gairebé 300 anys." },
          { type: "flow", title: "De la coronació a l'estadi", steps: [
            { icon: "👑", name: "1727 · Händel", text: "Compon «Zadok the Priest» per a la coronació del rei Jordi II d'Anglaterra." },
            { icon: "🎼", name: "1992 · Tony Britten", text: "La UEFA li encarrega un himne. S'inspira en Händel." },
            { icon: "🏟️", name: "Avui", text: "Sona abans de cada partit de la Champions." }
          ]},
          { type: "video", id: "5xWhclVLQyI", title: "Zadok the Priest, de Händel",
            caption: "Escolta el començament: els violins pugen a poc a poc, sense pressa… fins que entra el cor de cop.", credit: "YouTube · si no es veu, el professor el posa al projector" },
          { type: "image", src: "assets/img/handel.jpg", contain: true, alt: "Retrat de Georg Friedrich Händel amb perruca",
            caption: "Georg Friedrich Händel (1685-1759).", credit: "Balthasar Denner · Wikimedia Commons · domini públic" },
          { type: "aside", text: "«Zadok the Priest» ha sonat a totes les coronacions britàniques des de 1727. L'última, la de Carles III, l'any 2023." }
        ]},
        { label: "Per què sona èpic", blocks: [
          { type: "lead", text: "Händel era un compositor del <strong>Barroc</strong> (1600-1750), com Bach i Vivaldi. Aquests són els tres trucs que encara fan servir els himnes." },
          { type: "grid", items: [
            { icon: "🎯", title: "Cadència V-I", text: "Dos acords seguits: el primer (V) crea <strong>tensió</strong> i el segon (I) és <strong>arribar a casa</strong>. Per això sona a final." },
            { icon: "🔊", title: "Contrast dinàmic", text: "Passar de <strong>piano</strong> (fluix) a <strong>forte</strong> (fort). Com més fluix és abans, més impressiona després." },
            { icon: "🎺", title: "Trompeta natural", text: "No té pistons: les notes es fan amb els llavis. El so és <strong>brillant</strong> i se sent de lluny." }
          ]},
          { type: "image", src: "assets/img/trompeta_barroca.jpg", contain: true, alt: "Una trompeta natural barroca, sense pistons",
            caption: "Trompeta natural (rèplica). Fixa't que no té pistons.", credit: "Wikimedia Commons · CC BY-SA 3.0" },
          { type: "activity", code: "2.1", title: "La corba de l'himne", place: "A classe", objectiu: "Dibuixar com creix la tensió i trobar el clímax.",
            enunciat: "Sona l'inici de «Zadok the Priest», partit en <strong>8 trams</strong>. A cada tram fas un punt al full: de 0 (calma) a 5 (pell de gallina). Al final uneixes els punts, marques el <strong>clímax</strong> amb una X i encercles <strong>què l'ha fet pujar</strong>. No hi ha corba correcta: és la teva." },
          { type: "game", icon: "📈", title: "La corba de l'himne", mode: "aula", desc: "El rellotge dels 8 trams, l'àudio i el full per imprimir.", url: "games/corba_himne/index.html" }
        ]},
        { label: "L'escut", blocks: [
          { type: "lead", text: "Reconeixes un amic per la veu en un segon. Un club ha de fer el mateix <strong>amb la vista</strong>." },
          { type: "grid", items: [
            { icon: "🛡️", title: "1 símbol", text: "Un de sol, gran i amb <strong>significat</strong>. No sis coses apilades." },
            { icon: "🎨", title: "2 colors", text: "Dos colors principals. Més colors, menys força." },
            { icon: "🔎", title: "Contrast", text: "Un <strong>clar</strong> i un <strong>fosc</strong>, perquè es vegi des de l'altra punta." }
          ]},
          { type: "image", src: "assets/img/tifo_ultras.jpg", alt: "Una grada sencera forma un dibuix gegant amb cartolines",
            caption: "Un tifo: la grada sencera convertida en un dibuix.", credit: "Andygug · Wikimedia Commons · CC BY-SA 3.0" },
          { type: "activity", inline: true, code: "", title: "La prova del segon", place: "A classe", objectiu: "Comprovar si un escut s'entén de pressa.",
            enunciat: "Fes un esbós en un minut. Ensenya'l <strong>un segon</strong> a la persona del costat i tapa'l. Què hi ha vist? Si no ho sap dir, treu-hi coses." }
        ]},
        { label: "El relat i el lema", blocks: [
          { type: "lead", text: "Un club sense història és només una samarreta. El relat es construeix amb <strong>tres peces</strong>." },
          { type: "flow", title: "El relat del club", steps: [
            { icon: "🤝", name: "Qui", text: "Qui el va fundar." },
            { icon: "💡", name: "Per què", text: "Quina idea o quin somni tenia." },
            { icon: "🛡️", name: "Contra què", text: "Què havien de vèncer: la por, l'avorriment, la foscor… mai persones." }
          ]},
          { type: "grid", items: [
            { icon: "📣", title: "Lema", text: "Una frase de <strong>6 paraules o menys</strong> que es pugui cridar." },
            { icon: "🎬", title: "Leitmotiv", text: "Un <strong>motiu musical curt</strong> que identifica algú. El sents i ja saps qui arriba. Al segle XIX, Wagner en feia un per a cada personatge de les seves òperes." }
          ]},
          { type: "factbox", title: "Un exemple: Els Far", items: [
            "<b>Qui</b>: els veïns d'un barri de port.",
            "<b>Per què</b>: el far es va espatllar i van fer llum amb llanternes perquè les barques tornessin.",
            "<b>Contra què</b>: contra la foscor.",
            "<b>Lema</b>: «Els Far no s'apaguen» (4 paraules)."
          ]},
          { type: "game", icon: "🛡️", title: "El nostre club", desc: "Nom, esport, escut, colors, lema i relat. Avui, 12 minuts per començar-lo; l'acabeu a la Fase 2.", url: "Generador_Relat/index.html",
            repte: { min: 12, items: [
              "Quin <b>símbol</b> heu triat i què vol dir?",
              "El vostre lema: quantes paraules té? Es pot <b>cridar</b>?",
              "Escriviu el relat en tres frases: <b>qui, per què i contra què</b>."
            ] } }
        ]},
        { label: "🗺️ Mapa", blocks: [ { type: "map-global" } ] }
      ]
    },

    /* ==================== SESSIÓ 3 ==================== */
    {
      id: "s3", number: 3, code: "EXP-03",
      title: "La veu de l'estadi", subtitle: "Del càntic a la mescla",
      icon: "🎙️", accent: "#7C3AED",
      summary: "Com s'escriu un càntic que tothom sap cantar i com s'ordenen els sons perquè s'entengui.",
      jocs: [
        { title: "Repàs: La veu de l'estadi", icon: "🧩", type: "Rimes · capes · decisions · V/F", url: "games/repas/index.html?s=s3" },
        { title: "Rimadoku de grada", icon: "✍️", type: "Trencaclosques de rimes", url: "games/rimadoku/index.html" },
        { title: "El cap de grada", icon: "📣", type: "Dirigeix les capes", url: "games/extra/capo/index.html" }
      ],
      pages: [
        { label: "El secret dels càntics", blocks: [
          { type: "lead", text: "Gairebé cap càntic té una melodia nova. La grada agafa una cançó que tothom sap i <strong>li canvia la lletra</strong>." },
          { type: "define", term: "Definició · Contrafactum", text: "Posar <strong>lletra nova</strong> a una <strong>melodia que ja existeix</strong>. Es fa des de l'edat mitjana, i cada cap de setmana als estadis." },
          { type: "flow", title: "Cada nota, la seva síl·laba", steps: [
            { icon: "🎼", name: "La melodia", text: "«Oh when the saints» té 4 notes." },
            { icon: "✍️", name: "La lletra nova", text: "Calen 4 síl·labes: «Els Far, Els Far»." },
            { icon: "🗣️", name: "Canta-la", text: "Si has de córrer, en sobren. Si t'has d'esperar, en falten." }
          ]},
          { type: "aside", text: "El «po, po-po-po, po, po, po» que se sent a tants camps és el riff de «Seven Nation Army», de The White Stripes (2003). El van adoptar els aficionats, no el grup." }
        ]},
        { label: "Les 4 regles", blocks: [
          { type: "lead", text: "Un full en blanc fa por. Amb <strong>quatre regles</strong>, ja saps per on començar." },
          { type: "factbox", check: true, title: "Les 4 regles del càntic", items: [
            "Cada vers té <b>8 paraules com a màxim</b>.",
            "Els versos <b>rimen</b>: AABB (1-2 i 3-4) o ABAB (1-3 i 2-4).",
            "El <b>nom del club</b> surt almenys <b>2 vegades</b>.",
            "Hi ha almenys un <b>Lo-lo-lo</b>."
          ]},
          { type: "grid", chips: true, items: [
            { icon: "🗣️", c: "#7c3aed", title: "Per què Lo-lo-lo?", text: "No és cap idioma: tothom el pot cantar." },
            { icon: "🔊", c: "#b45309", title: "La vocal O", text: "Obre la boca i fa sortir la veu." },
            { icon: "😌", c: "#0f7a37", title: "La consonant L", text: "Suau: no talla l'aire." }
          ]},
          { type: "game", icon: "✍️", title: "La Fàbrica de Càntics", desc: "Trieu la melodia, escriviu una síl·laba per nota i comproveu les 4 regles. Avui, un primer vers; la resta, a la Fase 2.", url: "Fabrica_Cantics/index.html",
            repte: { min: 12, items: [
              "Quina <b>melodia</b> heu triat? Per què va bé per al vostre club?",
              "Escriviu el <b>primer vers</b>: quantes síl·labes té?",
              "Hi ha una síl·laba per a <b>cada nota</b>? Si no, què heu canviat?"
            ] } }
        ]},
        { label: "Fer-se sentir", blocks: [
          { type: "lead", text: "En un estadi ple, una veu sola no se sent i una trompeta sí. No és només qüestió de volum: compta <strong>quines freqüències</strong> ocupa cada so." },
          { type: "image", src: "assets/img/ones_freq.svg", contain: true, alt: "Ones de freqüències diferents: com més juntes, més agut el so",
            caption: "Hz = vibracions per segon. Com més Hz, més agut.", credit: "Wikimedia Commons · domini públic" },
          { type: "define", term: "Definició · Emmascarament", text: "Un so fort <strong>en tapa</strong> un altre quan ocupen les <strong>mateixes freqüències</strong>." },
          { type: "grid", chips: true, items: [
            { icon: "🥁", c: "#b45309", title: "Bombo", text: "Molt greu. El notes al cos i queda sota les veus." },
            { icon: "🗣️", c: "#2563eb", title: "Milers de veus", text: "Omplen el mig: aquí s'hi tapen moltes coses." },
            { icon: "🎺", c: "#7c3aed", title: "Trompeta", text: "Els seus harmònics arriben on l'oïda és molt sensible (2.000-5.000 Hz)." }
          ]},
          { type: "game", icon: "🔊", title: "El Mur de So", desc: "Tres reptes: feu que se senti cada so de l'estadi i mireu quines freqüències ocupa.", url: "Mur_de_So/index.html",
            repte: { min: 8, items: [
              "Amb la grada al màxim, quin so <b>es continua sentint</b>? Quin desapareix?",
              "Quins dos sons ocupen <b>la mateixa zona</b>?",
              "Explica què és l'<b>emmascarament</b> amb un exemple de casa teva."
            ] } }
        ]},
        { label: "Les capes", blocks: [
          { type: "lead", text: "Un himne són <strong>capes de so</strong>, una sobre l'altra. Al DAW, cada capa és una <strong>pista</strong> amb el seu volum." },
          { type: "flow", title: "Les tres capes", steps: [
            { icon: "🥁", name: "Ritme · 60 %", text: "El vostre Ritme Base. Sosté, però no tapa." },
            { icon: "🎤", name: "Veu · 100 %", text: "La lletra. Ha de ser la més clara." },
            { icon: "📣", name: "Cor · 70 %", text: "El Lo-lo-lo. Omple i fa gran." }
          ]},
          { type: "define", term: "Definició · Doblar", text: "Gravar o copiar la mateixa veu <strong>més d'una vegada</strong>, una a l'esquerra i l'altra a la dreta. Quatre persones sonen a grada." },
          { type: "image", src: "assets/img/mixing_console.jpg", alt: "Els faders d'una taula de mescles d'estudi",
            caption: "Mesclar és decidir el volum de cada pista.", credit: "Flickr · Wikimedia Commons · CC BY 2.0" },
          { type: "activity", code: "3.1", title: "La taula de mescles humana", place: "A classe", objectiu: "Sentir què passa quan una capa en tapa una altra.",
            enunciat: "La classe es parteix en tres grups, des del lloc: ritme (taula), veu (la lletra d'Els Far) i cor (Lo-lo-lo). Una persona fa de <strong>taula de mescles</strong>: puja o baixa la mà davant de cada grup. Quan s'entén la lletra? Qui no vulgui cantar, fa ritme o de taula." },
          { type: "aside", text: "Un estadi té molta reverberació: el so rebota i triga uns segons a apagar-se. Per això els càntics tenen poques paraules i notes llargues: una lletra atapeïda es convertiria en una pasta de so." }
        ]},
        { label: "🗺️ Mapa", blocks: [ { type: "map-global" } ] }
      ]
    },

    /* ==================== SESSIÓ 4 · PROJECTE FINAL ==================== */
    {
      id: "s4", number: 4, code: "PROJECTE FINAL",
      title: "L'himne del club", subtitle: "Fundeu un club i feu que soni",
      icon: "🏟️", accent: "#BE123C",
      summary: "En equips de 3 o 4: el vostre club, la seva lletra i el seu himne acabat, en 5 fases.",
      jocs: [],
      pages: [
        { label: "Per què un himne?", blocks: [
          { type: "audio", src: "assets/audio/els_far_himne.mp3", title: "▶ Escolta-ho primer", text: "Això és el que fareu: l'himne d'Els Far, un club inventat de rem. S'hi senten el ritme, la veu i el cor." },
          { type: "image", src: "games/_comu/img/dib_far.webp", alt: "Un far il·lumina el mar i un poble de costa al capvespre",
            caption: "El port d'Els Far, el club de rem de l'exemple.", credit: "Il·lustració feta amb IA" },
          { type: "factbox", title: "⏱️ Repte de 30 segons", items: [
            "Torna-ho a escoltar i <b>pica el pols</b> amb un dit.",
            "Quantes vegades has sentit el <b>nom del club</b>?",
            "Quina part podries cantar <b>ara mateix</b>? Aquesta és la feina d'un himne."
          ]},
          { type: "lead", text: "Un himne fa que un grup de persones es converteixi en <strong>un equip</strong>. No cal que sigui difícil ni que canteu bé: cal que tothom s'hi pugui <strong>afegir a la segona volta</strong>." },
          { type: "quote", text: "Un pols clar, una melodia coneguda i una lletra que només podria ser vostra." }
        ]},
        { label: "El projecte", blocks: [
          { type: "lead", text: "En <strong>equips de 3 o 4</strong> inventeu un club, de l'esport que vulgueu, i feu el seu <strong>himne</strong>: entre <strong>20 i 60 segons</strong>." },
          { type: "flow", title: "5 fases", steps: [
            { icon: "👀", name: "1 · Aprèn", text: "1 classe: escolteu Els Far i en descobriu els trucs." },
            { icon: "✍️", name: "2 · El club i la lletra", text: "1 classe: ompliu la fitxa → PDF." },
            { icon: "🎧", name: "3 · Assaig al DAW", text: "1 classe: munteu l'himne d'Els Far, pas a pas." },
            { icon: "🎚️", name: "4 · El vostre himne", text: "1 classe o 2: graveu, munteu i exporteu." },
            { icon: "🏆", name: "5 · Match Day", text: "Mitja classe: els himnes sonen i es funden els clubs." }
          ]},
          { type: "flow", title: "Com sona l'himne", steps: [
            { icon: "🥁", name: "El ritme", text: "El vostre Ritme Base, de principi a fi. Sosté tota la resta." },
            { icon: "🎤", name: "La lletra", text: "Els 4 versos, cantats o parlats a ritme." },
            { icon: "📣", name: "El cor", text: "El Lo-lo-lo, doblat perquè soni a més gent." },
            { icon: "🎯", name: "Final", text: "Tot junt i una parada neta." }
          ]},
          { type: "grid", chips: true, items: [
            { icon: "📣", c: "#be123c", title: "Cap de grada", text: "Compta l'entrada i mira que tothom sàpiga què fa." },
            { icon: "🥁", c: "#b45309", title: "Bombo", text: "Porta el ritme i maneja el DAW." },
            { icon: "🎤", c: "#2563eb", title: "Veu", text: "Canta o diu la lletra. Pot ser més d'una persona." },
            { icon: "📋", c: "#0f7a37", title: "Delegat/da", text: "Mesura la durada, repassa les regles i ho puja tot. No cal cantar." }
          ]},
          { type: "factbox", title: "📖 Paraules clau", items: [
            "🥁 <b>Ritme Base</b>: el vostre ostinato de dos compassos.",
            "✍️ <b>Contrafactum</b>: lletra nova en una melodia coneguda.",
            "🎚️ <b>DAW</b>: el programa per gravar i muntar àudio.",
            "🎵 <b>Melodia guia</b>: un instrument que toca la melodia perquè no us perdeu. Al final es pot apagar.",
            "📣 <b>Doblar</b>: posar la mateixa veu dues vegades perquè soni a més gent."
          ]},
          { type: "factbox", title: "🔒 Per a tothom", items: [
            "<b>Ningú no canta sol ni surt davant si no vol.</b> Podeu gravar tots alhora, parlar la lletra a ritme o fer només el ritme.",
            "La lletra pot ser <b>en qualsevol llengua</b>, o barrejar-ne.",
            "L'himne sona al Match Day <b>només si l'equip ho vol</b>. Si no, l'escolta el professor.",
            "El club és inventat: <b>cap insult</b> a ningú, tampoc a un rival.",
            "Si falta algú o no us funciona el micro, <b>digueu-ho al professor</b>: hi ha pla B."
          ]},
          { type: "factbox", title: "📊 Què s'avalua", items: [
            "<b>Entregueu 2 coses al Moodle, una per equip:</b> la fitxa del club amb la lletra (PDF) i l'himne (MP3).",
            "<b>Fitxa i lletra · 40 %</b>: escut amb 1 símbol i 2 colors · lema de 6 paraules o menys · relat amb qui, per què i contra què · les 4 regles del càntic.",
            "<b>Himne · 60 %</b>: el pols és clar i no es perd · s'entén la lletra · s'hi senten ritme, veu i cor · dura entre 20 i 60 segons.",
            "<b>No es puntua</b> si canteu afinats ni si teniu bona veu.",
            "<b>⭐ Extra</b>: una entrada o un final fet per vosaltres amb un altre instrument o un loop."
          ]}
        ]},
        { label: "👀 Fase 1 · Aprèn amb Els Far", blocks: [
          { type: "lead", text: "<strong>A classe · 1 sessió.</strong> Abans de fer el vostre, desmunteu un himne que ja funciona." },
          { type: "flow", title: "Avui fas això", steps: [
            { icon: "🎧", name: "1 · Escolta", text: "L'himne d'Els Far, sencer." },
            { icon: "🎚️", name: "2 · Desmunta", text: "Apaga i encén cada capa." },
            { icon: "🔎", name: "3 · Respon", text: "10 preguntes curtes." },
            { icon: "✍️", name: "4 · Assaja", text: "Feu un vers de prova a la Fàbrica." }
          ]},
          { type: "game", icon: "👀", title: "Aprèn amb Els Far", desc: "El seu club, l'himne per capes i 10 preguntes. Al final, el botó us porta a la Fàbrica de Càntics.", url: "games/els_far/index.html" },
          { type: "game", icon: "✍️", title: "La Fàbrica de Càntics · assaig", desc: "Proveu un vers amb el vostre club: una síl·laba per nota. És una prova: no s'entrega.", url: "Fabrica_Cantics/index.html" },
          { type: "aside", text: "El truc d'Els Far: el primer vers és quasi tot <strong>nom del club</strong>. Qui no sap la lletra, ja en canta la meitat." }
        ]},
        { label: "✍️ Fase 2 · El club i la lletra", blocks: [
          { type: "lead", text: "<strong>A classe · 1 sessió.</strong> Ara de debò. Repartiu-vos la feina: <strong>dues persones fan el club</strong> i <strong>dues, la lletra</strong>. Si feu servir dos ordinadors, al final ho ajunteu a l'Acta del club." },
          { type: "flow", title: "Pas a pas", steps: [
            { icon: "🛡️", name: "1 · El club", text: "Nom, escut, colors, lema i relat." },
            { icon: "🥁", name: "2 · El ritme", text: "Reviseu el vostre Ritme Base." },
            { icon: "✍️", name: "3 · La lletra", text: "4 versos amb les 4 regles." },
            { icon: "📄", name: "4 · La fitxa", text: "Ho ajunteu, deseu en PDF i al Moodle." }
          ]},
          { type: "game", icon: "🛡️", title: "1 · El nostre club", desc: "Escut, colors, lema i relat.", url: "Generador_Relat/index.html" },
          { type: "game", icon: "🥁", title: "2 · El Ritme Base", desc: "Si ja el teniu de la sessió 1, només cal escoltar-lo.", url: "Sequenciador_Ostinato/index.html" },
          { type: "game", icon: "✍️", title: "3 · La lletra", desc: "Melodia, síl·labes, rimes i les 4 regles.", url: "Fabrica_Cantics/index.html",
            repte: { min: 25, items: [
              "Marca les <b>rimes</b>: és AABB o ABAB?",
              "Quina regla us ha costat més? Com ho heu arreglat?"
            ] } },
          { type: "game", icon: "📄", title: "4 · L'Acta del club", desc: "Ajunta tot el que heu desat en una fitxa i la baixa en PDF. Si treballeu en dos ordinadors, aquí es passa el club de l'un a l'altre.", url: "stadium.html" },
          { type: "text", text: "Preferiu escriure en un document? Teniu la <a href=\"assets/docs/Plantilla_himne_club.docx\" target=\"_blank\" rel=\"noopener\"><strong>plantilla de Word</strong></a>: les mateixes caselles, el mateix entregable." },
          { type: "define", term: "Entregable 1 de 2", text: "La fitxa del club amb la lletra (PDF), pujada al Moodle. Una per equip." }
        ]},
        { label: "🎧 Fase 3 · Assaig al DAW", blocks: [
          { type: "lead", text: "<strong>A classe · 1 sessió.</strong> Munteu l'himne d'Els Far amb els seus àudios. Així, quan graveu el vostre, <strong>ja sabreu on és tot</strong>." },
          { type: "flow", title: "Avui fas això", steps: [
            { icon: "🎬", name: "1 · Mira", text: "El tutorial, un cop sencer." },
            { icon: "🎧", name: "2 · Munta", text: "L'himne d'Els Far, pas a pas." }
          ]},
          { type: "videofile", src: "assets/video/tutorial_himne.mp4", title: "▶ Mira el tutorial (amb so)", text: "Tots els passos, un darrere l'altre." },
          { type: "game", icon: "🎧", title: "Assaig al DAW · Els Far", desc: "El projecte ja està preparat i un panell us diu cada pas. Si us equivoqueu: «← Enrere».", url: DAW + "#himne=assaig" },
          { type: "concept", icon: "🏁", title: "Quan l'exporteu, ja en sabeu", text: "A la Fase 4 fareu el mateix amb la vostra veu. L'assaig no s'entrega." }
        ]},
        { label: "🎚️ Fase 4 · El vostre himne", blocks: [
          { type: "lead", text: "<strong>A classe · 1 o 2 sessions.</strong> El DAW ja us espera amb el <strong>vostre Ritme Base</strong> i la <strong>melodia que heu triat</strong>. Falta la veu." },
          { type: "flow", title: "Avui fas això", steps: [
            { icon: "🎤", name: "1 · La veu", text: "Graveu la lletra, tots alhora si voleu." },
            { icon: "📣", name: "2 · El cor", text: "Graveu el Lo-lo-lo i dobleu-lo." },
            { icon: "🎚️", name: "3 · Els volums", text: "Ritme 60, veu 100, cor 70. Després, a orella." },
            { icon: "📄", name: "4 · Exporta", text: "MP3 i al Moodle." }
          ]},
          { type: "game", icon: "🎚️", title: "El nostre himne al DAW", desc: "Obriu-lo al mateix ordinador on heu desat el club: el ritme i la melodia hi surten sols.", url: DAW + "#himne=nou" },
          { type: "game", icon: "📄", title: "Guia pas a pas (PDF)", desc: "Tots els passos amb captures. La podeu tenir oberta al costat.", url: "HIMNE_PAS_A_PAS.pdf" },
          { type: "factbox", check: true, title: "Per gravar bé", items: [
            "<b>Auriculars</b> per a qui canta: si la base surt per l'altaveu, el micro la torna a gravar.",
            "Micro a <b>un pam</b> de la boca. Porta tancada.",
            "Feu una <b>prova de 5 segons</b> i escolteu-la.",
            "Entreu <b>després del compte enrere</b>: 1, 2, 3, 4."
          ]},
          { type: "factbox", title: "Si passa… → fes…", items: [
            "<b>El micro no funciona</b> → graveu amb el mòbil, envieu-vos l'àudio per correu i al DAW: Fitxer › Importa àudio.",
            "<b>Hi ha massa soroll a classe</b> → demaneu torn per gravar al passadís o a l'aula del costat.",
            "<b>La veu va tard</b> → arrossegueu el clip una mica a l'esquerra.",
            "<b>Us fa vergonya</b> → tots alhora, o parleu la lletra a ritme com si fos rap.",
            "<b>S'ha obert un club que no és el vostre</b> → a l'Acta del club, carregueu el vostre fitxer."
          ]},
          { type: "concept", icon: "💾", title: "Si no acabeu a classe: Fitxer › Desa", text: "Es baixa un fitxer <strong>.atd.json</strong> amb tot el muntatge. Deseu-lo al Drive i continueu un altre dia." },
          { type: "define", term: "Entregable 2 de 2", text: "L'himne acabat (MP3, entre 20 i 60 segons), pujat al Moodle. Un per equip." }
        ]},
        { label: "🏆 Fase 5 · Match Day", blocks: [
          { type: "lead", text: "<strong>A classe · mitja sessió.</strong> El professor posa els himnes i projecta l'Acta de cada club. Ningú no ha de sortir a parlar ni a cantar." },
          { type: "flow", title: "Avui fas això", steps: [
            { icon: "🏟️", name: "1 · Surt el club", text: "Es veu l'escut i algú llegeix el lema des del lloc." },
            { icon: "🎧", name: "2 · Sona l'himne", text: "La primera volta, escolteu." },
            { icon: "📣", name: "3 · La grada", text: "La segona volta, qui vol pica el ritme o canta el Lo-lo-lo." },
            { icon: "✍️", name: "4 · Una cosa bona", text: "Cada equip escriu als altres què se'ls ha quedat al cap." }
          ]},
          { type: "factbox", title: "Què dir d'un himne (i què no)", items: [
            "✅ «Se m'ha quedat el Lo-lo-lo.»",
            "✅ «El bombo del principi es reconeix de seguida.»",
            "✅ «M'agradaria sentir més la veu.»",
            "❌ Res sobre si algú canta bé o malament."
          ]},
          { type: "concept", icon: "🏆", title: "Club fundat", text: "Quan ha sonat l'himne i la grada ha respost, el club queda fundat oficialment." }
        ]}
      ]
    }
  ],

  /* ==================== REPÀS / EXAMEN ==================== */
  glossary: {
    id: "glossary", code: "REPÀS DE LA SA", title: "Glossari Resum",
    image: "games/_comu/img/dib_llibreta.webp",
    subtitle: "L'avaluació de la SA · Omplir buits", icon: "📖", accent: "#0F7A37",
    intro: "Fes el glossari resum de la SA (exercici d'omplir buits). Quan el tinguis acabat, puja una captura de pantalla amb el nom i la nota a la tasca del Moodle. Després fes els jocs que més t'agradin de la SA per repassar.",
    note: "Aquest glossari funciona com l'examen de la Situació d'Aprenentatge.",
    jocs: [ { title: "Glossari: Música i Esport", icon: "📝", type: "Omplir buits", url: "games/glossari/index.html" } ]
  },

  /* ==================== AVENTURA FINAL ==================== */
  adventure: {
    id: "aventura_examen", code: "AVENTURA FINAL", title: "Nit de Derbi",
    subtitle: "El repàs jugable de tota la SA", icon: "🏟️", accent: "#B45309",
    image: "games/_comu/img/dib_derbi.webp",
    card: "Portes el so de l'estadi la nit més important de l'any: 8 proves, un codi de megafonia i la teva acreditació.",
    intro: "Portes el so del club i arriba la nit del derbi. Per encendre l'estadi necessitaràs <strong>tota la teoria de la SA</strong>: el pols i l'ostinato, l'himne barroc, la identitat del club, els càntics i les capes. Cada prova superada et dona un número del <strong>codi de megafonia</strong> que fa sonar l'himne.",
    note: "És el repàs jugable de la SA (complementa el glossari-examen). Sense «Game Over»: si t'equivoques, una pausa de pocs segons i ho tornes a provar. En acabar, imprimeix la teva acreditació amb el teu nom.",
    jocs: [ { title: "Nit de Derbi", icon: "🏟️", type: "Aventura · Examen", url: "games/aventura_examen/index.html" } ]
  }
};
