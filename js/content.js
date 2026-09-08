/* ============================================================
   MÚSICA I ESPORT — "La banda sonora de l'estadi"
   Press Kit · Expedient de Club · Contingut teòric (SA)
   Model de dades del llibre interactiu.
   ------------------------------------------------------------
   Cada SESSIÓ = una jornada de l'expedient del club.
   Cada sessió té "pages" (làmines) i cada làmina té "blocks".
   Tipus de block:
     lead     -> paràgraf d'entrada (destacat)
     text     -> paràgraf normal (admet <strong>)
     concept  -> targeta de concepte { icon, title, text }
     grid     -> graella de concepts { items:[...] }
     aside    -> "Sabies que...?" (nota al marge)
     factbox  -> llista de dades clau { title, items:[...] }
     flow     -> diagrama de procés { steps:[...] }
     image    -> figura amb peu { src, alt, caption, credit, contain }
     activity -> activitat pràctica { code, title, objectiu, enunciat }
     game     -> accés a minijoc/simulador { icon, title, desc, url }
     quote    -> cita destacada
   ============================================================ */

const SA = {
  id: "musica_esport",
  title: "La banda sonora de l'estadi",
  subtitle: "Música i Esport",
  tag: "PRESS KIT · EXPEDIENT DE CLUB",
  cta: "Saltar a l'estadi",
  intro: "L'esport i la música són dos llenguatges universals que s'uneixen per transformar l'esforç físic en <strong>emoció col·lectiva</strong>. Descobrirem per què 50.000 persones canten alhora sense haver assajat mai, d'on surt l'himne de la Champions i com es fabriquen els càntics de grada de veritat.",
  mission: "La nostra missió final serà <strong>fundar el nostre propi club</strong> i construir el seu <strong>Press Kit</strong> complet: escut, colors, lema, història... i un himne original produït a BandLab.",

  /* ==================== MAPA CONCEPTUAL GLOBAL ====================
     Un unic mapa per tota la SA. Cada node porta "session": a la pestanya
     "Mapa" de cada sessio es veu l'esquelet complet, pero nomes els nodes
     de sessions <= actual estan il.luminats. */
  globalMap: {
    central: "La banda sonora de l'estadi · Música i Esport",
    nodes: [
{ session: 1, icon: "🎺", label: "Música i esport", detail: ["<b>Himnes</b>: donen identitat, sonen a l'entrada dels equips.", "<b>Càntics de grada</b>: el motor emocional, els crea la grada.", "<b>Música d'entrenament</b>: regula l'esforç.", "<b>Celebracions</b>: cada gol té la seva banda sonora."] },
      { session: 1, icon: "🥁", label: "Psicoacústica", detail: ["<b>BPM</b>: cor en repòs ≈ 70; marxa militar ≈ 120.", "<b>Ostinato</b>: patró curt repetit sense parar (el PUM-PUM-CLAP de Queen).", "<b>Psicoacústica</b>: com el so afecta el cervell i el comportament.", "<b>Sincronia de fase</b>: amb un BPM estable, la gent s'uneix sola."] },

      { session: 2, icon: "👑", label: "De la coronació a l'estadi", detail: ["<b>1727</b>: Händel compon «Zadok the Priest» per coronar Jordi II.", "<b>1992</b>: Tony Britten l'adapta per encàrrec de la UEFA.", "Cada nit de Champions sona a tots els estadis."] },
      { session: 2, icon: "🎻", label: "Les armes del Barroc", detail: ["<b>Barroc</b> (1600-1750): brillant, contrastat, molt expressiu.", "<b>Cadència V-I</b>: l'oïda la percep com a triomf.", "<b>Contrast dinàmic</b>: de suau a fort de cop, emoció sobtada.", "<b>Trompetes naturals</b>: sense pistons, tallen el soroll."] },

      { session: 3, icon: "🛡️", label: "El timbre visual", detail: ["La personalitat d'un símbol: reconeixible en <b>1 segon</b>.", "<b>Regla dels 2 colors</b>: màxim 2 dominants + 1 accent.", "<b>Contrast</b>: alt contrast = l'escut es llegeix des de l'altra punta.", "<b>Símbol únic</b>: un element dominant amb significat."] },
      { session: 3, icon: "📜", label: "El relat sagrat", detail: ["<b>Leitmotiv</b>: motiu curt que identifica algú sense veure'l.", "<b>Relat fundacional</b>: qui + per què + contra qui.", "<b>Lema</b>: ≤ 6 paraules i cridable. Més de 6 ja és un discurs.", "<b>Mitologia de club</b>: rivals, miracles i tradicions."] },

      { session: 4, icon: "✍️", label: "Contrafactum", detail: ["Posar <b>lletra nova</b> sobre una melodia existent.", "Es feia ja al Renaixement, i cada diumenge a totes les grades.", "<b>Mad Libs</b>: plantilla amb forats que omples amb el que ja tens.", "No crees del no-res: <b>executes</b>."] },
      { session: 4, icon: "🪜", label: "Les 4 restriccions", detail: ["Màxim <b>8 paraules</b> per vers.", "Ha de rimar en <b>parells (AABB)</b> o <b>creuada (ABAB)</b>.", "El nom del club hi surt almenys <b>2 vegades</b>.", "Inclou almenys un <b>Lo-lo-lo</b>.", "La restricció mata el foli en blanc."] },

      { session: 5, icon: "📻", label: "Freqüències que tallen", detail: ["<b>40-100 Hz</b>: bombos i greus. No els sents: els notes al pit.", "<b>100-400 Hz</b>: el cos del càntic.", "<b>200-800 Hz</b>: el brillant de la grada.", "<b>400-2.000 Hz</b>: trompetes, on l'oïda és més sensible."] },
      { session: 5, icon: "🗣️", label: "El Lo-lo-lo universal", detail: ["La <b>L</b> flueix sense esforç: cap oclusiva dura.", "La <b>O</b> és oberta i projecta sense cansar la gola.", "<b>Cap idioma</b>: el turista canta igual que el del barri.", "A alçades diferents neix un cor sense director."] },
      { session: 5, icon: "🎚️", label: "De l'ostinato a l'himne", detail: ["<b>Beat</b>: el ritme base a 120 BPM.", "<b>Veu principal</b>: la lletra de la Fàbrica de Càntics.", "<b>Cor</b>: el Lo-lo-lo doblat per simular multitud.", "<b>Mescla</b>: beat 60% · veu 100% · cor 70%.", "Durada vàlida: entre 20 i 60 segons."] }
    ]
  },

  sessions: [
    /* ==================== SESSIÓ 1 ==================== */
    {
      id: "s1",
      number: 1,
      code: "EXP-01",
      title: "El Batec de la Grada",
      subtitle: "Psicoacústica i Ostinato",
      icon: "🥁",
      accent: "#0E9AA7",
      summary: "Per què una grada sincronitza sola: BPM, ostinato i l'instint de ramat.",
      jocs: [
        { title: "L'Onada Perfecta", icon: "🌊", type: "Rhythm tapper", url: "games/onada_perfecta/index.html" },
        { title: "Tempo Racer d'Estadi", icon: "🏁", type: "Dedueix el BPM", url: "games/tempo_racer/index.html" }
      ],
      pages: [
        {
          label: "La connexió",
          blocks: [
            { type: "lead", text: "Per què cap gran final comença en silenci? Perquè la música converteix un partit en un ritual. Abans de tocar cap instrument, escoltem on viu la música dins de l'esport." },
            { type: "grid", items: [
              { icon: "🏟️", title: "Himnes", text: "Donen <strong>identitat</strong>: sonen a l'entrada dels equips i posen la pell de gallina." },
              { icon: "📣", title: "Càntics de grada", text: "Són el <strong>motor emocional</strong>: la grada els crea i els repeteix per empènyer l'equip." },
              { icon: "🎧", title: "Música d'entrenament", text: "Regula l'<strong>esforç</strong>: el ritme marca la intensitat de l'exercici." },
              { icon: "🎆", title: "Celebracions", text: "Marquen la <strong>victòria</strong>: cada gol té la seva banda sonora." }
            ]},
            { type: "image", src: "assets/img/grada_kop.jpg",
              alt: "La grada del Kop a Anfield plena de seguidors",
              caption: "El Kop d'Anfield (Liverpool): milers de veus cantant com una de sola, sense director ni assaig.",
              credit: "geograph.org.uk · Wikimedia Commons · CC BY-SA 2.0" },
            { type: "aside", text: "Molts atletes d'elit competeixen amb auriculars fins a l'últim segon: utilitzen la música per controlar el ritme cardíac i entrar en «la zona» de concentració màxima." }
          ]
        },
        {
          label: "Psicoacústica",
          blocks: [
            { type: "lead", text: "Per què 50.000 persones canten igual sense haver assajat? Quan el cervell detecta un ritme clar i estable, activa el mode ramat: el «jo» s'apaga i apareix el «nosaltres»." },
            { type: "grid", items: [
              { icon: "⏱️", title: "BPM", text: "<strong>Beats Per Minut</strong>: la velocitat d'un ritme. Cor en repòs ≈ 70 BPM · marxa militar ≈ 120 BPM." },
              { icon: "🔁", title: "Ostinato", text: "Patró rítmic <strong>curt que es repeteix</strong> sense parar. Ex: el PUM-PUM-CLAP de «We Will Rock You» (Queen)." },
              { icon: "🧠", title: "Psicoacústica", text: "Ciència que estudia <strong>com el so afecta el cervell</strong> i el comportament humà." },
              { icon: "🌊", title: "Sincronia de fase", text: "Quan el cervell detecta un BPM estable, la gent <strong>s'uneix al ritme</strong> de forma automàtica." }
            ]},
            { type: "aside", text: "L'ostinato no és música decorativa: és energia mecànica. Un patró curt i repetit crea un estat de trànsit col·lectiu — per això cap grada del món canta cançons complicades." },
            { type: "game", icon: "🌊", title: "Simulador · Sincronia de Grada", desc: "Engega un ostinato i puja l'acoblament: mira en 3D com milers d'espectadors passen del caos a un sol batec (mode ramat). Prova un patró massa complex i comprova que mai sincronitza.", url: "Sincronia_Grada/index.html" },
            { type: "activity", code: "1.1", title: "El pols de la classe", objectiu: "Sentir la sincronia de fase en directe.", enunciat: "Una persona comença un ostinato picant a la taula (ex: PUM-PUM-CLAP). Sense dir res, la resta s'hi va afegint quan el «senti». Cronometreu quant triga tota la classe a sincronitzar-se. Després proveu-ho amb un patró llarg i complicat: què passa?" }
          ]
        },
        {
          label: "El teu ritme",
          blocks: [
            { type: "text", text: "Cada club del món té un batec propi. Avui crearàs el teu: un <strong>ostinato de dos compassos</strong> amb bombo i clap. Aquest patró serà la <strong>primera peça del teu Press Kit</strong> i el reutilitzaràs quan produïm el beat a BandLab." },
            { type: "game", icon: "🥁", title: "Simulador · Sequenciador d'Ostinato", desc: "Activa passos de bombo i clap, tria el BPM i escolta el teu patró. Quan t'agradi, desa'l com a Ritme Base del club.", url: "Sequenciador_Ostinato/index.html" },
            { type: "aside", text: "El tempo ideal de grada és entre 100 i 130 BPM. Per sobre de 140, la gent no pot picar de mans tan ràpid i el càntic es desfà." }
          ]
        },
        {
          label: "🗺️ Mapa",
          blocks: [
            { type: "map-global", session: 1 }
          ]
        }
      ]
    },

    /* ==================== SESSIÓ 2 ==================== */
    {
      id: "s2",
      number: 2,
      code: "EXP-02",
      title: "Naix una Llegenda",
      subtitle: "Barroc, Händel i l'Himne de la Champions",
      icon: "🏆",
      accent: "#3B82F6",
      summary: "D'on surt l'himne de la Champions: el Barroc, la cadència V-I i les trompetes que tallen el soroll.",
      jocs: [
        { title: "Simon Barroc", icon: "🎺", type: "Memòria auditiva", url: "games/simon_barroc/index.html" }
      ],
      pages: [
        {
          label: "L'himne de la Champions",
          blocks: [
            { type: "lead", text: "L'himne més famós de l'esport mundial no és modern: és una adaptació d'una peça barroca de fa 300 anys." },
            { type: "flow", title: "De la coronació d'un rei a l'estadi", steps: [
              { icon: "👑", name: "Händel · 1727", text: "Compon «Zadok the Priest» per a la coronació del rei Jordi II." },
              { icon: "🎼", name: "Tony Britten · 1992", text: "L'adapta per encàrrec de la UEFA per crear l'himne oficial." },
              { icon: "🏟️", name: "Cada nit de Champions", text: "Sona a tots els estadis: «The chaaampions!»" }
            ]},
            { type: "image", src: "assets/img/handel.jpg", contain: true,
              alt: "Retrat de Georg Friedrich Händel",
              caption: "Georg Friedrich Händel: el compositor barroc que, sense saber-ho, va escriure la banda sonora del futbol europeu.",
              credit: "Balthasar Denner · Wikimedia Commons · domini públic" },
            { type: "grid", items: [
              { icon: "🏛️", title: "Barroc", text: "Estil musical (1600–1750). Sons brillants, contrast fort i molt expressiu. <strong>Händel, Bach, Vivaldi</strong>." },
              { icon: "🎯", title: "Cadència V-I", text: "Dos acords que <strong>resolen la tensió</strong> musical. L'oïda la percep com a triomf: sona a «ja hem guanyat!»." },
              { icon: "🔊", title: "Contrast dinàmic", text: "Canvi brusc de <strong>piano (suau) a forte (fort)</strong>. Crea emoció sobtada i efecte dramàtic." },
              { icon: "🎺", title: "Trompetes naturals", text: "Sense pistons. So <strong>brillant i penetrant</strong> que talla el soroll de 50.000 persones." }
            ]},
            { type: "image", src: "assets/img/trompeta_barroca.jpg", contain: true,
              alt: "Rèplica d'una trompeta natural barroca",
              caption: "Una trompeta natural (rèplica barroca): sense pistons, tot depèn dels llavis de l'intèrpret.",
              credit: "Wikimedia Commons · CC BY-SA 3.0" }
          ]
        },
        {
          label: "Escolta activa",
          blocks: [
            { type: "quote", text: "La música èpica no és casualitat: és enginyeria emocional amb 300 anys d'ofici." },
            { type: "image", src: "assets/img/champions_ceremony.jpg",
              alt: "Cerimònia d'obertura d'una final de la Champions League",
              caption: "Cerimònia d'obertura de la final de la Champions (2010): l'himne de Händel/Britten sonant al centre del camp.",
              credit: "Flickr · Wikimedia Commons · CC BY 2.0" },
            { type: "factbox", title: "Els 3 talls d'avui", items: [
              "<strong>Händel · Zadok the Priest</strong> — fixa't en la pujada lenta inicial: quasi un minut de tensió abans de l'explosió del cor.",
              "<strong>Tony Britten · UEFA Champions Anthem</strong> — troba la cadència V-I final: el moment «triomf absolut».",
              "<strong>Pachelbel · Cànon en D</strong> — detecta el cicle que es repeteix: un ostinato harmònic de fa 340 anys."
            ]},
            { type: "activity", code: "2.1", title: "Detectius del clímax", objectiu: "Localitzar el moment de màxima tensió i la seva resolució en cada peça.", enunciat: "Escoltem els 3 talls a classe. Per a cadascun, apunta: en quin moment (minut:segon) arriba el clímax èpic? Què el prepara: pujada de volum, més instruments, silenci previ? Comparem respostes." },
            { type: "aside", text: "El «Zadok the Priest» s'ha interpretat a totes les coronacions britàniques des de 1727. Quan la UEFA volia que la Champions sonés a «reialesa del futbol», va anar directa a buscar-lo." }
          ]
        },
        {
          label: "🗺️ Mapa",
          blocks: [
            { type: "map-global", session: 2 }
          ]
        }
      ]
    },

    /* ==================== SESSIÓ 3 ==================== */
    {
      id: "s3",
      number: 3,
      code: "EXP-03",
      title: "La Identitat del Club",
      subtitle: "Escut, Colors i Relat Sagrat",
      icon: "🛡️",
      accent: "#34D399",
      summary: "El timbre visual d'un escut, la psicologia del color i la mitologia fundacional del club.",
      jocs: [
        { title: "De Qui És Aquest Leitmotiv?", icon: "🎬", type: "So i identitat", url: "games/leitmotiv/index.html" },
        { title: "Kings of Sound", icon: "👑", type: "Identitat de marca", url: "games/extra/kings/index.html" }
      ],
      pages: [
        {
          label: "El timbre visual",
          blocks: [
            { type: "lead", text: "L'escut és la «cara sonora» visual del club. Igual que reconeixes una flauta d'un violí pel timbre, has de reconèixer un escut en 1 segon i a 100 metres de distància." },
            { type: "grid", items: [
              { icon: "👁️", title: "Timbre visual", text: "La personalitat d'un símbol: allò que el fa <strong>reconeixible en 1 segon</strong>. La ratlla d'Adidas, la poma d'Apple." },
              { icon: "🎨", title: "Regla dels 2 colors", text: "Màxim <strong>2 colors dominants</strong> + 1 accent opcional. Més colors = menys impacte." },
              { icon: "◐", title: "Contrast", text: "Diferència de lluminositat entre colors. <strong>Alt contrast</strong> = l'escut es llegeix des de l'altra punta de la grada." },
              { icon: "⭐", title: "Símbol únic", text: "<strong>1 element dominant</strong> amb significat, no sis coses apilades." }
            ]},
            { type: "image", src: "assets/img/tifo_ultras.jpg",
              alt: "Tifo desplegat per una grada d'ultres",
              caption: "Un tifo: la grada convertida en identitat visual pura. Colors, símbol i missatge llegibles en un segon des de l'altra punta de l'estadi.",
              credit: "Andygug · Wikimedia Commons · CC BY-SA 3.0" },
            { type: "factbox", title: "Què diu cada símbol", items: [
              "🦁 Lleó → força i coratge",
              "🦅 Àliga → llibertat i visió",
              "🏰 Castell → resistència i arrels",
              "⚔️ Espases → honor i batalla",
              "⚓ Àncora → port, origen, fidelitat",
              "🐲 Drac → llegenda i por al rival"
            ]},
            { type: "activity", code: "3.1", title: "Dissenya l'escut", objectiu: "Crear la identitat visual del teu club aplicant les regles del timbre visual.", enunciat: "Dissenya l'escut del teu club: 1 símbol amb significat + 2 colors d'alt contrast. Pots fer-lo amb IA, amb Canva o amb llapis i paper (i fer-li una foto). Prova del cotó: ensenya'l 1 segon a un company — si no sap dir què hi ha, simplifica'l." }
          ]
        },
        {
          label: "El relat sagrat",
          blocks: [
            { type: "lead", text: "Els clubs amb ànima tenen un relat fundacional: qui els va fundar, per què, contra qui, amb quin somni. Sense història, un club només és una samarreta." },
            { type: "grid", items: [
              { icon: "🎬", title: "Leitmotiv", text: "Motiu curt que es repeteix per identificar algú. La <strong>marxa imperial</strong> sona = Darth Vader apareix, encara que no el vegis." },
              { icon: "📜", title: "Relat fundacional", text: "La història d'origen: <strong>qui + per què + contra qui</strong>. Dona ànima a tot el que fa el club." },
              { icon: "🗣️", title: "Lema (war cry)", text: "Frase de <strong>≤ 6 paraules</strong> que es pugui cridar. Si necessites més de 6, no és un lema: és un discurs." },
              { icon: "🕯️", title: "Mitologia de club", text: "Rivals, miracles i tradicions compartides que fan sentir la grada <strong>part d'una cosa més gran</strong>." }
            ]},
            { type: "aside", text: "El «You'll Never Walk Alone» del Liverpool ve d'un musical de Broadway de 1945. La grada el va adoptar als anys 60... i avui és impossible imaginar Anfield sense ell." },
            { type: "game", icon: "📜", title: "Simulador · Generador de Relat", desc: "Construeix la mitologia del teu club pas a pas: nom, lema, origen, rival històric i barri. Tot queda desat al teu Press Kit.", url: "Generador_Relat/index.html" }
          ]
        },
        {
          label: "🗺️ Mapa",
          blocks: [
            { type: "map-global", session: 3 }
          ]
        }
      ]
    },

    /* ==================== SESSIÓ 4 ==================== */
    {
      id: "s4",
      number: 4,
      code: "EXP-04",
      title: "La Fàbrica de Càntics",
      subtitle: "Contrafactum i Restriccions Creatives",
      icon: "✍️",
      accent: "#8B5CF6",
      summary: "El secret dels càntics reals: melodia reciclada, plantilla amb forats i quatre regles que maten el foli en blanc.",
      jocs: [
        { title: "Rimadoku de Grada", icon: "🧩", type: "Puzzle de rimes", url: "games/rimadoku/index.html" },
        { title: "Sala VOR · VAR Musical", icon: "🖥️", type: "Veritat o mentida", url: "games/var_musical/index.html" }
      ],
      pages: [
        {
          label: "El secret dels càntics",
          blocks: [
            { type: "lead", text: "Secret que ningú explica: quasi cap càntic de grada és original. Tots agafen una melodia coneguda i li canvien la lletra. Això es diu contrafactum i té 500 anys d'història." },
            { type: "grid", items: [
              { icon: "♻️", title: "Contrafactum", text: "Posar <strong>lletra nova sobre una melodia existent</strong>. Es feia ja al Renaixement — i cada diumenge a totes les grades del món." },
              { icon: "🧩", title: "Mad Libs", text: "Plantilla amb forats ([NOM_CLUB], [BARRI]...) que <strong>s'omple amb dades que ja tens</strong>. No crees del no-res: executes." },
              { icon: "📏", title: "Restricció creativa", text: "Regla que <strong>limita les opcions</strong> i elimina el bloqueig del foli en blanc. Ex: màxim 8 paraules per vers." },
              { icon: "🎼", title: "Rima AABB / ABAB", text: "AABB: rimen els versos <strong>consecutius</strong> (1-2, 3-4). ABAB: rimen els <strong>alterns</strong> (1-3, 2-4)." }
            ]},
            { type: "factbox", title: "Melodies base que no fallen mai", items: [
              "<strong>Seven Nation Army</strong> (The White Stripes, 2003) — la base universal de grada · 124 BPM",
              "<strong>Go West</strong> (Village People / Pet Shop Boys) — l'origen del «Vamos campeones» · 115 BPM",
              "<strong>L'Estaca</strong> (Lluís Llach, 1968) — arrel local, força èpica en 3/4",
              "<strong>Yellow Submarine</strong> (The Beatles, 1966) — coral senzilla, ideal per a veus no entrenades",
              "<strong>Himne de la Champions</strong> (Händel/Britten) — paròdia directa del referent èpic"
            ]},
            { type: "aside", text: "El «Po-po-po-po-po-pó» que va cantar mig planeta al Mundial del 2006 és, nota per nota, el riff de «Seven Nation Army». Els tifosi italians el van adoptar i ja no va marxar mai més." }
          ]
        },
        {
          label: "Les 4 muletes",
          blocks: [
            { type: "text", text: "Avui escriuràs la lletra del teu càntic <strong>sense patir el foli en blanc</strong>. El mètode té 4 passos — i quan arribis al quart, el càntic ja estarà escrit." },
            { type: "flow", title: "El mètode anti-foli-en-blanc", steps: [
              { icon: "🎵", name: "1 · Melodia base", text: "Tria un contrafactum de la llista." },
              { icon: "🧩", name: "2 · Plantilla", text: "Tria una plantilla Mad Libs i omple els forats amb el teu Press Kit." },
              { icon: "📚", name: "3 · Banc de rimes", text: "Quan t'encallis, consulta el vocabulari servit." },
              { icon: "✅", name: "4 · Restriccions", text: "Valida la lletra contra les 4 regles." }
            ]},
            { type: "factbox", title: "Les 4 restriccions del càntic vàlid", items: [
              "Màxim <strong>8 paraules per vers</strong>",
              "Ha de rimar en parells (<strong>AABB</strong>) o creuada (<strong>ABAB</strong>)",
              "El <strong>nom del club</strong> apareix almenys 2 vegades",
              "Inclou almenys un <strong>Lo-lo-lo</strong>"
            ]},
            { type: "game", icon: "✍️", title: "Simulador · Fàbrica de Càntics", desc: "Tria melodia i plantilla, omple els forats amb les dades del teu club, consulta el banc de rimes i valida les 4 restriccions. La lletra queda desada al Press Kit.", url: "Fabrica_Cantics/index.html" }
          ]
        },
        {
          label: "🗺️ Mapa",
          blocks: [
            { type: "map-global", session: 4 }
          ]
        }
      ]
    },

    /* ==================== SESSIÓ 5 ==================== */
    {
      id: "s5",
      number: 5,
      code: "EXP-05",
      title: "La Veu de l'Estadi",
      subtitle: "Freqüències, Lo-lo-lo i Producció",
      icon: "🎙️",
      accent: "#FF6B6B",
      summary: "Per què les trompetes tallen el soroll, per què el Lo-lo-lo és universal i com es produeix l'himne a BandLab.",
      jocs: [
        { title: "The Capo · Atmosphere Simulator", icon: "📣", type: "Dirigeix la grada", url: "games/extra/capo/index.html" },
        { title: "Mercato Manager", icon: "⚽", type: "Fitxa instruments", url: "games/extra/mercato/index.html" }
      ],
      pages: [
        {
          label: "Freqüències que tallen",
          blocks: [
            { type: "lead", text: "Per què trompetes i no flautes a un estadi? Cada so ocupa una franja de freqüències, i quan 50.000 persones criden, només sobreviuen els que saben on col·locar-se." },
            { type: "factbox", title: "El mapa de freqüències de l'estadi", items: [
              "<strong>Bombos i greus · 40–100 Hz</strong> — no els sents: els notes al pit, com les explosions al cinema",
              "<strong>Veus greus · 100–400 Hz</strong> — el cos del càntic",
              "<strong>Veus agudes i infantils · 200–800 Hz</strong> — el brillant de la grada",
              "<strong>Trompetes · 400–2.000 Hz</strong> — la franja on l'oïda humana és més sensible: tallen el soroll com un ganivet"
            ]},
            { type: "image", src: "assets/img/ones_freq.svg", contain: true,
              alt: "Ones sinusoïdals de diferents freqüències",
              caption: "A més freqüència (ones més juntes), més agut és el so.",
              credit: "Wikimedia Commons · domini públic" },
            { type: "grid", items: [
              { icon: "〰️", title: "Hz (Hertz)", text: "Vibracions per segon. <strong>Més Hz = so més agut</strong>." },
              { icon: "🔪", title: "Freqüència de tall", text: "La franja on un instrument <strong>es fa sentir per sobre</strong> del soroll ambient." }
            ]},
            { type: "game", icon: "🔊", title: "Simulador · El Mur de So", desc: "Sobre el llit de soroll de la grada, encén bombo, veu i trompeta i mira l'espectre FFT en viu: quan comparteixen franja s'emmascaren. Repte: mou la freqüència de tall perquè la trompeta talli el mur.", url: "Mur_de_So/index.html" },
            { type: "activity", code: "5.1", title: "El bombo al pit", objectiu: "Sentir físicament la diferència entre greus i aguts.", enunciat: "Posa una cançó amb el volum alt i tapa't les orelles amb els palmells. El que continua arribant és el greu (el bombo): no entra per l'orella, entra pel cos. Això és el que notes al pit a l'estadi." }
          ]
        },
        {
          label: "Lo-lo-lo universal",
          blocks: [
            { type: "lead", text: "El «Lo-lo-lo» no és mandra: és fonètica universal. És l'única lletra que garanteix el 100% de participació de la grada." },
            { type: "grid", items: [
              { icon: "👄", title: "La consonant L", text: "És <strong>fàcil per a tothom</strong>: no té oclusiva dura, flueix sense esforç." },
              { icon: "⭕", title: "La vocal O", text: "És <strong>oberta i sonora</strong>: projecta la veu sense cansar la gola." },
              { icon: "🌍", title: "Cap idioma", text: "Un turista de qualsevol país <strong>canta igual</strong> que un del barri. Participació garantida." },
              { icon: "🎶", title: "Polifonia espontània", text: "Quan molta gent fa Lo-lo-lo a <strong>alçades diferents</strong>, neix un cor sense director." }
            ]},
            { type: "activity", code: "5.2", title: "Micro-prova coral", objectiu: "Crear una polifonia espontània amb el Lo-lo-lo.", enunciat: "En grups de 4: cada persona fa «Lo-lo-lo» en una alçada diferent (greu, mig-greu, mig, agut) sobre el mateix ritme. Escolteu què passa quan les 4 capes sonen alhora. Si ho gravéssim amb 4 pistes a BandLab, tindríem una base coral llesta." }
          ]
        },
        {
          label: "Producció a BandLab",
          blocks: [
            { type: "lead", text: "Un himne de grada mai és una sola veu: sempre hi ha capes. A BandLab convertiràs el teu ostinato en un beat produït i hi gravaràs la lletra i el cor." },
            { type: "flow", title: "De l'ostinato a l'himne", steps: [
              { icon: "🥁", name: "Beat", text: "Replica el teu Ritme Base amb la Drum Machine a 120 BPM." },
              { icon: "🎤", name: "Veu principal", text: "Grava la lletra de la Fàbrica de Càntics." },
              { icon: "👥", name: "Cor", text: "Grava el Lo-lo-lo i dobla la pista per simular multitud." },
              { icon: "🎚️", name: "Mescla", text: "Beat 60% · Veu 100% · Cor 70%." }
            ]},
            { type: "grid", items: [
              { icon: "🎛️", title: "Drum machine", text: "Instrument electrònic <strong>programable</strong> que simula percussió. Cada casella de la graella = un pas del compàs." },
              { icon: "🎚️", title: "Pistes (tracks)", text: "Cada <strong>capa de so independent</strong>. Beat + veu + cor = mínim 3 pistes." },
              { icon: "👥", title: "Doblatge vocal", text: "Gravar la mateixa melodia <strong>dues o més vegades</strong> superposades: sona com si cantés més gent." },
              { icon: "⏳", title: "Durada vàlida", text: "Entre <strong>20 i 60 segons</strong>. Massa curt no arrenca; massa llarg, la grada el perd." }
            ]},
            { type: "image", src: "assets/img/mixing_console.jpg",
              alt: "Faders d'una taula de mescles d'estudi",
              caption: "Els faders d'una taula de mescles: cada pista amb el seu volum. La fórmula de grada: beat 60% · veu 100% · cor 70%.",
              credit: "Flickr · Wikimedia Commons · CC BY 2.0" },
            { type: "activity", code: "5.3", title: "Produeix l'himne", objectiu: "Muntar el beat i gravar les veus de l'himne del club a BandLab.", enunciat: "A bandlab.com: 1) crea un projecte amb la Drum Machine a 120 BPM i replica el teu Ritme Base; 2) afegeix una pista de veu i grava la teva lletra; 3) afegeix una segona pista amb el Lo-lo-lo doblat; 4) mescla (beat 60% · veu 100% · cor 70%) i comprova que dura entre 20 i 60 segons. Copia l'enllaç públic: és la peça final del Press Kit." },
            { type: "aside", text: "La reverberació d'un estadi dura entre 2 i 4 segons: el so rebota i triga a morir. Aquest «efecte boira de so» fa que qualsevol himne soni més massiu en directe que a la gravació." }
          ]
        },
        {
          label: "🗺️ Mapa",
          blocks: [
            { type: "map-global", session: 5 }
          ]
        }
      ]
    }
  ],

  /* ==================== PROJECTE FINAL ==================== */
  project: {
    id: "project",
    code: "PROJECTE FINAL",
    title: "Match Day · El Press Kit",
    subtitle: "L'Acta de Fundació del teu Club",
    icon: "🏟️",
    accent: "#e11d48",
    intro: "La vostra missió és <strong>fundar un club</strong> i presentar-lo al món amb un Press Kit professional: escut, colors, nom, lema, història... i un <strong>himne original</strong> produït a BandLab. El dia de l'estrena (Match Day), cada club es presenta davant la classe i queda fundat oficialment. L'himne és vàlid si compleix les <strong>5 regles</strong>: beat reconeixible · nom del club ≥ 2 vegades · almenys un Lo-lo-lo · durada entre 20 i 60 segons · almenys 1 element del Press Kit a la lletra.",
    jocs: [
      { title: "Stadium Generator · Acta de Fundació", icon: "🏟️", type: "Editor del Press Kit", url: "stadium.html" }
    ],
    phases: [
      { icon: "🛡️", name: "Fase 1 · Identitat (Fundar)", place: "A classe", text: "Neix el club. Amb el que has après a J-03: dissenya l'escut (1 símbol + 2 colors d'alt contrast) i completa el Generador de Relat amb el nom, el lema de ≤ 6 paraules, l'origen, el rival històric i el barri.", deliverable: "La fitxa d'identitat completa: escut + nom + lema + relat fundacional." },
      { icon: "✍️", name: "Fase 2 · El Càntic (Escriure)", place: "A classe", text: "La lletra de l'himne. Amb la Fàbrica de Càntics: tria la melodia base (contrafactum), omple la plantilla amb les dades del teu club i valida les 4 restriccions. Recorda: no crees del no-res — executes.", deliverable: "La lletra del càntic validada amb les 4 restriccions." },
      { icon: "🎛️", name: "Fase 3 · Producció (Gravar)", place: "A classe i a casa", text: "L'himne pren cos a BandLab: beat amb el teu Ritme Base a 120 BPM, pista de veu amb la lletra i pista de cor amb el Lo-lo-lo doblat. Mescla 60/100/70 i comprova la durada (20–60 s).", deliverable: "L'enllaç públic de BandLab amb l'himne complet." },
      { icon: "🏆", name: "Fase 4 · Match Day (Estrenar)", place: "A classe", text: "El gran dia. Obre el Stadium Generator, revisa totes les dades del Press Kit i genera l'Acta de Fundació. Presenta el club davant la classe i fes sonar l'himne. La classe aplaudeix: el club queda fundat oficialment.", deliverable: "El Press Kit complet presentat + l'himne sonant al Match Day." }
    ]
  },

  /* ==================== REPÀS / EXAMEN ==================== */
  glossary: {
    id: "glossary",
    code: "REPÀS DE LA SA",
    title: "Glossari Resum",
    subtitle: "L'avaluació de la SA · Omplir buits",
    icon: "📖",
    accent: "#0E9AA7",
    intro: "Fes el glossari resum de la SA (exercici d'omplir buits). Quan el tinguis acabat, munta una captura de pantalla amb el nom i la nota a la tasca del Moodle. Després fes els jocs que més t'agradin de la SA per repassar.",
    note: "Aquest glossari funciona com l'examen de la Situació d'Aprenentatge.",
    jocs: [
      { title: "Glossari: Música i Esport", icon: "📝", type: "Omplir buits", url: "games/glossari/index.html" },
      { title: "Fake o No?", icon: "🤖", type: "Repàs audiovisual", url: "fake_o_no/index.html" }
    ]
  },

  /* ==================== AVENTURA FINAL (aventura_examen) ==================== */
  adventure: {
    id: "aventura_examen",
    code: "AVENTURA FINAL",
    title: "Nit de Derbi",
    subtitle: "El repàs jugable de la SA",
    icon: "🏟️",
    accent: "#FACC15",
    image: "games/aventura_examen/card_aventura.png",
    cardText: "La nit gran: una aventura narrativa que repassa tota la teoria com a director/a de so del club. 8 proves, un codi de megafonia i la teva acreditació.",
    intro: "Ets director/a de so del club i arriba la nit del derbi. Per encendre l'estadi hauràs d'aplicar <strong>tota la teoria de la SA</strong>: la psicoacústica i l'ostinato, l'himne barroc, la identitat del club, la fàbrica de càntics i la producció de la veu de l'estadi. Cada prova superada revela un dígit del <strong>codi de megafonia</strong> que dispara l'himne.",
    note: "És el repàs jugable de la SA (complementa el glossari-examen). Sense «Game Over»: si la megafonia s'acobla, una pausa de pocs segons i tornes a provar-ho. En acabar, imprimeix la teva acreditació amb el teu nom.",
    jocs: [
      { title: "Nit de Derbi", icon: "🏟️", type: "Aventura · Examen", url: "games/aventura_examen/index.html" }
    ]
  }
};
