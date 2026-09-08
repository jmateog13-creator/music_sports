/* ============================================================
   MÚSICA I ESPORT · Motor del llibre "Press Kit · Expedient de Club"
   Vista índex (portada) + vista sessió compartimentada.
   Navegació per hash: #s1, #s2, ..., #project, #glossary
   ============================================================ */

(function () {
  const app = document.getElementById("app");

  /* ---------- sprites: emojis del nivell A -> icones pròpies ---------- */
  const SPRITES = {
    "🥁": "assets/sprites/icon_tambor.png",
    "🏆": "assets/sprites/icon_trofeu.png",
    "🛡": "assets/sprites/icon_escut.png",
    "✍": "assets/sprites/icon_ploma.png",
    "🎙": "assets/sprites/icon_micro.png",
    "🏟": "assets/sprites/icon_estadi.png",
    "📖": "assets/sprites/icon_llibre.png",
    "🌊": "assets/sprites/icon_onada.png",
    "🏁": "assets/sprites/icon_bandera.png",
    "🎺": "assets/sprites/icon_trompeta.png",
    "🎬": "assets/sprites/icon_claqueta.png",
    "🧩": "assets/sprites/icon_puzzle.png",
    "🖥": "assets/sprites/icon_var.png",
    "📝": "assets/sprites/icon_llapis.png",
    "🤖": "assets/sprites/icon_robot.png",
    "📣": "assets/sprites/icon_megafon.png",
    "⚽": "assets/sprites/icon_pilota.png",
    "👑": "assets/sprites/icon_corona.png"
  };
  const ico = v => {
    const key = (v || "").replace(/️/g, "").trim();
    return SPRITES[key] ? `<img class="spr" src="${SPRITES[key]}" alt="" />` : (v || "");
  };

  /* ---------- utils ---------- */
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };

  /* ---------- mapa conceptual global: tronc central + una branca per sessió ----------
     Layout en grid (no SVG de posicions fixes): amb textos llargs el radial se solapava.
     Els nodes de sessions posteriors a l'actual es mostren apagats. */
  function renderConceptMap(central, nodes, curSession) {
    // no totes les SAs tenen iconografia pròpia: si no hi ha ico(), es fa servir l'emoji
    const icoOf = typeof ico === "function" ? ico : (e => e || "");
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

    const tree = el("div", "map-tree");
    groups.forEach(g => {
      // sessió encara no vista: només l'esquelet i una incògnita, sense destripar res
      const dim = curSession != null && g.session > curSession;
      const leaves = g.items.map(nd => dim
        ? `<li class="leaf-hidden"><span class="ic">?</span><div class="mt"><b>?</b></div></li>`
        : `<li><span class="ic">${icoOf(nd.icon)}</span><div class="mt"><b>${nd.label}</b>${det(nd.detail)}</div></li>`).join("");
      tree.appendChild(el("div", "map-branch" + (dim ? " dimmed" : ""),
        `<div class="gh"><span>Sessió ${g.session}</span></div>
         <ul class="map-leaves">${leaves}</ul>`));
    });
    sheet.appendChild(tree);

    wrap.appendChild(sheet);
    return wrap;
  }

  /* ---------- render de blocks ---------- */
  function renderBlock(b) {
    switch (b.type) {
      case "map-global":
        // renderBlock d'aquestes SAs no rep la sessió actual: ve al propi bloc
        return renderConceptMap(SA.globalMap.central, SA.globalMap.nodes, b.session);

      case "lead":
        return el("p", "blk blk-lead", b.text);

      case "text":
        return el("p", "blk blk-text", b.text);

      case "quote":
        return el("div", "blk blk-quote", `<span>${b.text}</span>`);

      case "grid": {
        const wrap = el("div", "blk concept-grid n" + b.items.length);
        b.items.forEach(it => {
          wrap.appendChild(el("div", "concept",
            `<span class="ic">${it.icon}</span><h4>${it.title}</h4><p>${it.text}</p>`));
        });
        return wrap;
      }

      case "concept":
        return el("div", "blk concept",
          `<span class="ic">${b.icon}</span><h4>${b.title}</h4><p>${b.text}</p>`);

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

      case "aside":
        return el("div", "blk aside",
          `<span class="ic">💡</span><div class="body"><h5>Sabies que...?</h5><p>${b.text}</p></div>`);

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
            `<span class="ic">${s.icon}</span><div class="name">${s.name}</div><div class="desc">${s.text}</div>`));
        });
        wrap.appendChild(steps);
        return wrap;
      }

      case "anatomy": {
        const wrap = el("div", "blk anatomy");
        b.layers.forEach(L => {
          const layer = el("div", "layer");
          layer.appendChild(el("div", "layer-head", `<span class="ic">${L.icon}</span>${L.name}`));
          const ul = el("ul");
          L.parts.forEach(p => ul.appendChild(el("li", null, p)));
          layer.appendChild(ul);
          wrap.appendChild(layer);
        });
        return wrap;
      }

      case "activity":
        return el("div", "blk activity",
          `<span class="tag">🧪 Activitat ${b.code}</span>${b.place ? `<span class="place">${b.place}</span>` : ""}
           <h4>${b.title}</h4>
           <div class="row"><b>Objectiu:</b><span>${b.objectiu}</span></div>
           <div class="row"><b>Enunciat:</b><span>${b.enunciat}</span></div>`);

      case "game": {
        const a = el("a", "game-btn",
          `<span class="ic">${ico(b.icon || "🎮")}</span><div><div class="t">${b.title}</div><div class="d">${b.desc || ""}</div></div><span class="go-ic">↗</span>`);
        // el repte viatja per URL: les preguntes es llegeixen DINS de l'activitat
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

    const content = SA.sessions.length + 1;
    const rows = Math.ceil(content / 2);
    const oddTail = content % 2 === 1;

    const grid = el("div", "sessions-grid");
    grid.style.setProperty("--rows", rows);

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

    const pj = SA.project;
    const pcard = el("div", "chart-card" + (oddTail ? " span-two" : "")); // ple la fila si imparell; sense forats
    pcard.style.setProperty("--c", pj.accent);
    pcard.innerHTML =
      `<div class="tab">${pj.code}</div>
       <span class="ico">${ico(pj.icon)}</span>
       <h3>${pj.title}</h3>
       <div class="sub">${pj.subtitle}</div>
       <p>Funda el teu club i construeix el seu Press Kit complet: identitat, càntic i himne.</p>
       <span class="go">Obrir projecte</span>`;
    pcard.onclick = () => go("#project");
    grid.appendChild(pcard);

    const gl = SA.glossary;
    const gcard = el("div", "chart-card" + (SA.adventure ? "" : " glossary-full"));
    gcard.style.setProperty("--c", gl.accent);
    gcard.innerHTML =
      `<div class="tab">${gl.code}</div>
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
         <p>${ad.cardText || ""}</p>
         <span class="go">Obrir aventura</span>`;
      acard.onclick = () => go("#aventura_examen");
      grid.appendChild(acard);
    }

    view.appendChild(grid);
    app.replaceChildren(view);
    window.scrollTo(0, 0);
  }

  /* ---------- secció "Jocs" (toggles cap als minijocs) ---------- */
  function buildJocs(jocs) {
    const wrap = el("div", "jocs-section");
    wrap.appendChild(el("h3", "jocs-title", "🎮 Jocs de la sessió"));
    wrap.appendChild(el("p", "jocs-lead", "Practica el que has après. Cada joc s'obre en una pestanya nova."));
    const grid = el("div", "jocs-grid");
    jocs.forEach(j => {
      const a = el("a", "joc-toggle");
      a.href = j.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.innerHTML =
        `<span class="joc-ic">${ico(j.icon)}</span>
         <span class="joc-body"><span class="joc-name">${j.title}</span><span class="joc-type">${j.type || "Minijoc"}</span></span>
         <span class="joc-go">▶</span>`;
      grid.appendChild(a);
    });
    wrap.appendChild(grid);
    return wrap;
  }

  /* ============================================================
     VISTA SESSIÓ (làmines)
     ============================================================ */
  function renderSession(s) {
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
    const total = s.pages.length + (hasJocs ? 1 : 0);

    // pestanyes de làmina
    const tabs = el("div", "page-tabs");
    s.pages.forEach((p, i) => {
      const t = el("button", "page-tab", p.label);
      t.onclick = () => show(i);
      tabs.appendChild(t);
    });
    if (hasJocs) {
      const t = el("button", "page-tab jocs-tab", "🎮 Jocs");
      t.onclick = () => show(s.pages.length);
      tabs.appendChild(t);
    }
    reader.appendChild(tabs);

    // contenidor de làmines (una columna, imatges integrades al flux)
    const holder = el("div", "lamina-holder");
    s.pages.forEach((p) => {
      const lam = el("div", "lamina hidden");
      p.blocks.forEach(b => lam.appendChild(renderBlock(b)));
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
    show(0);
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
      `<span class="ic">📌</span><div class="body"><h5>Important</h5><p>${gl.note}</p></div>`));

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
      `<span class="ic">📌</span><div class="body"><h5>Com funciona</h5><p>${ad.note}</p></div>`));

    if (Array.isArray(ad.jocs) && ad.jocs.length) reader.appendChild(buildJocs(ad.jocs));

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
    if (h === "project") return renderProject();
    if (h === "glossary") return renderGlossary();
    if (h === "aventura_examen") return renderAdventure();
    const s = SA.sessions.find(x => x.id === h);
    if (s) return renderSession(s);
    renderIndex();
  }

  window.addEventListener("hashchange", route);
  route();
})();
