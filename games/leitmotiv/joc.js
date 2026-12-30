'use strict';
(function(){
  const { el, So, shuffle } = Joc, m = So.midi, TOT = 8;
  /* motius originals: [nota MIDI, temps] */
  const C = {
    far:{ n:'Els Far', l:'Els Far no s\'apaguen', s:'Rem. Van fer llum amb llanternes perquè totes les barques tornessin al port.', bpm:92, mt:[[64,1],[67,.5],[71,1],[67,.5],[69,1],[66,.5],[64,1.5]], so:'flauta', c:'Mariner', w:'es gronxa amunt i avall, suau, com una barca a l\'aigua' },
    forja:{ n:'Club de la Forja', l:'Ferro i foc', s:'Rugbi. Fills dels ferrers del poble. Avancen junts, pas a pas, sense aturar-se.', bpm:100, mt:[[50,.75],[50,.25],[57,1],[50,.75],[50,.25],[45,2]], so:'metall', c:'Marcial', w:'ritme de marxa, notes greus i repetides, amb cops de timbal' },
    cim:{ n:'Club del Cim', l:'Sempre amunt', s:'Escalada. Cada temporada és una pujada. El seu refugi mira tota la vall.', bpm:96, mt:[[55,.5],[60,.5],[64,.5],[67,.5],[72,2.5]], so:'metall', c:'Èpic', w:'notes que pugen sempre, amb metall, fins a una nota llarga a dalt de tot' },
    ratpenat:{ n:'Ratpenats del Barri Vell', l:'La nit és nostra', s:'Bàsquet de carrer. Entrenen sota els fanals quan tothom ja ha plegat.', bpm:66, mt:[[57,1],[58,1],[57,.5],[53,1],[52,2]], so:'fosc', c:'Misteriós', w:'notes lentes i molt juntes, amb un so fosc' },
    festa:{ n:'Penya de la Festa Major', l:'Cada diumenge, festa', s:'Futbol de poble: xaranga, paperets i berenar per a tothom.', bpm:152, mt:[[72,.5],[76,.5],[79,.5],[76,.5],[81,.5],[79,.5],[84,1.5]], so:'xaranga', c:'Festiu', w:'notes curtes, ràpides i a salts, amb un so brillant' },
    gel:{ n:'Club del Gel', l:'Calma i precisió', s:'Patinatge. Vénen d\'una vall on l\'hivern dura mig any. Mai no tenen pressa.', bpm:72, mt:[[88,2],[81,2],[86,3]], so:'campana', c:'Gelat', w:'poques notes, agudes i molt llargues, amb silenci al voltant' }
  }, IDS = Object.keys(C);
  const VAR = {
    guanya:{ t:'Celebren una victòria', f:1.4, tr:12, v:1, w:'sona <b>més ràpid i més agut</b>' },
    perd:{ t:'Han perdut i tornen a casa', f:.55, tr:-12, v:.7, w:'sona <b>més lent i més greu</b>' },
    lluny:{ t:'S\'acosten des de lluny', f:1, tr:0, v:.12, cr:1, w:'comença <b>molt fluix i va creixent</b>' }
  };
  let bus = null, ordre, tocant = null;
  function sona(id, V){
    So.on(); So.para(bus); bus = So.bus(); const c = C[id], T = 60/(c.bpm*(V ? V.f : 1)), tr = V ? V.tr : 0, L = c.mt.reduce((a,x) => a+x[1], 0)*T; let t = So.now+.1; const t0 = t;
    c.mt.forEach(([n,d],i) => { const u = V && V.cr ? .12+.95*Math.pow((t-t0)/L, 1.3) : (V ? V.v : 1), D = d*T, f = m(n+tr);
      if(c.so === 'flauta'){ const g = So.env(bus, t, .3*u, .05, D*.92, .12); So.osc('sine', f, t, t+D+.2, g); const h = So.ctx.createGain(); h.gain.value = .22; h.connect(g); So.osc('triangle', f*2, t, t+D+.2, h); So.nois(t, .12, .03*u, 'bandpass', f*3, 1, bus); }
      if(c.so === 'metall'){ So.trompeta(bus, t, f, D*.86, .22*u); if(id === 'forja' && i%3 !== 1) So.timbal(bus, t, m(38), .8*u, .6); if(id === 'cim') So.trompeta(bus, t, f*.5, D*.9, .12*u); if(id === 'cim' && i === 4) So.timbal(bus, t, m(43), .8*u, 1); }
      if(c.so === 'fosc'){ const g = So.env(bus, t, .34*u, .09, D*.95, .25), lp = So.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 620; lp.connect(g); So.osc('triangle', f, t, t+D+.35, lp); So.osc('sawtooth', f/2, t, t+D+.35, lp, 5); }
      if(c.so === 'xaranga'){ So.trompeta(bus, t, f, D*.6, .17*u); if(i%2 === 0) So.bombo(bus, t, .5*u); else So.clap(bus, t, .3*u); }
      if(c.so === 'campana'){ [[1,.26],[2.76,.09],[5.4,.03]].forEach(([k,a]) => { const g = So.ctx.createGain(); g.gain.setValueAtTime(a*u, t); g.gain.exponentialRampToValueAtTime(.0006, t+D+.9); g.connect(bus); So.osc('sine', f*k, t, t+D+1, g); }); }
      t += D; });
    tocant = { id, V, t0, L };
  }
  /* dibuix del motiu: alçada = to, llargada = durada, gruix = intensitat */
  function traç(id, V, alt){
    const W = 600, H = alt || 110, c = Joc.canvas(W, H), d = el('div','scene'); d.appendChild(c); c.setAttribute('role','img'); c.setAttribute('aria-label', 'Dibuix del motiu: més amunt, més agut; més llarg, més durada');
    Joc.loop(() => { const g = c.fit(), M = C[id].mt, f = V ? V.f : 1, tr = V ? V.tr : 0; g.fillStyle = '#fffdf7'; g.fillRect(0,0,W,H); g.strokeStyle = '#ecdfbf'; g.lineWidth = 1; for(let k=1;k<5;k++){ g.beginPath(); g.moveTo(0,H*k/5); g.lineTo(W,H*k/5); g.stroke(); }
      const tot = M.reduce((a,x) => a+x[1], 0), seg = tot*60/C[id].bpm/f, pxs = Math.min((W-30)/seg, 108); let x = 15; const u = tocant && tocant.id === id && tocant.V === V ? (So.now-tocant.t0) : -1; let t = 0;
      M.forEach(([n,b]) => { const D = b*60/C[id].bpm/f, y = H-12-((n+tr-34)/(98-34))*(H-24), k = V && V.cr ? .35+.9*t/seg : V ? .6+V.v*.5 : 1, on = u >= t && u < t+D; g.fillStyle = on ? '#0f7a37' : '#a97a12'; g.beginPath(); g.roundRect(x+1.5, y-6*k, Math.max(4, D*pxs-3), 12*k, 5*k); g.fill(); x += D*pxs; t += D; }); });
    return d;
  }
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>';
  const play = (t, fn) => { const b = el('button','pl', PLAY); b.setAttribute('aria-label', t); b.onclick = fn; return b; };
  const fitxa = id => `<div class="fitxa">${Escut(id)}<div><b style="font-size:1.12rem">${C[id].n}</b> · <i>«${C[id].l}»</i><p class="p">${C[id].s}</p></div></div>`;

  Joc.app({
    id:'sports-s2-leitmotiv', tema:'s2', sessio:'Sessió 2 · Un himne i un escut', title:'De qui és aquest leitmotiv?',
    hook:'Un <b>leitmotiv</b> és un motiu curt que et diu qui arriba abans de veure\'l. Sis clubs, sis motius: descobreix de qui és cadascun <b>pel ritme, l\'altura i el timbre</b>.',
    steps:['<b>Del so al club:</b> escolta el motiu i tria\'n l\'escut.','<b>Del club al so:</b> llegeix la història i tria quin motiu li va bé.','<b>El motiu canvia:</b> és el mateix, però ara explica una altra cosa. Què ha passat?','Cada motiu té un <b>dibuix</b>: més amunt, més agut; més llarg, més durada.'],
    learn:['Què és un leitmotiv i per a què serveix','Lligar so, lema i relat','Ritme, altura i timbre com a pistes','Com es transforma un motiu'],
    img:'dib_tunel.webp', alt:'Dos equips surten del túnel cap a l\'estadi', credit:'Il·lustració feta amb IA', pos:'50% 35%', durada:4, unitat:['Rondes','8'], start:'Escolta el primer',
    onStart(){ ordre = shuffle(IDS); ronda(0); }
  });
  function ronda(i){
    So.para(bus); tocant = null; if(i >= TOT) return Joc.end({ title:p => p >= 75 ? 'Orella de compositor' : p >= 50 ? 'Bona orella' : 'Els motius encara se t\'escapen', msg:() => 'Quan facis l\'himne del teu club, pensa quin motiu el faria reconèixer.' });
    (i < 3 ? soClub : i < 6 ? clubSo : canvi)(i);
  }
  const altres = (id, n) => shuffle(IDS.filter(x => x !== id)).slice(0, n);
  const fbk = (b, ok, h, i) => { Joc.marca(i, ok); Joc.feedback(b, ok, h, () => ronda(i+1), i < 7 ? 'Següent' : 'Resultat'); };
  function soClub(i){
    const id = ordre[i], b = Joc.play('Del so al club', `Ronda ${i+1} de ${TOT}`, i, TOT), s = el('div','so'); s.append(play('Escolta el motiu', () => sona(id)), traç(id)); b.append(el('h2', null, 'De quin club és aquest motiu?'), s);
    const g = el('div','clubs'); let fet = false; shuffle([id, ...altres(id, 2)]).forEach(k => { const x = el('button','club', `${Escut(k)}<b>${C[k].n}</b><i>«${C[k].l}»</i><span>${C[k].s}</span>`); if(Joc.prova) x.__ok = k === id; x.dataset.k = k; x.onclick = () => { if(fet) return; fet = true; const ok = k === id; x.classList.add(ok ? 'ok' : 'ko'); [...g.children].forEach(y => { y.disabled = true; if(y.dataset.k === id) y.classList.add('ok'); }); Joc.rec('Del so a la identitat', ok, `Fixa't en tres pistes: el ritme (marxa o vaivé), l'altura (greu o agut) i el timbre (metall, flauta, campana).`); sona(id); fbk(b, ok, `<b>${C[id].n}</b>: motiu <b>${C[id].c.toLowerCase()}</b>, ${C[id].w}.`, i); }; g.appendChild(x); });
    b.appendChild(g); setTimeout(() => g.isConnected && !fet && sona(id), 450);
  }
  function clubSo(i){
    const id = ordre[i], b = Joc.play('Del club al so', `Ronda ${i+1} de ${TOT}`, i, TOT); b.append(el('h2', null, 'Quin motiu li va bé a aquest club?'), el('div', null, fitxa(id))); const g = el('div','motius'); let fet = false;
    shuffle([id, ...altres(id, 2)]).forEach((k,j) => { const r = el('div','mot'), t = el('button','btn small', `Tria el ${'ABC'[j]}`); if(Joc.prova) t.__ok = k === id; r.dataset.k = k; t.classList.add('tria'); r.append(play(`Escolta el motiu ${'ABC'[j]}`, () => sona(k)), traç(k, null, 78), t); t.onclick = () => { if(fet) return; fet = true; const ok = k === id; r.classList.add(ok ? 'ok' : 'ko'); [...g.children].forEach(y => { y.querySelector('.tria').disabled = true; if(y.dataset.k === id) y.classList.add('ok'); }); Joc.rec('De la identitat al so', ok, 'Busca una paraula clau al lema o a la història i pregunta\'t com sonaria: ràpid o lent, greu o agut, suau o brillant.'); sona(id); fbk(b, ok, `<b>${C[id].n}</b>: motiu <b>${C[id].c.toLowerCase()}</b>, ${C[id].w}.${ok ? '' : ` El que has triat és d'un altre club: ${C[k].n}.`}`, i); }; g.appendChild(r); });
    b.appendChild(g);
  }
  function canvi(i){
    const id = ordre[i-6], vk = i === 6 ? (canvi.v = shuffle(Object.keys(VAR)))[0] : canvi.v[1], V = VAR[vk], b = Joc.play('El motiu canvia', `Ronda ${i+1} de ${TOT}`, i, TOT);
    b.append(el('h2', null, `El motiu ${/^Els|^Ratpenats/.test(C[id].n) ? 'dels' : /^Penya/.test(C[id].n) ? 'de la' : 'del'} ${C[id].n.replace(/^Els /, '')} ha canviat. Què explica ara?`)); const g = el('div','motius');
    [['Original', null],['Ara', V]].forEach(([t,v]) => { const r = el('div','mot'); r.append(play(`Escolta: ${t}`, () => sona(id, v)), traç(id, v, 78), el('b', null, t)); g.appendChild(r); }); b.appendChild(g);
    Joc.ask(b, null, { topic:'Transformar un leitmotiv', fix:1, why:`Són les mateixes notes en el mateix ordre, però ara ${V.w}. Per això encara reconeixes el club i, alhora, entens què ha passat.`, opts:Object.keys(VAR).map(k => ({ t:VAR[k].t, ok:k === vk })), onPick:ok => { Joc.marca(i, ok); sona(id, V); }, cb:() => ronda(i+1), next:i < 7 ? 'Següent' : 'Resultat' });
  }
})();
