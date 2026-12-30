'use strict';
(function(){
  const { el, So, shuffle } = Joc, NOM = b => b < 100 ? 'Massa lent' : b <= 130 ? 'Sí, és tempo de grada' : 'Massa ràpid';
  const TOTAL = 8; let R, punts, encerts;
  const pic = a => a[Math.random()*a.length|0];
  function fesRondes(){
    const compta = shuffle([shuffle([72,80,60])[0], shuffle([100,112,120,128])[0], shuffle([140,148,160])[0]]);
    const o3 = [[70,112,160],[88,116,144],[100,115,130]];
    return [...compta.map(b => ({ k:'compta', bpm:b })), ...o3.map((op,i) => ({ k:'orella', bpm:pic(op), op, i })), { k:'iguala', bpm:pic([104,112,120]), tol:6 }, { k:'iguala', bpm:pic([108,116,126]), tol:4 }];
  }
  Joc.app({
    id:'sports-s1-tempo', tema:'s1', sessio:'Sessió 1 · El batec de la grada', title:'La cursa del tempo',
    hook:'Qui corre fa <b>una passa a cada cop</b>. Descobreix a quants BPM va el pols, avança cap a la meta i digues si aquell tempo serviria per <b>fer cantar una grada</b>.',
    steps:['<b>Compta 15 segons i multiplica per 4.</b> És com es prenen les pulsacions a Educació Física.','<b>D\'orella:</b> tria el BPM entre tres opcions. Pots picar el pols amb el dit per ajudar-te.','<b>Iguala dos tambors</b> movent un control, sense veure el número.','Tempo de grada: de <b>100 a 130 BPM</b>. No hi ha pressa: pots tornar a escoltar sempre.'],
    learn:['Què és un BPM i com es calcula','Mètode dels 15 segons × 4','Tempo de grada: 100-130 BPM','Pols en repòs: uns 60-100 BPM'],
    img:'dib_cursa.webp', alt:'Una persona corre per una pista d\'atletisme al capvespre', credit:'Il·lustració feta amb IA', pos:'50% 30%', durada:6, unitat:['Rondes','8'], start:'A la pista',
    onStart(){ R = fesRondes(); encerts = 0; ronda(0); }
  });

  /* pols + corredora: mentre sona, fa una passa per cop */
  function motor(host){
    const C = Corredora(), sc = el('div','scene'); sc.appendChild(C.canvas); host.appendChild(sc);
    let bus = null, bpm = 0, t0 = 0, seg = 0, fi = 0, fase = 0, trav = 0, ult = 0, x = encerts/TOTAL, xv = x; const m = {
      on(b, dur, so){ m.off(); bpm = b; bus = So.bus(); t0 = So.now+.25; seg = 0; fi = dur ? t0+dur : Infinity; m.so = so || 'bombo'; m.planifica(); return t0; },
      off(){ So.para(bus); bus = null; bpm = 0; },
      canvia(b){ if(!bpm){ m.on(b); return; } const T = 60/bpm, n = Math.ceil((So.now+.12-t0)/T), prox = t0+n*T; So.para(bus); bus = So.bus(); bpm = b; t0 = prox; seg = 0; },
      planifica(){ while(bpm && t0+seg*60/bpm < So.now+.35 && t0+seg*60/bpm < fi-.001){ So[m.so](bus, t0+seg*60/bpm, seg%4 ? .75 : .95); seg++; } if(bpm && So.now > fi+.3) m.off(); },
      get viu(){ return bpm; }, get t0(){ return t0; }, toca(){ return bpm ? (So.now-So.lat-t0)*bpm/60 : -1; }, meta(v){ x = v; }
    };
    Joc.loop(() => { m.planifica(); const p = m.toca(); if(bpm && p >= 0){ const df = p-ult; if(df > 0 && df < 2) trav += df; ult = p; fase = p/2; } xv += (x-xv)*.05; C.draw({ f:Joc.RM && !bpm ? .3 : fase, x:xv, trav:Joc.RM ? 0 : trav }); });
    return m;
  }
  const crono = () => { const c = el('div','crono', `<svg viewBox="0 0 132 150" width="132" height="150" aria-hidden="true"><defs><linearGradient id="cr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3f6f4"/><stop offset=".5" stop-color="#b8c6bd"/><stop offset="1" stop-color="#7f948a"/></linearGradient><radialGradient id="cf" cx=".4" cy=".35"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e8f0ea"/></radialGradient></defs>
    <rect x="57" y="3" width="18" height="12" rx="4" fill="#d9a520"/><rect x="60" y="13" width="12" height="11" fill="url(#cr)"/><rect x="101" y="24" width="13" height="10" rx="3" transform="rotate(42 107 29)" fill="url(#cr)"/>
    <circle cx="66" cy="84" r="62" fill="url(#cr)"/><circle cx="66" cy="84" r="62" fill="none" stroke="#5f7469" stroke-width="1.5"/><circle cx="66" cy="84" r="52" fill="url(#cf)" stroke="#8aa094"/>
    ${Array.from({length:15}, (_,i) => { const a = i/15*Math.PI*2, r = i%5 ? 46 : 42; return `<line x1="${66+Math.sin(a)*49}" y1="${84-Math.cos(a)*49}" x2="${66+Math.sin(a)*r}" y2="${84-Math.cos(a)*r}" stroke="#16301f" stroke-width="${i%5 ? 1.4 : 3}"/>`; }).join('')}
    <circle class="arc" cx="66" cy="84" r="52" fill="none" stroke="#0f7a37" stroke-width="6" stroke-dasharray="326.7" stroke-dashoffset="326.7" transform="rotate(-90 66 84)"/><path d="M22 58A52 52 0 0 1 58 33" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/></svg><b>15</b>`);
    c.posa = s => { c.querySelector('.arc').style.strokeDashoffset = 326.7*(1-Math.min(1, s/15)); c.lastChild.textContent = Math.max(0, Math.ceil(15-s)); }; return c; };

  function ronda(i){
    if(i >= TOTAL) return fi(); const r = R[i];
    const b = Joc.play(`Ronda ${i+1} de ${TOTAL}`, { compta:'Compta i multiplica', orella:'D\'orella', iguala:'Iguala els tambors' }[r.k], i, TOTAL), m = motor(b), z = el('div'); z.style.marginTop = '14px'; b.appendChild(z);
    const seg = ok => { Joc.marca(i, ok); if(ok){ encerts++; } m.meta(encerts/TOTAL); };
    const grada = ok1 => { z.innerHTML = ''; Joc.ask(z, `${r.bpm} BPM: aniria bé per fer cantar la grada?`, { topic:'Tempo de grada: 100-130', fix:1, why:r.bpm < 100 ? `A <b>${r.bpm} BPM</b> la grada es refreda: s'assembla al pols d'una persona en repòs (60-100).` : r.bpm <= 130 ? `<b>${r.bpm} BPM</b> és dins de la franja <b>100-130</b>: prou viu per animar i prou lent per picar de mans.` : `A <b>${r.bpm} BPM</b> tu hi arribes, però costa que milers de persones piquin i cantin juntes.`,
      opts:['Massa lent','Sí, és tempo de grada','Massa ràpid'].map(t => ({ t, ok:t === NOM(r.bpm) })), onPick:ok => seg(ok1 && ok), cb:() => { m.off(); ronda(i+1); }, next:i+1 < TOTAL ? 'Següent' : 'Resultat' }); };
    if(r.k === 'compta') compta(z, m, r, grada); else if(r.k === 'orella') orella(z, m, r, grada); else iguala(z, m, r, i, seg);
  }

  function compta(z, m, r, segueix){
    const N = r.bpm/4; z.append(el('h2', null, 'Quants cops sents en 15 segons?'), el('p','p','Prem el botó a cada cop, o compta en veu baixa. Quan pari el cronòmetre, multiplica per 4.'));
    const e = el('div','eina'), c = crono(), q = el('div','compte'), go = el('button','btn','Engega 15 segons'), tap = el('button','tap','UN COP'), num = el('div','num','0<small>COPS</small>'); tap.hidden = true;
    q.append(go, tap, num); e.append(c, q); z.appendChild(e); let n = 0, viu = false, tries = 0, resp;
    const suma = ev => { ev && ev.preventDefault(); if(!viu) return; n++; num.firstChild.nodeValue = n; };
    tap.onpointerdown = suma; const k = ev => { if(!tap.isConnected) return removeEventListener('keydown', k); if((ev.code === 'Space' || (ev.key === 'Enter' && ev.target === tap)) && viu && !ev.repeat) suma(ev); }; addEventListener('keydown', k);
    go.onclick = () => { n = 0; num.firstChild.nodeValue = '0'; go.hidden = true; tap.hidden = false; go.blur(); if(resp) resp.remove(); m.on(r.bpm, 15); viu = true; const t0 = m.t0;
      const stop = Joc.loop(() => { const s = So.now-t0; c.posa(Math.max(0, s)); if(s > 15.35){ stop(); viu = false; tries++; acaba(); } }); };
    function acaba(){
      tap.hidden = true; go.hidden = false; go.textContent = 'Torna a comptar'; go.className = 'btn ghost';
      const cand = shuffle([r.bpm-16, r.bpm+16, r.bpm*2 > 220 ? r.bpm/2 : r.bpm*2]).slice(0,2);
      resp = el('div'); resp.style.marginTop = '12px'; z.appendChild(resp);
      Joc.ask(resp, 'A quants BPM va?', { topic:'15 segons × 4', p:n ? `Has marcat <b>${n} cops</b>.` : 'Fes servir el que has comptat.', why:`En 15 segons hi caben <b>${N} cops</b>. Un minut són quatre vegades 15 segons: ${N} × 4 = <b>${r.bpm} BPM</b>.`,
        opts:[{ t:`${r.bpm} BPM`, ok:1 }, { t:`${N} BPM`, fb:`${N} són els cops en 15 segons. Falta multiplicar per 4: <b>${r.bpm} BPM</b>.` }, ...cand.map(x => ({ t:`${x} BPM` }))], onPick:() => { go.hidden = true; }, cb:ok => segueix(ok) });
    }
  }

  function picador(){ const t = el('button','tap','PICA EL POLS'), n = el('div','num','–<small>BPM APROX.</small>'), h = []; t.onpointerdown = e => { e.preventDefault(); const a = performance.now(); if(h.length && a-h[h.length-1] > 2000) h.length = 0; h.push(a); if(h.length > 8) h.shift(); if(h.length > 3) n.firstChild.nodeValue = '≈ '+Math.round(60000*(h.length-1)/(a-h[0])/5)*5; };
    t.onkeydown = e => { if((e.key === 'Enter' || e.key === ' ') && !e.repeat){ e.preventDefault(); t.onpointerdown(e); } }; const q = el('div','compte'); q.append(t, n); return q; }

  function orella(z, m, r, segueix){
    m.on(r.bpm); z.appendChild(el('h2', null, 'A quin tempo corre?')); const c = el('div','compte'); c.style.margin = '10px 0'; const a = el('button','btn ghost small','Atura'); a.onclick = () => { m.viu ? m.off() : m.on(r.bpm); a.textContent = m.viu ? 'Atura' : 'Torna a escoltar'; }; const p = picador(); p.appendChild(a); z.appendChild(p);
    const ref = b => b < 95 ? 'com un pols en repòs' : b <= 130 ? 'com una marxa' : 'com un esprint';
    Joc.ask(z, null, { topic:'Reconèixer el tempo d\'orella', fix:1, why:`Era <b>${r.bpm} BPM</b>: ${(r.bpm/60).toFixed(1).replace('.', ',')} cops per segon, ${ref(r.bpm)}. Compara'l amb el teu pols tranquil, que fa uns 70 BPM.`, opts:r.op.map(x => ({ t:`${x} BPM <span style="font-weight:500">· ${r.i < 2 ? ref(x) : x === 100 ? 'el límit lent de la grada' : x === 130 ? 'el límit ràpid de la grada' : 'el mig de la franja'}</span>`, ok:x === r.bpm })), cb:ok => segueix(ok) });
  }

  function iguala(z, m, r, i, seg){
    let v = pic([72,78,150,158]); z.append(el('h2', null, 'Fes que el teu tambor vagi igual que el de la grada'), el('p','p','Escolta primer un i després l\'altre. Mou el control cap a <b>lent</b> o <b>ràpid</b> fins que siguin iguals. La corredora segueix el que sona.'));
    const d = el('div','duo', `<div><img alt="" src="${Joc.spr('tambor')}"><button class="btn small">Grada</button></div><div><img alt="" src="${Joc.ico('fader')}"><button class="btn gold small">El teu</button></div>`), s = el('input','lisc'); Object.assign(s, { type:'range', min:60, max:180, step:2, value:v }); s.setAttribute('aria-label','Velocitat del teu tambor, de lent a ràpid');
    s.setAttribute('aria-valuetext', 'tempo mitjà'); const ll = el('div','row'); ll.style.cssText = 'justify-content:space-between;font-weight:700;font-size:.92rem'; ll.innerHTML = '<span>← Més lent</span><span>Més ràpid →</span>';
    const bt = d.querySelectorAll('button'), ok = el('button','btn','Són iguals'); let qui = -1, fet = false; const posa = q => { qui = q; m.on(q ? v : r.bpm, 0, q ? 'clap' : 'bombo'); };
    bt[0].onclick = () => posa(0); bt[1].onclick = () => posa(1); s.oninput = () => { v = +s.value; if(qui !== 1) posa(1); else m.canvia(v); };
    Joc.loop(() => { const p = m.toca(); [...d.children].forEach((x,k) => x.classList.toggle('hit', k === qui && m.viu && p >= 0 && p%1 < .25)); });
    z.append(d, s, ll, ok); ok.style.marginTop = '12px'; posa(0); let intents = 0;
    if(Joc.prova) window.__iguala = r.bpm;
    ok.onclick = () => { if(fet) return; const dif = v-r.bpm, be = Math.abs(dif) <= r.tol; intents++;
      z.querySelectorAll('.fb').forEach(f => f.remove());
      if(!be && intents < 3){ const f = el('div','fb ko', `<div><b>Encara no.</b> El teu tambor va massa <b>${dif > 0 ? 'ràpid' : 'lent'}</b>${Math.abs(dif) > 20 ? ', i de molt' : ', de poc'}. Et queden ${3-intents} intents.</div>`); f.setAttribute('role','status'); z.appendChild(f); return; }
      fet = true; ok.disabled = s.disabled = true; Joc.rec('Igualar dos tempos', be ? 1-(intents-1)*.2 : 0, `Escolta quin dels dos cops arriba abans. Si el teu s'avança, abaixa'l; si s'endarrereix, puja'l. Aquí la grada anava a <b>${r.bpm} BPM</b>.`); seg(be);
      Joc.feedback(z, be, `La grada anava a <b>${r.bpm} BPM</b> i tu a <b>${v} BPM</b>. ${be ? 'A l\'orella sonen com un de sol: per això tothom s\'hi pot afegir.' : `Amb ${Math.abs(dif)} BPM de diferència, al cap de pocs segons els cops ja no coincideixen.`}`, () => { m.off(); ronda(i+1); }, i+1 < TOTAL ? 'Següent' : 'Resultat'); };
  }
  function fi(){ Joc.end({ title:p => p >= 75 ? 'Has creuat la meta' : p >= 50 ? 'A mitja cursa' : 'Encara a la sortida', msg:() => `Rondes netes: <b>${encerts} de ${TOTAL}</b>.` }); }
})();
