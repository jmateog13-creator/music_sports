/* ============================================================
   MÚSICA I ESPORT · Motor del llibre "Press Kit · Expedient de Club"
   Mateix motor que Música i Salut (29-12-2026, D-1628); canvien icones i textos de portada.
   Vista índex (portada) + vista sessió compartimentada.
   Navegació per hash: #s1, #s2, ..., #project, #glossary, #aventura_examen
   ============================================================ */

(function () {
  const app = document.getElementById("app");

  /* ---------- utils ---------- */
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };

  /* ---------- iconografia pròpia (assets/icons, generats amb Higgsfield) ----------
     Mapa emoji -> arxiu. Si un emoji no hi és, es mostra l'emoji del sistema. */
  const ICONS = {
    "📄":"icons/portapapers", "👀":"icons/lupa", "📏":"icons/portapapers", "📈":"icons/partitura", "📜":"sprites/icon_llibre", "✅":"icons/diana",
    "🥁":"sprites/icon_tambor", "🏆":"sprites/icon_trofeu", "🛡":"sprites/icon_escut", "✍":"sprites/icon_ploma",
    "🎙":"sprites/icon_micro", "🏟":"sprites/icon_estadi", "📖":"sprites/icon_llibre", "🌊":"sprites/icon_onada",
    "🏁":"sprites/icon_bandera", "🎺":"sprites/icon_trompeta", "🎬":"sprites/icon_claqueta", "🧩":"sprites/icon_puzzle",
    "🖥":"sprites/icon_var", "📝":"sprites/icon_llapis", "🤖":"sprites/icon_robot", "📣":"sprites/icon_megafon",
    "⚽":"sprites/icon_pilota", "👑":"sprites/icon_corona", "🔊":"icons/altaveu", "👂":"icons/orella",
    "🎮":"icons/mando", "🧠":"icons/cervell", "🎧":"icons/auriculars", "💡":"icons/bombeta",
    "🩺":"icons/estetoscopi", "⚕":"icons/caduceu", "🎚":"icons/fader", "🔎":"icons/lupa",
    "⏳":"icons/rellotge_sorra", "⏱":"icons/cronometre", "🧪":"icons/tub_assaig", "🌀":"icons/espiral",
    "🌆":"icons/ciutat", "🌌":"icons/galaxia", "🌬":"icons/vent", "🌱":"icons/planta",
    "🎉":"icons/festa", "🎤":"icons/microfon_ma", "🎨":"icons/paleta", "🎯":"icons/diana",
    "🎼":"icons/partitura", "🏭":"icons/fabrica", "🐚":"icons/petxina", "💧":"icons/gota",
    "💰":"icons/diners", "📋":"icons/portapapers", "📌":"icons/xinxeta", "📢":"icons/megafon",
    "🔇":"icons/altaveu_mut", "🔉":"icons/altaveu_baix", "🔔":"icons/campana", "🔬":"icons/microscopi",
    "🗣":"icons/cap_parlant", "😌":"icons/cara_calma", "😖":"icons/cara_molesta", "🚗":"icons/cotxe",
    "🚧":"icons/obres", "🚪":"icons/porta", "🤝":"icons/encaixada", "🤫":"icons/silenci",
    "🦴":"icons/os", "🧏":"icons/audiofon", "🧫":"icons/placa_petri", "🧭":"icons/bruixola",
    "🩹":"icons/tireta"
  };
  const ico = (e) => {
    if (!e) return "";
    const f = ICONS[String(e).replace(/️/g, "")];
    return f ? `<img class="eico" src="assets/${f}.png" alt="" />` : e;
  };

  /* ---------- mapa conceptual global: tronc central + una branca per sessió ----------
     Layout en grid (no SVG de posicions fixes): amb textos llargs el radial se solapava.
     Els nodes de sessions posteriors a l'actual es mostren apagats. */
  function renderConceptMap(central, nodes, curSession) {
    // agrupa per sessió mantenint l'ordre d'aparició
    const groups = [];
    nodes.forEach(nd => {
      const key = nd.session != null ? nd.session : 0;
      let g = groups.find(x => x.session === key);
      if (!g) groups.push(g = { session: key, items: [] });
      g.items.push(nd);
    });

    const wrap = el("div", "blk blk-map");

    // dos usos del mateix mapa: estudiar (amb explicacions) o omplir a mà (A4 imprès)
    const bar = el("div", "map-bar");
    const toggle = el("button", "map-mode", "✎ Mode per omplir");
    const full = el("button", "map-full", "⛶ Pantalla completa");
    const print = el("button", "map-print", "🖨️ Imprimir A4");
    bar.append(toggle, full, print);
    wrap.appendChild(bar);

    // overlay propi en lloc de la Fullscreen API: sense permisos, funciona a tot arreu
    full.onclick = () => {
      const on = wrap.classList.toggle("map-zoom");
      full.textContent = on ? "⛶ Sortir" : "⛶ Pantalla completa";
      document.body.style.overflow = on ? "hidden" : "";
      if (on) wrap.scrollTop = 0;
    };
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && wrap.classList.contains("map-zoom")) full.click();
    });

    const sheet = el("div", "map-a4");
    toggle.onclick = () => {
      const blank = sheet.classList.toggle("blank");
      toggle.textContent = blank ? "👁 Mode amb explicacions" : "✎ Mode per omplir";
    };
    print.onclick = () => window.print();

    // detall d'un node: string = paragraf; array = llista de punts (copiar mes rapid)
    const det = d => !d ? "" :
      Array.isArray(d) ? `<p class="bul">${d.map(x => `<span>${x}</span>`).join("")}</p>`
                       : `<p>${d}</p>`;

    // tronc: node arrel a l'esquerra, del qual surten totes les branques
    sheet.appendChild(el("div", "map-root", `<span>${central}</span>`));

    const sTitle = n => (SA.sessions.find(s => s.number === n) || {}).title || "";
    const tree = el("div", "map-tree");
    groups.forEach(g => {
      // sessió encara no vista: només l'esquelet i una incògnita, sense destripar res
      const dim = curSession != null && g.session > curSession;
      const leaves = g.items.map(nd => dim
        ? `<li class="leaf-hidden"><span class="ic">?</span><div class="mt"><b>?</b></div></li>`
        : `<li${nd.rows || nd.col || nd.c ? ` style="${nd.rows ? `grid-row:span ${nd.rows};` : ""}${nd.col ? `grid-column:${nd.col};` : ""}${nd.c ? `--nc:${nd.c}` : ""}"` : ""}${nd.c ? ` class="tinted"` : ""}><span class="ic">${ico(nd.icon)}</span><div class="mt"><b>${nd.label}${nd.tag ? `<em class="ntag">${nd.tag}</em>` : ""}</b>${det(nd.detail)}</div></li>`).join("");
      tree.appendChild(el("div", "map-branch" + (dim ? " dimmed" : ""),
        `<div class="gh"><span>Sessió ${g.session}${sTitle(g.session) ? `<small>${sTitle(g.session)}</small>` : ""}</span></div>
         <ul class="map-leaves">${leaves}</ul>`));
    });
    sheet.appendChild(tree);

    wrap.appendChild(sheet);
    return wrap;
  }

  /* ---------- render de blocks ---------- */
  function renderBlock(b, curSession) {
    switch (b.type) {
      case "lead":
        return el("p", "blk blk-lead", b.text);

      case "text":
        return el("p", "blk blk-text", b.text);

      case "quote":
        return el("div", "blk blk-quote", `<span>${b.text}</span>`);

      case "grid": {
        const wrap = el("div", "blk concept-grid n" + b.items.length + (b.chips ? " chips" : ""));
        b.items.forEach(it => {
          const c = el("div", "concept",
            `<span class="ic">${ico(it.icon)}</span><h4>${it.title}</h4><p>${it.text}</p>`);
          if (it.c) c.style.setProperty("--c", it.c);
          wrap.appendChild(c);
        });
        return wrap;
      }

      /* termòmetre de decibels: una barra per font, línia de risc a b.danger dB */
      case "dbscale": {
        const max = b.max || 130, d = b.danger || 85;
        const wrap = el("figure", "blk dbscale");
        wrap.style.setProperty("--risk", (d / max * 100) + "%");
        wrap.innerHTML = `<figcaption><b>${b.title || "Quants decibels?"}</b><span class="risk-key">Zona de risc ≥ ${d} dB</span></figcaption>` +
          b.marks.slice().sort((x, y) => y.db - x.db).map(m => {
            const hot = m.db >= d, h = Math.max(0, 140 - m.db * 1.25);
            return `<div class="dbrow${hot ? " hot" : ""}${m.src ? " src" : ""}"><span class="lb">${ico(m.icon)}<span>${m.label}</span></span>
              <span class="track"><span class="fill" style="width:${m.db / max * 100}%;--h:${h}"></span></span>
              <span class="db">${m.db}<small> dB</small></span></div>`;
          }).join("") + (b.note ? `<p class="dbnote">${b.note}</p>` : "");
        return wrap;
      }

      /* figura humana amb òrgans dibuixats, marcadors numerats i línies guia */
      case "body": {
        const pos = { cap: [100, 32], oida: [131, 52], pulmons: [121, 118], cor: [103, 141] };
        const ly = [32, 100, 168, 236]; // alçada d'arribada de cada línia guia
        const marks = b.items.map((it, i) => { const [x, y] = pos[it.at] || [100, 120];
          return `<polyline class="lead" points="${x},${y} ${Math.max(x + 14, 160)},${ly[i]} 200,${ly[i]}" stroke="${it.c}"/>
            <circle cx="${x}" cy="${y}" r="8" fill="${it.c}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 3.5}" text-anchor="middle">${i + 1}</text>`; }).join("");
        return el("figure", "blk bodymap",
          `<svg viewBox="0 0 200 290" role="img" aria-labelledby="bm-t"><title id="bm-t">Figura humana: el soroll afecta ${b.items.map(i => i.title.toLowerCase()).join(", ")}</title>
            <defs><linearGradient id="bm-skin" x1="0" x2="1"><stop offset="0" stop-color="#ffe3cf"/><stop offset="1" stop-color="#f6c9aa"/></linearGradient>
              <linearGradient id="bm-shirt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d9f1f3"/><stop offset="1" stop-color="#b9e2e6"/></linearGradient>
              <radialGradient id="bm-lung" cx=".4" cy=".35"><stop offset="0" stop-color="#ffc2cf"/><stop offset="1" stop-color="#f28aa0"/></radialGradient></defs>
            <g class="fig">
              <path fill="url(#bm-skin)" d="M60 108c-4 30-8 62-10 90q-1 9 7 9q7 0 8-8l9-82zM140 108c4 30 8 62 10 90q1 9-7 9q-7 0-8-8l-9-82z"/>
              <path fill="#5b7683" d="M73 182h25l-2 96q0 6-7 6h-6q-7 0-7-6zM102 182h25l-3 96q0 6-7 6h-6q-7 0-7-6z"/>
              <rect x="91" y="68" width="18" height="18" rx="6" fill="url(#bm-skin)"/>
              <path fill="url(#bm-shirt)" stroke="#9fd3d9" stroke-width="1.2" d="M70 84q30-10 60 0q14 5 15 22l-3 16h-12l-2 66H72l-2-66H58l-3-16q1-17 15-22z"/>
              <ellipse cx="100" cy="44" rx="25" ry="29" fill="url(#bm-skin)"/>
              <path fill="#6b4a3a" d="M75 40q0-27 25-27t25 27q-3-14-25-15q-22 1-25 15z"/>
              <path fill="#f4b6c2" stroke="#d98aa0" stroke-width="1" d="M84 38q-2-12 10-14q6-5 13 0q12 1 10 14q-4 6-16 6t-17-6z"/>
              <path fill="none" stroke="#d98aa0" stroke-width=".9" d="M92 30q4 4 0 9M100 26v14M108 30q-4 4 0 9"/>
              <path fill="#f6c9aa" stroke="#d9a07e" stroke-width="1.2" d="M124 42q9-2 8 10q-1 9-8 8"/>
              <path fill="none" stroke="#c0815c" stroke-width="1" d="M126 47q4 0 3 5"/>
              <path fill="url(#bm-lung)" d="M95 104q-4-2-10 4q-10 12-9 34q1 8 8 6q9-3 11-12z"/>
              <path fill="url(#bm-lung)" d="M105 104q4-2 10 4q10 12 9 34q-1 8-8 6q-9-3-11-12z"/>
              <path fill="none" stroke="#c9a0aa" stroke-width="2" d="M100 88v14M100 102l-5 4M100 102l5 4"/>
              <path fill="#e5484d" d="M110 146c-9-6-14-10-14-16q0-6 6-6q4 0 8 4q4-4 8-4q6 0 6 6c0 6-5 10-14 16z"/>
            </g>${marks}</svg>
           <ol>${b.items.map(it => `<li style="--c:${it.c}"><b>${it.title}</b><span>${it.text}</span></li>`).join("")}</ol>`);
      }

      /* òrgan de Corti estilitzat: cèl·lules ciliades sanes vs danyades */
      case "haircells": {
        // feix d'estereocilis en escala (curt → llarg); bad = doblegat, trencat o absent
        const bundle = (x, bad, k) => {
          if (bad && k === 1) return ""; // feix perdut
          const tilt = bad ? (k === 0 ? 38 : -52) : 0;
          return `<g transform="rotate(${tilt} ${x} 52)">${[0, 1, 2, 3].map(j => {
            const h = 8 + j * 5, xx = x - 6 + j * 4, broken = bad && k === 2 && j > 1;
            return `<line x1="${xx}" y1="52" x2="${xx}" y2="${52 - (broken ? h / 2 : h)}"/>${broken ? "" : `<circle cx="${xx}" cy="${52 - h}" r="1.6"/>`}`;
          }).join("")}</g>`;
        };
        const panel = (bad, tx) => {
          const id = bad ? "hcb" : "hco";
          const cells = [38, 80, 122].map((x, k) => `
            <path class="nerve" d="M${x} 92q${k % 2 ? 6 : -6} 10 0 22"/>
            <path class="cell" d="M${x - 11} 56q0-5 11-5t11 5l-2 26q-1 10-9 10t-9-10z"/>
            <circle class="nuc" cx="${x}" cy="78" r="4.5"/>
            <g class="hairs">${bundle(x, bad, k)}</g>`).join("");
          return `<svg viewBox="0 0 160 124" role="img" aria-labelledby="${id}"><title id="${id}">${bad
              ? "Cèl·lules ciliades danyades: feixos d'estereocilis doblegats, trencats o absents"
              : "Cèl·lules ciliades sanes: feixos d'estereocilis drets i en escala, del més curt al més llarg"}</title>
            <defs><linearGradient id="${id}g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${bad ? "#f6b4b0" : "#8fdcc2"}"/><stop offset="1" stop-color="${bad ? "#e98a85" : "#4fbf9a"}"/></linearGradient></defs>
            <path class="tect" d="M4 14q76-8 152 4v10q-76-10-152-4z"/>
            <rect class="supp" x="6" y="58" width="148" height="36" rx="8"/>
            <g class="${bad ? "bad" : "ok"}" style="--cg:url(#${id}g)">${cells}</g>
            <rect class="memb" x="2" y="94" width="156" height="8" rx="4"/>
            <text class="lbl" x="156" y="11" text-anchor="end">membrana tectòria</text>
            <text class="lbl" x="156" y="121" text-anchor="end">membrana basilar · nervi</text></svg>
            <span class="tag ${bad ? "bad" : "ok"}">${tx}</span>`;
        };
        return el("figure", "blk haircells",
          `<div class="hc-panels"><div>${panel(false, "Sanes")}</div><div class="arrow" aria-hidden="true">→<small>soroll</small></div><div>${panel(true, "Danyades")}</div></div>
           <figcaption>${b.caption}</figcaption>`);
      }

      case "define":
        return el("div", "blk define", `<span class="dt">${b.term}</span><p>${b.text}</p>`);

      /* insígnia gran de la regla 60/60 + hàbits */
      case "rule6060":
        return el("div", "blk rule6060",
          `<div class="badge" role="img" aria-label="Regla 60/60: màxim 60 per cent del volum, màxim 60 minuts seguits">
             <div class="ring"><b>60<small>%</small></b><span>volum</span></div><i aria-hidden="true">+</i>
             <div class="ring"><b>60<small>min</small></b><span>seguits</span></div></div>
           <ul>${b.items.map(it => `<li><span class="ic">${ico(it.icon)}</span><div><b>${it.title}</b><span>${it.text}</span></div></li>`).join("")}</ul>`);

      case "concept":
        return el("div", "blk concept",
          `<span class="ic">${ico(b.icon)}</span><h4>${b.title}</h4><p>${b.text}</p>`);

      case "image": {
        const fig = el("figure", "figure" + (b.contain ? " contain" : ""));
        const frame = el("div", "frame", `<img src="${b.src}" alt="${b.alt || ""}" loading="lazy" />`);
        fig.appendChild(frame);
        if (b.caption || b.credit) {
          fig.appendChild(el("figcaption", null,
            `${b.caption ? `<span class="cap-title">${b.caption}</span>` : ""}${b.credit ? `<span class="credit">${b.credit}</span>` : ""}`));
        }
        return fig;
      }

      case "video": {
        const fig = el("figure", "figure video-embed");
        fig.appendChild(el("div", "frame vframe",
          `<iframe src="https://www.youtube-nocookie.com/embed/${b.id}?rel=0&modestbranding=1"
             title="${b.title || ""}" loading="lazy" allowfullscreen
             referrerpolicy="strict-origin-when-cross-origin"
             allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"></iframe>`));
        if (b.caption || b.credit) {
          fig.appendChild(el("figcaption", null,
            `${b.caption ? `<span class="cap-title">${b.caption}</span>` : ""}${b.credit ? `<span class="credit">${b.credit}</span>` : ""}`));
        }
        return fig;
      }

      case "videofile": {                       // vídeo propi (MP4 a assets/)
        const fig = el("figure", "figure video-embed");
        fig.appendChild(el("div", "frame vframe", `<video controls preload="metadata" playsinline src="${b.src}" style="width:100%;height:100%;background:#000"></video>`));
        if (b.title || b.text) fig.appendChild(el("figcaption", null, `${b.title ? `<span class="cap-title">${b.title}</span>` : ""}${b.text ? ` ${b.text}` : ""}`));
        return fig;
      }

      case "audio": {
        const fig = el("figure", "figure audio-embed");
        fig.appendChild(el("div", "frame", `<audio controls preload="none" src="${b.src}"></audio>`));
        if (b.title || b.text) {
          fig.appendChild(el("figcaption", null,
            `${b.title ? `<span class="cap-title">${b.title}</span>` : ""}${b.text ? ` ${b.text}` : ""}`));
        }
        return fig;
      }

      case "aside":
        return el("div", "blk aside",
          `<span class="ic">${ico("💡")}</span><div class="body"><h5>Sabies que...?</h5><p>${b.text}</p></div>`);

      case "factbox": {
        const box = el("div", "blk factbox" + (b.check ? " check" : ""));
        box.innerHTML = `<h5>${b.title || "Dades clau"}</h5><ul>${b.items.map(i => `<li>${i}</li>`).join("")}</ul>`;
        return box;
      }

      case "flow": {
        const wrap = el("div", "blk flow");
        if (b.title) wrap.appendChild(el("div", "flow-title", b.title));
        const steps = el("div", "flow-steps");
        b.steps.forEach(s => {
          steps.appendChild(el("div", "flow-step",
            `<span class="ic">${ico(s.icon)}</span><div class="name">${s.name}</div><div class="desc">${s.text}</div>`));
        });
        wrap.appendChild(steps);
        return wrap;
      }

      case "anatomy": {
        const wrap = el("div", "blk anatomy");
        b.layers.forEach(L => {
          const layer = el("div", "layer");
          layer.appendChild(el("div", "layer-head", `<span class="ic">${ico(L.icon)}</span>${L.name}`));
          const ul = el("ul");
          L.parts.forEach(p => ul.appendChild(el("li", null, p)));
          layer.appendChild(ul);
          wrap.appendChild(layer);
        });
        return wrap;
      }

      case "activity":
        return el("div", "blk activity",
          `<span class="tag">${ico("🧪")} ${b.code ? "Activitat " + b.code : "Experiment"}</span>${b.place ? `<span class="place">${b.place}</span>` : ""}
           <h4>${b.title}</h4>
           <div class="row"><b>Objectiu:</b><span>${b.objectiu}</span></div>
           <div class="row"><b>Enunciat:</b><span>${b.enunciat}</span></div>`);

      case "game": {
        const aula = b.mode === "aula";
        const a = el("a", "game-btn" + (aula ? " aula" : ""),
          `<span class="ic">${ico(b.icon || "🎮")}</span><div><div class="t">${b.title}${
             aula ? ` <span class="mode-chip">${ico("📄")} Paper + projector</span>` : ""}</div><div class="d">${b.desc || ""}</div></div><span class="go-ic">↗</span>`);
        // el repte viatja per URL: les preguntes es llegeixen DINS del simulador
        const href = b.url && b.repte
          ? b.url + (b.url.includes("?") ? "&" : "?") + "repte=" + encodeURIComponent(JSON.stringify(b.repte))
          : b.url;
        if (href) { a.href = href; a.target = "_blank"; a.rel = "noopener"; }
        if (!b.repte) { a.classList.add("blk"); return a; }
        const wrap = el("div", "blk game-wrap");
        wrap.appendChild(a);
        wrap.appendChild(el("div", "game-repte",
          `<div class="rh">${ico("✎")} Repte${b.repte.min ? ` · ${b.repte.min} min` : ""} · ${b.repte.items.length} preguntes dins de l'activitat · respostes a la llibreta</div>`));
        return wrap;
      }

      case "map-global":
        return renderConceptMap(SA.globalMap.central, SA.globalMap.nodes, curSession != null ? curSession : b.session);

      default:
        return el("div", null, "");
    }
  }

  /* ============================================================
     VISTA ÍNDEX (portada)
     ============================================================ */
  function renderIndex() {
    app.className = "";
    const cover = el("div", "cover");

    cover.appendChild(el("div", "cover-head",
      `<div class="cover-badge">${SA.tag}</div>
       <h1>${SA.title}</h1>
       <div class="subtitle">${SA.subtitle}</div>
       <p class="lead">${SA.intro}</p>`));

    const mission = el("div", "mission",
      `<span class="ic">${ico("🏟️")}</span><p>${SA.mission}</p>`);
    cover.querySelector(".cover-head").appendChild(mission);

    const cta = el("button", "cover-cta",
      `${SA.cta || "Comença"} <span class="go-ic">→</span>`);
    cta.onclick = () => go("#sessions");
    const ctaWrap = el("div", "cover-cta-wrap");
    ctaWrap.appendChild(cta);
    cover.appendChild(ctaWrap);

    app.replaceChildren(cover);
    window.scrollTo(0, 0);
  }

  /* ============================================================
     VISTA SESSIONS (graella quadrada · glossari a tota alçada)
     ============================================================ */
  function renderSessions() {
    app.className = "";
    const view = el("div", "cover sessions-view");

    const top = el("div", "topbar");
    const back = el("button", "btn-back", "← Portada");
    back.onclick = () => go("#");
    top.appendChild(back);
    view.appendChild(top);

    view.appendChild(el("div", "sessions-head",
      `<h2>${SA.title}</h2><p>${SA.subtitle}</p>`));

    // contingut = sessions + projecte; glossari va a part (columna a tota alçada)
    const content = SA.sessions.length + (SA.project ? 1 : 0);
    const rows = Math.ceil(content / 2);
    const oddTail = content % 2 === 1;

    const grid = el("div", "sessions-grid");
    grid.style.setProperty("--rows", rows);

    // sessions
    SA.sessions.forEach(s => {
      const card = el("div", "chart-card");
      card.style.setProperty("--c", s.accent);
      card.innerHTML =
        `<div class="tab">${s.code} · Sessió ${s.number}</div>
         <span class="ico">${ico(s.icon)}</span>
         <h3>${s.title}</h3>
         <div class="sub">${s.subtitle}</div>
         <p>${s.summary}</p>
         <span class="go">Obrir sessió</span>`;
      card.onclick = () => go("#" + s.id);
      grid.appendChild(card);
    });

    // projecte final (fitxa normal; ocupa 2 columnes si el total és imparell).
    // Música i Salut no en té: el projecte és la sessió 4 (22-10-2026).
    const pj = SA.project;
    if (pj) {
    const pcard = el("div", "chart-card" + (oddTail ? " span-two" : "")); // ple la fila si imparell; sense forats
    pcard.style.setProperty("--c", pj.accent);
    pcard.innerHTML =
      `<div class="tab">${pj.code}</div>
       <span class="ico">${ico(pj.icon)}</span>
       <h3>${pj.title}</h3>
       <div class="sub">${pj.subtitle}</div>
       <p>${pj.summary || ""}</p>
       <span class="go">Obrir projecte</span>`;
    pcard.onclick = () => go("#project");
    grid.appendChild(pcard);
    }

    // tancament de la SA: glossari (examen) + aventura (repàs jugable), en parella
    const gl = SA.glossary;
    const gcard = el("div", "chart-card" + (SA.adventure ? "" : " glossary-full"));
    gcard.style.setProperty("--c", gl.accent);
    gcard.innerHTML =
      `${gl.image ? `<img src="${gl.image}" alt="" loading="lazy" style="width:100%;height:132px;object-fit:cover;border-radius:14px;margin-bottom:12px;box-shadow:0 6px 20px rgba(0,0,0,.28)">` : ""}
         <div class="tab">${gl.code}</div>
       <span class="ico">${ico(gl.icon)}</span>
       <h3>${gl.title}</h3>
       <div class="sub">${gl.subtitle}</div>
       <p>L'exercici d'omplir buits que funciona com a examen de la SA.</p>
       <span class="go">Obrir repàs</span>`;
    gcard.onclick = () => go("#glossary");
    grid.appendChild(gcard);

    // aventura_examen — repàs narratiu jugable (al costat del glossari)
    if (SA.adventure) {
      const ad = SA.adventure;
      const acard = el("div", "chart-card");
      acard.style.setProperty("--c", ad.accent);
      acard.innerHTML =
        `${ad.image ? `<img src="${ad.image}" alt="" loading="lazy" style="width:100%;height:132px;object-fit:cover;border-radius:14px;margin-bottom:12px;box-shadow:0 6px 20px rgba(0,0,0,.28)">` : ""}
         <div class="tab">${ad.code}</div>
         <span class="ico">${ico(ad.icon)}</span>
         <h3>${ad.title}</h3>
         <div class="sub">${ad.subtitle}</div>
         <p>${ad.card || "L'aventura narrativa que repassa tota la teoria de la SA."}</p>
         <span class="go">Obrir aventura</span>`;
      acard.onclick = () => go("#aventura_examen");
      grid.appendChild(acard);
    }

    view.appendChild(grid);
    app.replaceChildren(view);
    window.scrollTo(0, 0);
  }

  /* ---------- les activitats s'agrupen en una làmina pròpia al final ----------
     Els experiments que només tenen sentit durant l'explicació es marquen
     amb inline:true al content i es queden on són. Un joc o simulador que
     toca una activitat moguda viatja amb ella.                            */
  function splitActivitats(pages) {
    const movable = b => !!b && b.type === "activity" && !b.inline;
    const out = [], moved = [];
    pages.forEach(p => {
      const keep = [];
      p.blocks.forEach((b, i) => {
        const veina = movable(p.blocks[i - 1]) || movable(p.blocks[i + 1]);
        if (movable(b) || (b.type === "game" && veina)) moved.push(b);
        else keep.push(b);
      });
      out.push(Object.assign({}, p, { blocks: keep }));
    });
    if (!moved.length) return pages;

    moved.unshift({ type: "lead", text: "Tot el que has de fer i entregar d'aquesta sessió, junt. Les peces del club (ritme, escut, lletra) i els experiments curts es queden dins de l'explicació." });
    const lam = { label: `${ico("🧪")} Activitats`, blocks: moved, activitats: true };
    const mapIdx = out.findIndex(p => p.blocks.some(b => b.type === "map-global"));
    // primer s'explica, després es copien els apunts (el mapa) i al final es treballa
    if (mapIdx >= 0) out.splice(mapIdx + 1, 0, lam); else out.push(lam);
    return out.filter(p => p.blocks.length);
  }

  /* ---------- secció "Jocs" (toggles cap als minijocs) ---------- */
  function jocsGrid(list) {
    const grid = el("div", "jocs-grid");
    list.forEach(j => {
      const aula = j.mode === "aula";
      const a = el("a", "joc-toggle" + (aula ? " aula" : ""));
      a.href = j.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.innerHTML =
        `<span class="joc-ic">${ico(j.icon)}</span>
         <span class="joc-body"><span class="joc-name">${j.title}</span><span class="joc-type">${j.type || (aula ? "Fitxa d'aula" : "Minijoc")}</span>${
           aula ? `<span class="joc-badge">${ico("📄")} Paper + projector</span>` : ""}</span>
         <span class="joc-go">▶</span>`;
      grid.appendChild(a);
    });
    return grid;
  }

  // 26-10-2026 (Javier): dos botons, el Repàs i «Jocs extra»; els extra es despleguen a sota.
  function digitalGrid(list) {
    const repas = list.filter(j => /games\/repas\//.test(j.url));
    const extra = list.filter(j => !repas.includes(j));
    if (!repas.length || !extra.length) return jocsGrid(list);
    const box = el("div", "jocs-dos");
    const grid = jocsGrid(repas);
    const b = el("button", "joc-toggle joc-extra");
    b.type = "button";
    b.setAttribute("aria-expanded", "false");
    b.innerHTML =
      `<span class="joc-ic">${ico("🕹️")}</span>
       <span class="joc-body"><span class="joc-name">Jocs extra</span><span class="joc-type">${extra.length} jocs per practicar més</span></span>
       <span class="joc-go">▶</span>`;
    grid.appendChild(b);
    const mes = jocsGrid(extra);
    mes.classList.add("jocs-extra");
    mes.hidden = true;
    b.onclick = () => { mes.hidden = !mes.hidden; b.setAttribute("aria-expanded", String(!mes.hidden)); };
    box.append(grid, mes);
    return box;
  }

  // Dos blocs ben separats: el que es juga al portàtil i el que es fa a la llibreta.
  function buildJocs(jocs) {
    const wrap = el("div", "jocs-section");
    const aula = jocs.filter(j => j.mode === "aula");
    const digital = jocs.filter(j => j.mode !== "aula");

    if (!aula.length) {
      wrap.appendChild(el("h3", "jocs-title", `${ico("🎮")} Jocs de la sessió`));
      wrap.appendChild(el("p", "jocs-lead", "Practica el que has après. Cada joc s'obre en una pestanya nova."));
      wrap.appendChild(digitalGrid(digital));
      return wrap;
    }

    wrap.appendChild(el("h3", "jocs-title", `${ico("🎮")} Jocs i fitxes de la sessió`));
    wrap.appendChild(el("p", "jocs-lead", "Hi ha dues menes de recurs i no es fan igual. Mira la capçalera de cada bloc abans de clicar."));

    const group = (cls, icon, title, desc, list) => {
      const g = el("div", "jocs-group " + cls);
      g.appendChild(el("div", "group-head",
        `<span class="gi">${ico(icon)}</span><span class="gt">${title}</span><span class="gd">${desc}</span>`));
      g.appendChild(cls === "digital" ? digitalGrid(list) : jocsGrid(list));
      return g;
    };

    wrap.appendChild(group("paper", "📄", "A la llibreta",
      "Es fan en paper, tota la classe alhora. La pantalla només marca el temps i revela les respostes al final.", aula));
    if (digital.length) {
      wrap.appendChild(group("digital", "🕹️", "Al portàtil",
        "Els jugues tu, al teu ritme. S'obren en una pestanya nova.", digital));
    }
    return wrap;
  }

  /* ============================================================
     VISTA SESSIÓ (làmines)
     ============================================================ */
  function renderSession(s, inici = 0) {
    app.className = "";
    let current = 0;

    const reader = el("div", "reader");
    reader.style.setProperty("--accent", s.accent);

    // topbar
    const top = el("div", "topbar");
    const back = el("button", "btn-back", "← Índex");
    back.onclick = () => go("#");
    top.appendChild(back);
    reader.appendChild(top);

    // capçalera
    reader.appendChild(el("div", "session-head",
      `<div class="glyph">${ico(s.icon)}</div>
       <div class="meta">
         <div class="code">${s.code} · Sessió ${s.number}</div>
         <h2>${s.title}</h2>
         <div class="sub">${s.subtitle}</div>
       </div>`));

    const hasJocs = Array.isArray(s.jocs) && s.jocs.length;
    const pages = splitActivitats(s.pages);
    const total = pages.length + (hasJocs ? 1 : 0);

    // pestanyes de làmina
    const tabs = el("div", "page-tabs");
    pages.forEach((p, i) => {
      const t = el("button", "page-tab" + (p.activitats ? " activitats-tab" : ""), p.label);
      t.onclick = () => show(i);
      tabs.appendChild(t);
    });
    if (hasJocs) {
      const t = el("button", "page-tab jocs-tab", `${ico("🎮")} Jocs`);
      t.onclick = () => show(pages.length);
      tabs.appendChild(t);
    }
    reader.appendChild(tabs);

    // contenidor de làmines (una columna, imatges integrades al flux)
    const holder = el("div", "lamina-holder");
    pages.forEach((p) => {
      const lam = el("div", "lamina hidden");
      p.blocks.forEach(b => lam.appendChild(renderBlock(b, s.number)));
      holder.appendChild(lam);
    });
    if (hasJocs) {
      const lam = el("div", "lamina hidden");
      lam.appendChild(buildJocs(s.jocs));
      holder.appendChild(lam);
    }
    reader.appendChild(holder);

    // navegació inferior
    const nav = el("div", "page-nav");
    const prev = el("button", "nav-btn ghost", "← Anterior");
    const count = el("span", "page-count", "");
    const next = el("button", "nav-btn", "Següent →");
    prev.onclick = () => show(current - 1);
    next.onclick = () => {
      if (current < total - 1) show(current + 1);
      else go("#"); // última làmina -> torna a l'índex
    };
    nav.append(prev, count, next);
    reader.appendChild(nav);

    function show(i) {
      current = Math.max(0, Math.min(i, total - 1));
      holder.querySelectorAll(".lamina").forEach((l, idx) =>
        l.classList.toggle("hidden", idx !== current));
      tabs.querySelectorAll(".page-tab").forEach((t, idx) =>
        t.classList.toggle("active", idx === current));
      prev.disabled = current === 0;
      next.textContent = current === total - 1 ? "Finalitzar ✓" : "Següent →";
      count.textContent = `${current + 1} / ${total}`;
      reader.querySelector(".session-head").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    app.replaceChildren(reader);
    show(inici);
    window.scrollTo(0, 0);
  }

  /* ============================================================
     VISTA PROJECTE
     ============================================================ */
  function renderProject() {
    const pj = SA.project;
    const reader = el("div", "reader");
    reader.style.setProperty("--accent", pj.accent);

    const top = el("div", "topbar");
    const back = el("button", "btn-back", "← Índex");
    back.onclick = () => go("#");
    top.appendChild(back);
    reader.appendChild(top);

    reader.appendChild(el("div", "session-head",
      `<div class="glyph">${ico(pj.icon)}</div>
       <div class="meta">
         <div class="code">${pj.code}</div>
         <h2>${pj.title}</h2>
         <div class="sub">${pj.subtitle}</div>
       </div>`));

    reader.appendChild(el("p", "blk blk-lead", pj.intro));

    pj.phases.forEach(ph => {
      reader.appendChild(el("div", "phase",
        `<div class="ph-head"><span class="ic">${ph.icon}</span><h3>${ph.name}</h3><span class="place">${ph.place}</span></div>
         <p>${ph.text}</p>
         ${ph.checks ? `<ul class="ph-checks">${ph.checks.map(c => `<li>${c}</li>`).join("")}</ul>` : ""}
         <div class="deliverable"><b>Entregable:</b> ${ph.deliverable}</div>`));
    });

    if (Array.isArray(pj.jocs) && pj.jocs.length) reader.appendChild(buildJocs(pj.jocs));

    app.replaceChildren(reader);
    window.scrollTo(0, 0);
  }

  /* ============================================================
     VISTA GLOSSARI / REPÀS
     ============================================================ */
  function renderGlossary() {
    const gl = SA.glossary;
    const reader = el("div", "reader");
    reader.style.setProperty("--accent", gl.accent);

    const top = el("div", "topbar");
    const back = el("button", "btn-back", "← Índex");
    back.onclick = () => go("#");
    top.appendChild(back);
    reader.appendChild(top);

    reader.appendChild(el("div", "session-head",
      `<div class="glyph">${ico(gl.icon)}</div>
       <div class="meta">
         <div class="code">${gl.code}</div>
         <h2>${gl.title}</h2>
         <div class="sub">${gl.subtitle}</div>
       </div>`));

    reader.appendChild(el("p", "blk blk-lead", gl.intro));
    reader.appendChild(el("div", "blk aside",
      `<span class="ic">${ico("📌")}</span><div class="body"><h5>Important</h5><p>${gl.note}</p></div>`));

    if (Array.isArray(gl.jocs) && gl.jocs.length) reader.appendChild(buildJocs(gl.jocs));

    app.replaceChildren(reader);
    window.scrollTo(0, 0);
  }

  /* ============================================================
     VISTA AVENTURA FINAL (aventura_examen)
     ============================================================ */
  function renderAdventure() {
    const ad = SA.adventure;
    const reader = el("div", "reader");
    reader.style.setProperty("--accent", ad.accent);

    const top = el("div", "topbar");
    const back = el("button", "btn-back", "← Índex");
    back.onclick = () => go("#");
    top.appendChild(back);
    reader.appendChild(top);

    reader.appendChild(el("div", "session-head",
      `<div class="glyph">${ico(ad.icon)}</div>
       <div class="meta">
         <div class="code">${ad.code}</div>
         <h2>${ad.title}</h2>
         <div class="sub">${ad.subtitle}</div>
       </div>`));

    reader.appendChild(el("p", "blk blk-lead", ad.intro));
    if (ad.note) reader.appendChild(el("div", "blk aside",
      `<span class="ic">${ico("📌")}</span><div class="body"><h5>Com funciona</h5><p>${ad.note}</p></div>`));

    if (Array.isArray(ad.jocs) && ad.jocs.length) reader.appendChild(buildJocs(ad.jocs));

    // mapa complet de la SA, tots els nodes il·luminats
    reader.appendChild(el("h3", "jocs-title", `${ico("🗺️")} El mapa complet de l'expedient`));
    reader.appendChild(renderConceptMap(SA.globalMap.central, SA.globalMap.nodes, SA.sessions.length));

    const quizBtn = el("button", "nav-btn", `${ico("🎧")} Has escoltat? · Fes el qüestionari final`);
    quizBtn.style.marginTop = "24px";
    quizBtn.onclick = () => go("#has_escoltat");
    reader.appendChild(quizBtn);

    app.replaceChildren(reader);
    window.scrollTo(0, 0);
  }

  /* ============================================================
     VISTA QUIZ "HAS ESCOLTAT?"
     ============================================================ */
  function normalize(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
  }

  function renderQuiz() {
    const quiz = SA.quiz || [];
    const answers = new Array(quiz.length).fill(null);
    const reader = el("div", "reader");
    reader.style.setProperty("--accent", SA.adventure.accent);

    const top = el("div", "topbar");
    const back = el("button", "btn-back", "← Índex");
    back.onclick = () => go("#");
    top.appendChild(back);
    reader.appendChild(top);

    reader.appendChild(el("div", "session-head",
      `<div class="glyph">${ico("🎧")}</div>
       <div class="meta">
         <div class="code">TANCAMENT · HAS ESCOLTAT?</div>
         <h2>Has escoltat?</h2>
         <div class="sub">6 preguntes per repassar tota la SA</div>
       </div>`));

    const form = el("div", "quiz-form");
    quiz.forEach((q, i) => {
      const item = el("div", "blk quiz-item");
      item.appendChild(el("p", "quiz-q", `${i + 1}. ${q.q}`));

      if (q.type === "mcq") {
        const opts = el("div", "quiz-options");
        q.options.forEach((opt, oi) => {
          const b = el("button", "quiz-opt", opt);
          b.onclick = () => { answers[i] = oi; opts.querySelectorAll(".quiz-opt").forEach(x => x.classList.remove("picked")); b.classList.add("picked"); };
          opts.appendChild(b);
        });
        item.appendChild(opts);
      } else if (q.type === "tf") {
        const opts = el("div", "quiz-options");
        [["Veritat", true], ["Fals", false]].forEach(([label, val]) => {
          const b = el("button", "quiz-opt", label);
          b.onclick = () => { answers[i] = val; opts.querySelectorAll(".quiz-opt").forEach(x => x.classList.remove("picked")); b.classList.add("picked"); };
          opts.appendChild(b);
        });
        item.appendChild(opts);
      } else if (q.type === "open") {
        const input = el("input", "quiz-input");
        input.type = "text";
        input.placeholder = "Escriu la teva resposta...";
        input.oninput = () => { answers[i] = input.value; };
        item.appendChild(input);
      }
      form.appendChild(item);
    });
    reader.appendChild(form);

    const result = el("div", "quiz-result hidden");
    reader.appendChild(result);

    const submit = el("button", "nav-btn", "Corregeix");
    submit.onclick = () => {
      let score = 0;
      quiz.forEach((q, i) => {
        let ok = false;
        if (q.type === "mcq" || q.type === "tf") ok = answers[i] === q.correct;
        else if (q.type === "open") ok = q.keywords.some(k => normalize(answers[i]).includes(normalize(k)));
        if (ok) score++;
      });
      result.classList.remove("hidden");
      result.innerHTML = `<h3>Resultat: ${score} / ${quiz.length}</h3><p>${score === quiz.length ? "Perfecte, has escoltat de veritat! 🎧" : "Repassa el mapa i torna-ho a intentar quan vulguis."}</p>`;
      try {
        localStorage.setItem(`has_escoltat_${SA.id}`, JSON.stringify({ score, total: quiz.length, date: new Date().toISOString() }));
      } catch (e) {}
      result.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    reader.appendChild(submit);

    app.replaceChildren(reader);
    window.scrollTo(0, 0);
  }

  /* ============================================================
     ROUTER
     ============================================================ */
  function go(hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  function route() {
    const h = location.hash.replace("#", "");
    if (!h) return renderIndex();
    if (h === "sessions") return renderSessions();
    // sense SA.project, els enllaços vells a #project porten a l'última sessió (el projecte)
    if (h === "project") return SA.project ? renderProject() : renderSession(SA.sessions[SA.sessions.length - 1]);
    if (h === "glossary") return renderGlossary();
    if (h === "aventura_examen") return renderAdventure();
    if (h === "has_escoltat") return renderQuiz();
    // #s4/3 obre directament la làmina 3 de la sessió
    const [id, lamina] = h.split("/");
    const s = SA.sessions.find(x => x.id === id);
    if (s) return renderSession(s, +lamina || 0);
    renderIndex();
  }

  window.addEventListener("hashchange", route);
  route();
})();
