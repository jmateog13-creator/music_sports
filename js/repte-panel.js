/* ============================================================
   REPTE PANEL · panell de consigna dins d'un simulador
   ------------------------------------------------------------
   El llibre obre el simulador amb ?repte=<JSON codificat>.
   Aquest script el llegeix i pinta un panell plegable a baix a
   la dreta, fent servir les variables CSS del propi simulador
   (--accent, --ink, --glass...) perquè cada joc mantingui la
   seva estètica.  Sense el paràmetre, no fa res.
   ============================================================ */
(function () {
  const raw = new URLSearchParams(location.search).get("repte");
  if (!raw) return;

  let data;
  try { data = JSON.parse(raw); } catch { return; }
  if (!data || !Array.isArray(data.items) || !data.items.length) return;

  // El paràmetre ve de la URL: escapem tot i només tornem a permetre negreta.
  const safe = t => String(t)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/&lt;(\/?)(b|strong)&gt;/g, "<$1$2>");

  const css = `
    #repte{position:fixed;right:14px;bottom:86px;z-index:12;
      width:min(340px,calc(100vw - 28px));border-radius:20px;overflow:hidden;
      font-family:var(--font,system-ui);color:var(--ink,#0f2733);
      background:var(--glass,rgba(255,255,255,.72));border:1px solid var(--line,rgba(0,0,0,.1));
      backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2);
      box-shadow:0 10px 40px rgba(16,60,74,.18)}
    #repte h4{all:unset;display:flex;align-items:center;gap:8px;cursor:pointer;
      padding:12px 16px;font-family:var(--mono,ui-monospace,monospace);font-size:.64rem;
      letter-spacing:1.5px;text-transform:uppercase;font-weight:600;color:var(--accent,#0e9aa7)}
    #repte h4 .sp{flex:1}
    #repte h4 .cv{transition:transform .2s}
    #repte.closed h4 .cv{transform:rotate(-90deg)}
    #repte ol{margin:0;padding:0 20px 14px 34px;transition:.25s}
    #repte.closed ol{display:none}
    #repte li{font-size:.86rem;line-height:1.5;margin-bottom:7px;color:var(--ink,#0f2733)}
    #repte li::marker{font-weight:700;color:var(--accent,#0e9aa7)}
    #repte .note{padding:0 16px 13px;font-size:.72rem;color:var(--ink-soft,#5b7280)}
    #repte.closed .note{display:none}
    @media(max-width:600px){#repte{bottom:14px;right:8px;left:8px;width:auto}}
  `;

  const box = document.createElement("div");
  box.id = "repte";
  box.innerHTML =
    `<h4><span>&#9998;</span><span class="sp">Repte${data.min ? ` &middot; ${data.min} min` : ""}</span><span class="cv">&#9662;</span></h4>
     <ol>${data.items.map(q => `<li>${safe(q)}</li>`).join("")}</ol>
     <div class="note">Copia les respostes a la llibreta.</div>`;

  const style = document.createElement("style");
  style.textContent = css;

  const mount = () => {
    document.head.appendChild(style);
    document.body.appendChild(box);
    box.querySelector("h4").onclick = () => box.classList.toggle("closed");
  };
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
