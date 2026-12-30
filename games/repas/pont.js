'use strict';
/* =========================================================================
   PONT DEL REPÀS · el profe veu qui ha fet el repàs de cada sessió
   -------------------------------------------------------------------------
   El motor (index.html) dispara `repas:fet` en acabar cada minijoc. Quan
   l'alumne CONNECTAT ha acabat tots els minijocs de la sessió, s'envia un sol
   resultat a submit_game_result() amb l'id `<sa>-repas-<sid>` (salut-repas-s2).
   El panell del profe agrupa per aquest patró (/-repas-s\d+$/).

   · El progrés es compta PER ALUMNE (id de la sessió de Supabase), no pel
     localStorage del motor: en un ordinador compartit, el que va fer un
     altre alumne no compta.
   · Sense sessió: no s'envia res i no peta res.
   · Si l'enviament falla (sessió caducada, sense xarxa) queda pendent i es
     torna a provar en recarregar o quan l'app refresca la sessió.
   ========================================================================= */
(function (w) {
  var SB = 'https://dxpdciplsxjmtfhnbqao.supabase.co';
  var AK = 'sb_publishable_nOg_fx9ai3hbMOD4-ZI-Sg_V9i9VZhW';
  var TK = 'sb-dxpdciplsxjmtfhnbqao-auth-token';
  var dinsApp = w.parent !== w;

  var sid = (new URLSearchParams(location.search).get('s') || 's2').replace(/[^a-z0-9_]/gi, '');
  // 0.SAs/musica_salut/… → 'salut'. Mateixa regla que seed-game-weights.mjs: si en canvies una, canvia l'altra.
  var carpeta = (decodeURIComponent(location.pathname).match(/0\.SAs\/([^/]+)\//) || [])[1] || 'sa';
  var saDe = function () { return carpeta.replace(/^musi(?:c|ca)_/, ''); };

  function sessio() {
    try { var s = JSON.parse(localStorage.getItem(TK)); return s && s.access_token && s.user ? s : null; }
    catch (_) { return null; }
  }
  var clau = function (uid) { return 'repas-pont:' + saDe() + ':' + sid + ':' + uid; };
  function llegeix(uid) { try { return JSON.parse(localStorage.getItem(clau(uid))) || { fets: {} }; } catch (_) { return { fets: {} }; } }
  function desa(uid, e) { try { localStorage.setItem(clau(uid), JSON.stringify(e)); } catch (_) {} }

  function toast(txt) {
    var el = document.getElementById('repas-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'repas-toast';
      el.setAttribute('role', 'status');
      el.style.cssText = 'position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:2147483000;' +
        'max-width:calc(100% - 32px);padding:11px 18px;border-radius:999px;background:#111827;color:#fff;' +
        'font:600 14px/1.35 system-ui,-apple-system,sans-serif;box-shadow:0 10px 30px -8px rgba(0,0,0,.45);' +
        'text-align:center;transition:opacity .3s ease;opacity:0';
      document.body.appendChild(el);
    }
    el.textContent = txt;
    requestAnimationFrame(function () { el.style.opacity = '1'; });
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.style.opacity = '0'; }, 5000);
  }

  function complet(e) { return e.jocs && e.jocs.length && e.jocs.every(function (g) { return e.fets[g]; }); }

  function payload(e) {
    var r = e.jocs.map(function (g) { return e.fets[g]; });
    var suma = function (k) { return r.reduce(function (a, x) { return a + (Number(x[k]) || 0); }, 0); };
    return {
      p_juego_id: saDe() + '-repas-' + sid,
      p_bloque: 'sa',
      p_tema: sid,
      p_completado: true,
      p_precision: Math.round(suma('stars') / (3 * r.length) * 100) / 100,
      p_errores: suma('errors'),
      p_racha_max: 0,
      p_tiempo_ms: Math.min(2e9, suma('time') * 1000),
      p_perfecto: r.every(function (x) { return x.stars === 3; }),
    };
  }

  var enCurs = false;
  function envia(avisa) {
    var s = sessio();
    if (!s) { if (avisa && !dinsApp) toast("Repàs complet! Entra a AulaTech perquè el profe ho vegi."); return; }
    var uid = s.user.id, e = llegeix(uid);
    if (!complet(e) || e.enviat || enCurs) return;
    var data = payload(e);
    w.__repasPayload = data;               // per depurar: què s'ha enviat
    if (dinsApp) {                          // dins del Viewer: el pare fa la crida
      try { w.parent.postMessage({ source: 'aulatech', action: 'GAME_END', v: 1, data: data }, '*'); } catch (_) {}
      return;                               // es marca enviat quan torna GAME_RESULT
    }
    enCurs = true;
    fetch(SB + '/rest/v1/rpc/submit_game_result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: AK, Authorization: 'Bearer ' + s.access_token },
      body: JSON.stringify(data),
    }).then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
      .then(function (j) {
        e.enviat = new Date().toISOString(); desa(uid, e);
        fet(j);
      })
      .catch(function () { if (avisa) toast("No s'ha pogut registrar. Torna a entrar a AulaTech i recarrega aquesta pàgina."); })
      .then(function () { enCurs = false; });
  }

  function fet(j) {
    var xp = j && Number(j.xp_awarded) || 0;
    toast('Repàs registrat ✓ El profe ja ho veu' + (xp ? ' · +' + xp + ' XP' : ''));
    w.dispatchEvent(new CustomEvent('at-game-paid', { detail: j || {} }));
  }

  // Un minijoc acabat (ho dispara el motor).
  w.addEventListener('repas:fet', function (ev) {
    var d = ev.detail || {}, s = sessio();
    if (!s) { if (d.totsFets) envia(true); return; }   // sense sessió: només l'avís
    var uid = s.user.id, e = llegeix(uid), prev = e.fets[d.game];
    e.jocs = d.games;
    if (!prev || d.stars > prev.stars || (d.stars === prev.stars && d.time < prev.time)) {
      e.fets[d.game] = { stars: d.stars, time: d.time, errors: d.errors };
    }
    desa(uid, e);
    envia(true);
  });

  // Dins de l'app, el Viewer respon amb el que ha pagat.
  w.addEventListener('message', function (ev) {
    var d = ev.data || {};
    if (d.source !== 'aulatech-host' || d.action !== 'GAME_RESULT') return;
    var s = sessio(); if (!s) return;
    var e = llegeix(s.user.id);
    if (complet(e) && !e.enviat) { e.enviat = new Date().toISOString(); desa(s.user.id, e); fet(d.data); }
  });

  // Pendent d'un intent anterior: en carregar, i quan l'app refresca la sessió en una altra pestanya.
  w.addEventListener('storage', function (ev) { if (ev.key === TK) envia(false); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { envia(false); });
  else envia(false);
})(window);

/* 21-10-2026: temps de joc (game_sessions, pestanya pròpia), «massa ràpid» i escut
   antitrampes, compartits amb els jocs (at-final.js → escut.js). La UI de cobrament
   és la pròpia: sense cartell, descans ni avís de varietat. */
(function () {
  if (window.__atFinalCarregat) return;
  window.__atFinalCarregat = true;
  window.AT_SENSE_CARTELL = window.AT_SENSE_DESCANS = window.AT_SENSE_NUDGE = true;
  var s = document.createElement('script');
  s.src = '/1.Gamificacion/_tools/at-final.js?v=3';
  (document.head || document.documentElement).appendChild(s);
})();
