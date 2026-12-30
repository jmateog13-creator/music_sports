'use strict';
(function(){
  const { el, So, shuffle } = Joc, m = So.midi;
  const CAPES = [{ id:'corda', n:'Corda', s:'violins i baix' },{ id:'cor', n:'Cor', s:'moltes veus' },{ id:'timbal', n:'Timbals', s:'tambors afinats' },{ id:'trompeta', n:'Trompeta natural', s:'sense pistons' }];
  const nom = id => CAPES.find(c => c.id === id).n;
  /* gestos curts originals en Re major */
  const GEST = {
    corda(b,t,v){ [62,66,69,74,69,66,62,69].forEach((x,i) => So.corda(b, t+i*.13, m(x), .13, .13*v)); So.corda(b, t, m(38), 1, .16*v); },
    cor(b,t,v){ [62,66,69,74].forEach(x => So.veu(b, t, m(x), 1, .2*v, 3, true)); },
    timbal(b,t,v){ [[0,50],[.2,50],[.3,45],[.5,50],[.75,50]].forEach(([d,x]) => So.timbal(b, t+d, m(x-12), .9*v, .6)); },
    trompeta(b,t,v){ [[0,74,.16],[.2,74,.08],[.3,74,.08],[.4,78,.18],[.62,81,.5]].forEach(([d,x,l]) => So.trompeta(b, t+d, m(x), l, .19*v)); }
  };
  const DIN = ['p','mf','f'], VOL = { p:.3, mf:.62, f:1.1 };
  /* un bloc de 2 compassos: acords I–V–vi–V o I–IV–I–V */
  const AC = { I:[50,62,66,69], IV:[43,62,67,71], V:[45,61,64,69], vi:[47,62,66,71] };
  function acord(b, t, d, a, capes, v, ritme){
    const [bx, ...al] = AC[a];
    if(capes.includes('corda')){ So.corda(b, t, m(bx), d, .15*v); const ar = [al[0],al[1],al[2],al[0]+12]; const n = Math.round(d/.14); for(let i=0;i<n;i++) So.corda(b, t+i*d/n, m(ar[[0,1,2,3,2,1][i%6]]), d/n, .085*v); }
    if(capes.includes('cor')) al.concat(al[0]+12 > 76 ? [] : al[0]+12).forEach(x => So.veu(b, t, m(x), d, .17*v, 3, true));
    if(capes.includes('timbal')){ const f = a === 'V' ? 45 : 38; (ritme === 'llarg' ? [0,.1,.2,.3,.4] : [0,d*.5,d*.75]).forEach(x => So.timbal(b, t+x, m(f), .85*v, .7)); }
    if(capes.includes('trompeta')){ const nat = { I:[74,78,81], V:[73,76,81], IV:[74,79,83], vi:[74,78,83] }[a]; if(ritme === 'llarg') nat.slice(0,2).concat(81).forEach(x => So.trompeta(b, t, m(x), d, .11*v)); else [[0,nat[0],.3],[d*.375,nat[1],.12],[d*.5,nat[2],d*.4]].forEach(([q,x,l]) => So.trompeta(b, t+q, m(x), l, .17*v)); }
  }
  const FINALS = { VI:['V','I'], Vvi:['V','vi'], IV:['I','V'] };
  function cadencia(b, t, f, capes, v){ const [x,y] = FINALS[f]; acord(b, t, 1.1, x, capes, v); acord(b, t+1.2, 2, y, capes, v, 'llarg'); return 3.3; }
  let bus = null; const para = () => { So.para(bus); bus = null; }, nou = () => { para(); return bus = So.bus(.85); };

  Joc.app({
    id:'sports-s2-simon', tema:'s2', sessio:'Sessió 2 · Un himne i un escut', title:'Simon barroc', accent:'#8a5a00',
    hook:'Händel va escriure «Zadok the Priest» per coronar un rei. El secret és <b>esperar</b>: tensió suau, i de cop entra tot. Aprèn a reconèixer les capes i <b>construeix el teu clímax</b>.',
    steps:['<b>Memòria:</b> escolta quines capes entren i repeteix-ne l\'ordre. Tecles <kbd>1</kbd>–<kbd>4</kbd> o clic.','<b>Orella:</b> distingeix una dinàmica de cop d\'una de gradual, i un final que resol d\'un que no.','<b>Construeix el clímax</b> en quatre blocs: capes, piano o forte, i acord final.'],
    learn:['Capes: corda, cor, timbals i trompeta natural','Contrast dinàmic: de piano a forte de cop','Cadència V-I: el final que resol','Com es prepara un clímax'],
    img:'handel.webp', alt:'Retrat de Georg Friedrich Händel', credit:'Händel, per Balthasar Denner · domini públic', pos:'50% 32%', durada:6, unitat:['Parts','3'], start:'Obre la partitura',
    onStart(){ simon(0); }
  });
  const TOT = 8;

  /* ---------- 1 · memòria ---------- */
  function simon(i){
    const L = [3,4,5][i], seq = []; while(seq.length < L){ const c = CAPES[Math.random()*4|0].id; if(c !== seq[seq.length-1]) seq.push(c); }
    const b = Joc.play('Memòria de capes', `Seqüència de ${L}`, i, TOT), cec = i === 2;
    const h = el('h2', null, 'Escolta l\'ordre'), p = el('p','p', cec ? 'Ara les targetes no s\'il·luminen: fes-ho només d\'orella. Si no pots sentir-ho bé, activa la llum.' : 'Mira quina capa s\'il·lumina i com sona. Després, repeteix l\'ordre.');
    const g = el('div','cor4'), s = el('div','seq', '<span></span>'.repeat(L)), r = el('div','row'), again = el('button','btn small','Torna-ho a sentir'), llum = el('button','btn ghost small','Activa la llum'); r.style.marginTop = '12px'; r.append(again); if(cec) r.append(llum);
    let on = !cec, torn = false, pos = 0, my = 0, err = 0;
    const bt = {}; CAPES.forEach((c,k) => { const x = el('button','capa', `<kbd>${k+1}</kbd>${Dibuix(c.id)}${c.n}<small>${c.s}</small>`); x.onclick = () => toca(c.id); bt[c.id] = x; g.appendChild(x); });
    b.append(h, p, g, s, r);
    const llueix = (id, ms) => { bt[id].classList.add('sona'); setTimeout(() => bt[id].classList.remove('sona'), ms); };
    async function mostra(){ const k = ++my; torn = false; pos = 0; [...s.children].forEach(x => { x.className = ''; x.textContent = ''; }); h.textContent = 'Escolta l\'ordre'; again.disabled = true; Object.values(bt).forEach(x => x.disabled = true); const q = nou(), t = So.now+.35; seq.forEach((id,j) => GEST[id](q, t+j*1.25, 1));
      for(let j=0;j<L;j++){ await Joc.espera(j ? 1250 : 350); if(k !== my || !g.isConnected) return; if(on) llueix(seq[j], 1000); s.children[j].textContent = '♪'; }
      await Joc.espera(1150); if(k !== my || !g.isConnected) return; [...s.children].forEach(x => x.textContent = ''); torn = true; again.disabled = false; Object.values(bt).forEach(x => x.disabled = false); h.textContent = 'Ara tu: repeteix l\'ordre'; }
    function toca(id){
      if(!torn) return; const q = nou(); GEST[id](q, So.now+.02, 1); llueix(id, 350); const ok = id === seq[pos], c = s.children[pos]; c.textContent = nom(id).split(' ')[0]; c.className = ok ? 'ok' : 'ko';
      if(!ok){ err++; torn = false; if(err < 2){ h.textContent = `No: aquí no entrava ${nom(id)}. Escolta-ho un altre cop.`; setTimeout(() => g.isConnected && mostra(), 1500); return; } return acaba(false); }
      if(++pos === L){ torn = false; acaba(true); }
    }
    function acaba(ok){ again.disabled = true; r.remove(); Object.values(bt).forEach(x => x.disabled = true); Joc.rec('Reconèixer les capes', ok ? (err ? .7 : 1) : 0, 'La trompeta és brillant i penetrant; el timbal, greu i sec; la corda, ràpida i contínua; el cor, veus que s\'aguanten.'); Joc.marca(i, ok);
      Joc.feedback(b, ok, ok ? 'Reconèixer cada capa et servirà per decidir quan ha d\'entrar.' : `L'ordre era: <b>${seq.map(nom).join(' → ')}</b>. Fixa't en el timbre: la trompeta és brillant i el timbal, greu.`, () => { para(); i < 2 ? simon(i+1) : orella(0); }, 'Continua'); }
    const key = e => { if(!g.isConnected) return removeEventListener('keydown', key); if(e.metaKey || e.ctrlKey) return; const c = CAPES[+e.key-1]; if(c && torn && !e.repeat){ e.preventDefault(); toca(c.id); } }; addEventListener('keydown', key);
    if(Joc.prova) window.__simon = { seq, get torn(){ return torn; }, toca };
    again.onclick = mostra; llum.onclick = () => { on = !on; llum.textContent = on ? 'Apaga la llum' : 'Activa la llum'; }; mostra();
  }

  /* ---------- 2 · orella ---------- */
  function dibuixaForma(vs, posicio){ const c = Joc.canvas(900, 150), h = el('div','forma'); h.appendChild(c); let t0 = 0, dur = 1, on = false; h.sona = (t,d) => { t0 = t; dur = d; on = true; };
    Joc.loop(() => { const g = c.fit(); g.fillStyle = '#fffdf7'; g.fillRect(0,0,900,150); const n = 150, x = k => 16+k*(868/n), f = k => { const u = k/n*(vs.length-1), i = Math.min(vs.length-2, u|0); return vs[i]+(vs[i+1]-vs[i])*(u-i); }, pr = on ? (So.now-t0)/dur : -1;
      for(let k=0;k<n;k++){ const a = f(k)*56*(.72+.28*Math.abs(Math.sin(k*1.9)*Math.cos(k*.7))); g.fillStyle = k/n < pr ? '#8a5a00' : '#d9b766'; g.fillRect(x(k), 75-a, 4, a*2); }
      g.fillStyle = '#5d4300'; g.font = '700 italic 22px Georgia,serif'; g.fillText(vs[0] < .5 ? 'p' : 'f', 14, 26); g.textAlign = 'right'; g.fillText(vs[vs.length-1] < .5 ? 'p' : 'f', 886, 26); g.textAlign = 'left'; }); return h; }
  const FORMES = { cop:[.22,.22,.22,.22,.22,.22,.22,.99,1,1,1,1,1], grad:[.2,.27,.34,.41,.48,.55,.62,.69,.76,.83,.9,.96,1], igual:[.6,.6,.6,.6,.6,.6,.6] };
  function frase(tipus){ const q = nou(), t = So.now+.15, D = .95, v = k => { const F = FORMES[tipus], u = k/7*(F.length-1); return .15+F[Math.round(u)]*.85; }; ['I','V','vi','V','I','IV','V','I'].forEach((a,k) => acord(q, t+k*D, D*.96, a, ['corda','cor'], v(k))); return [t, 8*D]; }
  function orella(j){
    const n = 3+j, b = Joc.play('Orella barroca', j < 2 ? 'Dinàmica' : 'Cadència', n, TOT), r = el('div','row'); r.style.margin = '10px 0 0';
    if(j < 2){
      if(!j) orella.ord = Math.random() < .5 ? ['cop','grad'] : ['grad','cop']; const t = orella.ord[j];
      b.append(el('h2', null, 'Com canvia la intensitat?')); const play = el('button','btn','Escolta la frase'), veu = el('button','btn ghost','Mostra\'n la forma'); r.append(play, veu); b.appendChild(r); const F = dibuixaForma(FORMES[t]); F.hidden = true; b.appendChild(F);
      play.onclick = () => { const [a,d] = frase(t); F.sona(a, d); play.innerHTML = 'Torna-ho a sentir'; }; veu.onclick = () => { F.hidden = !F.hidden; }; const z = el('div'); b.appendChild(z);
      Joc.ask(z, null, { topic:'Contrast dinàmic', fix:1, why:t === 'cop' ? 'Passa de <b>piano a forte de cop</b>: és un <b>contrast dinàmic</b>, molt típic del Barroc.' : 'Creix <b>a poc a poc</b>: és un <b>crescendo</b>. El contrast barroc, en canvi, salta de cop.', opts:[{ t:'Contrast: de piano a forte de cop', ok:t === 'cop' },{ t:'Creix a poc a poc', ok:t === 'grad' },{ t:'No canvia: sempre igual' }], onPick:ok => { F.hidden = false; Joc.marca(n, ok); }, cb:() => { para(); orella(j+1); } });
      setTimeout(() => { if(play.isConnected && So.now) play.click(); }, 400);
    } else {
      const bo = j === 2 ? 'VI' : ['VI','Vvi','IV'][Math.random()*3|0], ordre = shuffle(j === 2 ? ['VI','IV'] : ['VI','Vvi']);
      b.append(el('h2', null, j === 2 ? 'Quin final resol la tensió?' : 'Un final enganya: quin és el que acaba de debò?'), el('p','p', 'Escolta els dos finals. L\'un tanca la frase; l\'altre et deixa esperant.'));
      ordre.forEach((f,k) => { const x = el('button','btn ghost', `Final ${'AB'[k]}`); x.onclick = () => { const q = nou(), t = So.now+.1; acord(q, t, .95, 'I', ['corda','cor'], .8); acord(q, t+1, .95, 'IV', ['corda','cor'], .85); cadencia(q, t+2, f === 'IV' ? 'IV' : f, ['corda','cor','timbal'], 1); [...r.children].forEach(y => y.classList.remove('gold')); x.classList.remove('ghost'); x.classList.add('gold'); }; r.appendChild(x); }); b.appendChild(r); const z = el('div'); b.appendChild(z);
      Joc.ask(z, null, { topic:'Cadència V-I', fix:1, why:j === 2 ? 'El que resol és <b>V-I</b>: l\'acord V crea tensió i l\'I és arribar a casa. L\'altre s\'atura en el V.' : 'El que acaba és <b>V-I</b>. L\'altre va del V a un acord inesperat: l\'orella esperava casa i no hi arriba.', opts:ordre.map((f,k) => ({ t:`Final ${'AB'[k]}`, ok:f === 'VI' })), onPick:ok => Joc.marca(n, ok), cb:() => { para(); j < 3 ? orella(j+1) : clima(); } });
    }
  }

  /* ---------- 3 · construeix el clímax ---------- */
  function clima(){
    const E = { corda:[1,0,0,0], cor:[0,0,0,0], timbal:[0,0,0,0], trompeta:[0,0,0,0], din:['mf','mf','mf','mf'], fi:null }; let intents = 0, tok = 0;
    const b = Joc.play('Construeix el clímax', 'Quatre blocs i un final', 7, TOT); b.append(el('h2', null, 'Fes-ho com Händel: espera… i esclata'), el('p','p', 'Tria quines capes sonen a cada bloc, la intensitat (<b>p</b> piano, <b>mf</b> mig, <b>f</b> forte) i l\'acord final. Escolta-ho tants cops com vulguis abans de presentar-ho.'));
    const g = el('div','partit'); g.appendChild(el('div')); ['Bloc 1','Bloc 2','Bloc 3','Bloc 4'].forEach(x => g.appendChild(el('div','h top', x))); const col = [[],[],[],[]];
    CAPES.forEach(c => { g.appendChild(el('div','h', Dibuix(c.id)+(c.id === 'trompeta' ? 'Trompeta' : c.n))); for(let k=0;k<4;k++){ const x = el('button','cel', E[c.id][k] ? 'Sona' : '–'); x.setAttribute('aria-pressed', !!E[c.id][k]); x.setAttribute('aria-label', `${c.n}, bloc ${k+1}`); x.onclick = () => { E[c.id][k] ^= 1; x.setAttribute('aria-pressed', !!E[c.id][k]); x.textContent = E[c.id][k] ? 'Sona' : '–'; }; col[k].push(x); g.appendChild(x); } });
    g.appendChild(el('div','h','Intensitat')); for(let k=0;k<4;k++){ const x = el('button','cel din', `<i>${E.din[k]}</i>`); x.setAttribute('aria-label', `Intensitat del bloc ${k+1}: ${E.din[k]}`); x.onclick = () => { E.din[k] = DIN[(DIN.indexOf(E.din[k])+1)%3]; x.innerHTML = `<i>${E.din[k]}</i>`; x.setAttribute('aria-label', `Intensitat del bloc ${k+1}: ${E.din[k]}`); }; col[k].push(x); g.appendChild(x); }
    const f = el('div','fin','<b>Acord final:</b>'), F = [['VI','V → I'],['Vvi','V → VI'],['IV','I → V']]; F.forEach(([k,t]) => { const x = el('button','cel', t); x.setAttribute('aria-pressed', false); x.onclick = () => { E.fi = k; [...f.querySelectorAll('button')].forEach(y => y.setAttribute('aria-pressed', y === x)); pres.disabled = false; const q = nou(); cadencia(q, So.now+.05, k, ['corda','cor'], .8); }; f.appendChild(x); });
    const r = el('div','row'), play = el('button','btn ghost','Escolta\'l sencer'), pres = el('button','btn','Presenta\'l'); r.style.marginTop = '14px'; pres.disabled = true; r.append(play, pres); const z = el('div'); b.append(g, f, r, z);
    if(Joc.prova) window.__clima = E;
    async function sona(){ const k = ++tok, q = nou(), t = So.now+.2, D = 1.15; [['I','V'],['vi','V'],['I','IV'],['I','IV']].forEach((p,i) => p.forEach((a,j) => acord(q, t+(i*2+j)*D, D*.97, a, CAPES.map(c => c.id).filter(c => E[c][i]), VOL[E.din[i]])));
      const c4 = CAPES.map(c => c.id).filter(c => E[c][3]); cadencia(q, t+8*D, E.fi || 'IV', c4.length ? c4 : ['corda'], VOL[E.din[3]]);
      for(let i=0;i<=5;i++){ col.flat().forEach(x => x.classList.remove('sona')); f.querySelectorAll('.sona').forEach(x => x.classList.remove('sona')); if(i < 4) col[i].forEach(x => x.classList.add('sona')); else if(i === 4){ const a = f.querySelector('[aria-pressed=true]'); a && a.classList.add('sona'); } if(i === 5) break; await Joc.espera(i < 4 ? 2*D*1000 : 3000); if(k !== tok || !g.isConnected) return; } }
    play.onclick = () => { sona(); };
    pres.onclick = () => {
      intents++; const n = k => CAPES.filter(c => E[c.id][k]).length, d = E.din.map(x => DIN.indexOf(x));
      const C = [
        ['Comença amb poca cosa', d[0] === 0 && n(0) >= 1 && n(0) <= 2, 'El primer bloc ha de ser <b>piano</b> i amb una o dues capes. Si ja ho dones tot, no pots créixer.', 'Construir un clímax'],
        ['La tensió dura', d[1] <= d[2] && d[0] <= d[1] && n(0) <= n(1) && n(1) <= n(2) && n(2) <= n(3) && n(1) > 0, 'Cap bloc no pot tenir menys capes ni menys intensitat que l\'anterior.', 'Construir un clímax'],
        ['Contrast de cop', d.some((x,i) => i && x-d[i-1] === 2), 'Falta un salt directe de <b>p</b> a <b>f</b> entre dos blocs seguits: això és el contrast barroc.', 'Contrast dinàmic'],
        ['Trompeta i timbals, guardats per al final', !E.trompeta[0] && !E.trompeta[1] && !E.timbal[0] && !E.timbal[1] && E.trompeta[3] && E.timbal[3], 'Guarda la <b>trompeta</b> i els <b>timbals</b> per a l\'esclat: ni al bloc 1 ni al 2, i sí al 4.', 'Reservar la trompeta i els timbals'],
        ['El cor hi és a l\'esclat', !!E.cor[3] && d[3] === 2, 'Al bloc 4 hi ha d\'haver el <b>cor</b> i ha de ser <b>forte</b>.', 'Construir un clímax'],
        ['El final resol', E.fi === 'VI', 'Tanca amb <b>V → I</b>: és la cadència que l\'orella reconeix com a arribada.', 'Cadència V-I']
      ], bons = C.filter(c => c[1]).length;
      z.innerHTML = ''; z.appendChild(el('div','chk', C.map(c => `<div class="${c[1] ? 'ok' : 'ko'}"><b>${c[1] ? '✓' : '✗'} ${c[0]}</b>${c[1] ? '' : '<br>'+c[2]}</div>`).join(''))); sona();
      const tanca = () => { C.forEach(c => Joc.rec(c[3], !!c[1], c[2])); Joc.marca(7, bons >= 5); para(); tok++; Joc.end({ title:p => p >= 75 ? 'Digne d\'una coronació' : p >= 50 ? 'Bona obertura' : 'El clímax encara no arriba', msg:() => `Clímax: <b>${bons} de 6</b> punts complerts.` }); };
      if(bons === 6 || intents >= 3){ pres.disabled = true; g.querySelectorAll('button').forEach(x => x.disabled = true); f.querySelectorAll('button').forEach(x => x.disabled = true); Joc.feedback(z, bons >= 5, bons === 6 ? 'Has fet servir la recepta de fa 300 anys: espera suau, esclat i cadència. És la mateixa que sents a l\'himne de la Champions.' : `Has complert ${bons} de 6 punts. Els que falten surten a l'informe.`, tanca, 'Informe final'); }
      else { const x = el('div','fb ko', `<div><b>${bons} de 6.</b> Canvia el que està marcat i torna a presentar-lo. Intents que queden: ${3-intents}.</div>`); x.setAttribute('role','status'); z.appendChild(x); z.scrollIntoView({ block:'nearest' }); }
    };
  }
})();
