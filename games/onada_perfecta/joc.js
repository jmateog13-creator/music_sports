'use strict';
(function(){
  const { el, So } = Joc, CLAU = 'sports_latencia';
  /* patró en corxeres (8 per compàs): P = bombo, C = clap, . = res */
  const NIVELLS = [
    { nom:'Assaig', bpm:80, patro:'P.P.C...', compassos:4, guia:4, assaig:true, txt:'Va lent i no puntua. Escolta la guia i pica amb ella.' },
    { nom:'Nivell 1', bpm:100, patro:'P.P.C...', compassos:6, guia:6, txt:'Un pols de marxa. La guia sona tota l\'estona. El quart temps és silenci: no hi piquis.' },
    { nom:'Nivell 2', bpm:120, patro:'P.P.C...', compassos:8, guia:4, txt:'Més ràpid. A mig camí la guia calla i la grada només et sent a tu.' },
    { nom:'Nivell 3', bpm:104, patro:'PPC.PPC.', compassos:8, guia:4, txt:'El patró es dobla: dos PUM-PUM-CLAP a cada compàs. A mig camí la guia calla.' }
  ];
  const PREG = [
    { q:'El patró PUM-PUM-CLAP s\'ha repetit sense canviar. Com se\'n diu, d\'un patró així?', topic:'Ostinato', why:'Un <b>ostinato</b> és un patró curt que es repeteix. Com que és fàcil de predir, tothom s\'hi pot afegir.', opts:[{ t:'Ostinato', ok:1 },{ t:'Cadència', fb:'La cadència és un final d\'acords. Un patró curt que es repeteix és un <b>ostinato</b>.' },{ t:'Estrofa', fb:'L\'estrofa és un grup de versos. Un patró curt que es repeteix és un <b>ostinato</b>.' }] },
    { q:'La guia ha callat i la grada ha continuat picant. Com pot ser?', topic:'Sincronització', why:'Amb un <b>pols estable</b> el cervell sap quan vindrà el cop següent i s\'hi avança. Això és la <b>sincronització</b>.', opts:[{ t:'El pols és estable i el cervell prediu el cop següent', ok:1 },{ t:'Perquè cadascú pica quan vol' },{ t:'Perquè piquen més fort' }] },
    { q:'Si pugéssim el patró a 160 BPM, què li passaria a la grada?', topic:'Tempo de grada', why:'Per sobre de 130 BPM costa picar de mans i el ritme es desfà. El tempo de grada és de <b>100 a 130 BPM</b>.', opts:[{ t:'Molta gent no hi arribaria i el ritme es desfaria', ok:1 },{ t:'S\'hi afegiria tothom més de pressa' },{ t:'Res: el tempo no importa' }] }
  ];
  let lat = null, tranquil = false, resultats = [];
  try { const v = JSON.parse(localStorage.getItem(CLAU)); if(Number.isFinite(v) && v > -.1 && v < .5) lat = v; } catch(e){}
  const latencia = () => lat == null ? So.lat : lat;
  /* moment (rellotge d'àudio) en què s'ha premut, encara que l'esdeveniment arribi tard */
  const ara = e => So.now - Math.max(0, Math.min(.2, (performance.now()-(e && e.timeStamp || performance.now()))/1000));

  Joc.app({
    id:'sports-s1-onada', tema:'s1', sessio:'Sessió 1 · El batec de la grada', title:'L\'onada perfecta',
    hook:'La grada està freda. Pica el <b>PUM-PUM-CLAP</b> a temps i veuràs com la gent s\'hi va afegint, fila a fila. Si et perds, s\'asseuen.',
    steps:['<b>Ajusta el so</b>: deu tocs perquè el joc sàpiga quant triga a sonar el teu aparell.','<b>Assaja</b> a poc a poc, sense punts.','<b>Tres nivells.</b> Pica quan la fitxa arriba al cercle: <kbd>F</kbd> PUM, <kbd>J</kbd> CLAP, o els dos botons. Amb <kbd>Espai</kbd> n\'hi ha prou per fer-ho tot.','Al final veuràs si vas <b>avançat o endarrerit</b> i què repassar.'],
    learn:['Mantenir un pols estable','Repetir un ostinato sense guia','Respectar el silenci del patró','Sincronització: per què la grada s\'hi afegeix'],
    img:'grada_kop.webp', alt:'La grada del Kop d\'Anfield plena de gent', credit:'Kop d\'Anfield · geograph.org.uk · CC BY-SA 2.0', durada:5, unitat:['Nivells','3'], start:'Escalfa la grada',
    onStart(){ resultats = []; tranquil = false; lat == null ? calibra() : nivell(0); }
  });

  /* ---------- ajust del so ---------- */
  function calibra(){
    const b = Joc.play('Ajusta el so','Abans de començar'), N = 10;
    b.append(el('h2', null, 'Pica cada vegada que sentis el toc'), el('p','p', 'Sonaran deu tocs iguals. Els dos primers són per agafar el pols. Alguns auriculars sense fil fan arribar el so tard: així ho compensem.'));
    const c = el('div','cal', '<i></i>'.repeat(N)), r = el('div','row'), go = el('button','btn','Comença els tocs'), sk = el('button','btn ghost','Salta-ho'), pad = el('div','pads', '<button class="pad pum" style="grid-column:1/-1">PICA AQUÍ <kbd>Espai</kbd></button>'), msg = el('p','p','');
    msg.setAttribute('role','status'); r.append(go, sk); b.append(c, r, pad, msg); pad.hidden = true;
    let bus, stop, t0, d = [];
    sk.onclick = () => { fi(); nivell(0); };
    const fi = () => { So.para(bus); stop && stop(); removeEventListener('keydown', k); };
    const toc = e => { if(!t0) return; const t = ara(e), i = Math.round((t-t0-.08)/.6); if(i >= 2 && i < N) d.push(t-(t0+i*.6)); };
    const k = e => { if((e.code === 'Space' || e.key === 'f' || e.key === 'j') && !e.repeat && !pad.hidden){ e.preventDefault(); toc(e); } };
    pad.firstChild.onpointerdown = e => { e.preventDefault(); toc(e); };
    addEventListener('keydown', k);
    go.onclick = () => {
      go.blur(); r.hidden = true; pad.hidden = false; d = []; bus = So.bus(); t0 = So.now+.8; for(let i=0;i<N;i++) So.clap(bus, t0+i*.6, .9);
      stop = Joc.loop(() => { const n = Math.floor((So.now-So.lat-t0)/.6); [...c.children].forEach((x,i) => x.classList.toggle('x', i === n && So.now-So.lat-t0-n*.6 < .18));
        if(So.now > t0+N*.6+.3){ fi(); t0 = 0; d.sort((a,b) => a-b); const m = d[d.length>>1], disp = d.length ? d[Math.floor(d.length*.8)]-d[Math.floor(d.length*.2)] : 9;
          if(d.length >= 5 && disp < .22 && m > -.1 && m < .45){ lat = m; try { localStorage.setItem(CLAU, JSON.stringify(+m.toFixed(3))); } catch(e){} msg.innerHTML = `Fet: compensem <b>${Math.max(0, Math.round(m*1000))} ms</b>.`; pad.hidden = true; r.hidden = false; go.innerHTML = 'Anem a l\'assaig →'; go.onclick = () => nivell(0); sk.textContent = 'Repeteix'; sk.onclick = calibra; go.focus(); }
          else { msg.innerHTML = 'No he sentit prou tocs iguals. Torna-ho a provar o salta-ho.'; pad.hidden = true; r.hidden = false; }
        } });
    };
  }

  /* ---------- presentació del nivell ---------- */
  function nivell(i){
    const N = NIVELLS[i], b = Joc.play(N.nom, `${tranquil ? 70 : N.bpm} BPM`, i-1, 3);
    b.append(el('h2', null, N.assaig ? 'Assaig: sense punts' : `${N.nom}: ${i === 1 ? 'el pols de la grada' : i === 2 ? 'sense guia' : 'el patró doble'}`), el('p','p', N.txt));
    const cel = { P:['b','PUM'], C:['c','CLAP'], '.':['s','·'] }, p = el('div','patro');
    for(let k=0;k<4;k++){ const a = N.patro[k*2], z = N.patro[k*2+1]; p.appendChild(el('div', cel[a][0], (a === '.' ? 'silenci' : cel[a][1]+(z !== '.' ? ' '+cel[z][1] : ''))+`<small>temps ${k+1}</small>`)); }
    const r = el('div','row'), go = el('button','btn', N.assaig ? 'Assaja' : 'Som-hi'), tr = el('button','btn ghost', tranquil ? 'Ritme tranquil: sí (70 BPM)' : 'Ritme tranquil: no'), aj = el('button','btn ghost','Ajusta el so');
    r.style.marginTop = '16px'; tr.setAttribute('aria-pressed', tranquil); tr.onclick = () => { tranquil = !tranquil; nivell(i); }; aj.onclick = calibra; go.onclick = () => toca(i);
    r.append(go, tr, aj); if(N.assaig){ const s = el('button','btn ghost','Ja en sé: nivell 1'); s.onclick = () => nivell(1); r.appendChild(s); }
    b.append(p, el('p','p','Tria <b>ritme tranquil</b> si vols anar més a poc a poc. Compta igual.'), r); go.focus({ preventScroll:true });
  }

  /* ---------- tocar ---------- */
  function toca(i){
    const N = NIVELLS[i], bpm = tranquil ? 70 : N.bpm, T = 60/bpm, WIN = tranquil ? .22 : N.patro[1] === 'P' ? .14 : .17;
    const b = Joc.play(N.nom, `${bpm} BPM`, i-1, 3), G = Grada({ H:Math.min(innerWidth < 760 ? 620 : 330, 620) }), sc = el('div','scene'); sc.appendChild(G.canvas);
    const L = Joc.canvas(1000, innerWidth < 760 ? 210 : 118), pi = el('div','scene pista'); pi.appendChild(L);
    const info = el('div','info','<span></span><span></span>'), pads = el('div','pads','<button class="pad pum" aria-label="PUM">PUM <kbd>F</kbd></button><button class="pad clap" aria-label="CLAP">CLAP <kbd>J</kbd></button>');
    info.firstChild.setAttribute('role','status'); b.append(sc, pi, info, pads);
    const bus = So.bus(), t0 = So.now+.5+4*T, notes = [];
    for(let k=0;k<4;k++) So.tic(bus, t0-(4-k)*T, k === 0);
    for(let c=0;c<N.compassos;c++) for(let k=0;k<8;k++){ const x = N.patro[k]; if(x === '.') continue; const t = t0+(c*4+k/2)*T; notes.push({ t, x, st:0 }); if(c < N.guia) (x === 'P' ? So.bombo(bus, t, .55) : So.clap(bus, t, .5)); }
    for(let c=N.guia;c<N.compassos;c++) So.tic(bus, t0+c*4*T, false);   // només un tic al primer temps
    const fi = t0+N.compassos*4*T, ofs = latencia(), vis = Math.max(0, Math.min(.35, ofs));
    let extra = 0, frac = .06, kb = -9, kc = -9, txt = '', col = '', tt = -9, acabat = false, dts = [];
    const diu = (t, c) => { txt = t; col = c; tt = So.now; info.firstChild.textContent = t; info.firstChild.style.color = c; };
    function pica(x, e){
      if(acabat) return; const now = ara(e)-ofs; let best = null;
      if(now < t0-WIN) { x = x || 'P'; (x === 'P' ? So.bombo : So.clap).call(So, bus, So.now, .7); return; }
      for(const n of notes) if(!n.st && Math.abs(n.t-now) <= WIN && (!best || Math.abs(n.t-now) < Math.abs(best.t-now))) best = n;
      if(!x) x = best ? best.x : 'P';
      (x === 'P' ? So.bombo : So.clap).call(So, bus, So.now, .9); if(x === 'P') kb = So.now; else kc = So.now;
      const p = pads.children[x === 'P' ? 0 : 1]; p.classList.add('on'); setTimeout(() => p.classList.remove('on'), 90);
      if(!best){ extra++; frac = Math.max(.03, frac-.05); diu('De més: aquí hi ha silenci', '#a32a1c'); return; }
      const d = now-best.t; best.d = d;
      if(best.x !== x){ best.st = 3; frac = Math.max(.03, frac-.03); diu(best.x === 'P' ? 'Aquí tocava PUM' : 'Aquí tocava CLAP', '#a32a1c'); return; }
      const net = Math.abs(d) <= WIN*.45; best.st = net ? 1 : 2; dts.push(d); frac = Math.min(1, frac+(1/notes.length)*(net ? 1.25 : .8));
      diu(net ? 'Clavat' : d < 0 ? 'Bé, una mica avançat' : 'Bé, una mica endarrerit', net ? '#0b6a2f' : '#6d4f00');
    }
    const key = e => { if(!pads.isConnected) return removeEventListener('keydown', key); if(e.repeat) return; const x = { f:'P', j:'C', ' ':'' }[e.key.toLowerCase()]; if(x === undefined) return; e.preventDefault(); pica(x, e); };
    addEventListener('keydown', key);
    [...pads.children].forEach((p,k) => { p.onpointerdown = e => { e.preventDefault(); pica(k ? 'C' : 'P', e); }; p.onkeydown = e => { if(e.key === 'Enter'){ e.preventDefault(); pica(k ? 'C' : 'P', e); } }; });
    if(Joc.prova) window.__onada = { notes, get now(){ return So.now-ofs; }, pica:x => pica(x, { timeStamp:performance.now() }), WIN };
    Joc.loop(() => {
      const now = So.now-ofs, v = So.now-vis;
      for(const n of notes) if(!n.st && now > n.t+WIN){ n.st = 4; frac = Math.max(.03, frac-.03); diu(n.x === 'P' ? 'S\'ha escapat un PUM' : 'S\'ha escapat un CLAP', '#a32a1c'); }
      const comp = Math.floor((v-t0)/(4*T)); info.lastChild.textContent = v < t0 ? 'Escolta els quatre tocs…' : comp >= N.guia ? 'La guia calla: el pols el poses tu' : `Compàs ${Math.min(comp+1, N.compassos)} de ${N.compassos}`;
      G.draw({ frac, bombo:Math.max(0, 1-(So.now-kb)/.22), clap:Math.max(0, 1-(So.now-kc)/.22), canta:frac > .7, t:v });
      pista(v);
      if(now > fi+.35 && !acabat){ acabat = true; So.para(bus); removeEventListener('keydown', key); acaba(i, notes, extra, dts, G.sumats/G.total); }
    });
    /* pista: les fitxes arriben al cercle */
    function pista(v){
      const g = L.fit(), W = 1000, H = innerWidth < 760 ? 210 : 118, X = 210, px = innerWidth < 760 ? 330 : 235, cy = H*.46, R = H*.27;
      g.fillStyle = '#f1f7f1'; g.fillRect(0,0,W,H); g.fillStyle = '#e2eee3'; g.fillRect(0,cy-R*1.2,W,R*2.4); g.strokeStyle = '#bcd3bf'; g.lineWidth = 2; g.beginPath(); g.moveTo(0,cy); g.lineTo(W,cy); g.stroke();
      g.textAlign = 'center'; g.textBaseline = 'middle';
      for(let k=-4;k<N.compassos*4;k++){ const x = X+(t0+k*T-v)/T*px*.62; if(x < -40 || x > W+40) continue; g.strokeStyle = k%4 === 0 ? '#5b7a64' : '#bcd3bf'; g.lineWidth = k%4 === 0 ? 3 : 1.5; g.beginPath(); g.moveTo(x,cy-R*1.2); g.lineTo(x,cy+R*1.2); g.stroke(); g.fillStyle = '#486752'; g.font = `600 ${H*.13}px "Roboto Mono",monospace`; g.fillText(((k%4)+4)%4+1, x, H*.9);
        if(k >= 0 && N.patro[(((k%4)+4)%4)*2] === '.'){ g.setLineDash([6,5]); g.strokeStyle = '#7d9685'; g.lineWidth = 2.5; g.beginPath(); g.arc(x,cy,R*.5,0,7); g.stroke(); g.setLineDash([]); } }
      const pols = Math.max(0, 1-(((v-t0)/T%1+1)%1)*3); g.fillStyle = 'rgba(255,255,255,.75)'; g.strokeStyle = '#16301f'; g.lineWidth = 5; g.beginPath(); g.arc(X,cy,R*1.08+pols*4,0,7); g.fill(); g.stroke();
      for(let k=notes.length-1;k>=0;k--){ const n = notes[k], x = X+(n.t-v)/T*px*.62; if(x < -60 || x > W+60 || n.st === 1 || n.st === 2) continue; g.globalAlpha = n.st ? .35 : 1;
        const r = R*(N.patro[1] === 'P' ? .74 : .86); g.beginPath(); if(n.x === 'P') g.arc(x,cy,r,0,7); else { g.moveTo(x,cy-r*1.12); g.lineTo(x+r*1.12,cy); g.lineTo(x,cy+r*1.12); g.lineTo(x-r*1.12,cy); g.closePath(); }
        const gr = g.createLinearGradient(0,cy-r,0,cy+r); n.x === 'P' ? (gr.addColorStop(0,'#1c9b4a'), gr.addColorStop(1,'#0c6a2e')) : (gr.addColorStop(0,'#c18d10'), gr.addColorStop(1,'#7c5800')); g.fillStyle = gr; g.fill(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#fff'; g.font = `800 ${r*(n.x === 'P' ? .62 : .52)}px Inter,sans-serif`; g.fillText(n.x === 'P' ? 'PUM' : 'CLAP', x, cy+1); g.globalAlpha = 1; }
      const a = So.now-tt; if(a < .45 && txt){ g.globalAlpha = 1-a/.45; g.strokeStyle = col; g.lineWidth = 7; g.beginPath(); g.arc(X,cy,R*(1.15+(Joc.RM ? 0 : a*1.4)),0,7); g.stroke(); g.globalAlpha = 1; }
    }
  }

  function acaba(i, notes, extra, dts, pct){
    const N = NIVELLS[i], mean = a => a.length ? a.reduce((x,y) => x+y, 0)/a.length : 0, f = x => notes.filter(n => !x || n.x === x);
    const punts = l => l.reduce((a,n) => a+(n.st === 1 ? 1 : n.st === 2 ? .8 : 0), 0)/(l.length || 1);
    const total = Math.max(0, punts(notes)-extra*.5/notes.length*2), bi = Math.round(mean(dts)*1000), sols = notes.slice(Math.round(notes.length*N.guia/N.compassos));
    const b = Joc.play(N.nom, 'Resultat', i-1, 3);
    b.append(el('h2', null, total >= .75 ? 'La grada va amb tu' : total >= .45 ? 'Mitja grada s\'hi ha afegit' : 'La grada no ha trobat el pols'));
    const br = Math.abs(bi) < 35 ? 'Vas <b>al mig del pols</b>.' : bi < 0 ? `Piques <b>${-bi} ms abans</b> d'hora: espera a sentir el cop, no corris.` : `Piques <b>${bi} ms tard</b>: compta «1, 2, 3» i prepara el cop abans que arribi.`;
    b.append(el('p','p', dts.length ? br : 'No ha entrat cap cop. Torna a ajustar el so o prova el ritme tranquil.'));
    b.append(el('div','res', `<div><span class="k">Precisió</span><b>${Math.round(total*100)} %</b></div><div><span class="k">PUM · CLAP</span><b>${Math.round(punts(f('P'))*100)} · ${Math.round(punts(f('C'))*100)} %</b></div><div><span class="k">Cops de més</span><b>${extra}</b></div>`));
    const r = el('div','row'), rep = el('button','btn ghost','Repeteix el nivell'); rep.onclick = () => nivell(i);
    if(N.assaig){ const go = el('button','btn','Nivell 1 →'); go.onclick = () => nivell(1); r.append(go, rep); b.append(r); go.focus({ preventScroll:true }); return; }
    // repetir substitueix el resultat del nivell
    resultats[i-1] = { total, extra:Math.max(0, 1-extra/N.compassos), sols: N.guia < N.compassos ? Math.max(0, punts(sols)-extra*.5/notes.length*2) : null };
    Joc.marca(i-1, total >= .75);
    const go = el('button','btn','Continua →'); go.onclick = () => { r.remove(); Joc.ask(b, PREG[i-1].q, { ...PREG[i-1], topic:null, onPick:ok => resultats[i-1].q = ok, cb:() => i < 3 ? nivell(i+1) : final(), next:i < 3 ? `Nivell ${i+1}` : 'Resultat final' }); };
    r.append(go, rep); b.append(r); go.focus({ preventScroll:true });
  }
  function final(){
    const R = resultats, mit = k => { const a = R.map(x => x[k]).filter(x => x != null); return a.reduce((x,y) => x+y, 0)/a.length; };
    R.forEach((x,i) => Joc.rec('Picar a temps', x.total, 'El pols és com un batec regular. Compta en veu baixa i pica just quan el sents, sense esperar-lo.', 3));
    Joc.rec('El silenci del patró', mit('extra')*Math.min(1, mit('total')*1.5), 'El temps de silenci també forma part de l\'ostinato: si l\'omples, el patró deixa de reconèixer-se.', 1);
    Joc.rec('Aguantar el pols sense guia', mit('sols'), 'Quan la guia calla, continua comptant «1, 2, 3, 4» per dins a la mateixa velocitat.', 2);
    R.forEach((x,i) => Joc.rec(PREG[i].topic, !!x.q, PREG[i].why));
    Joc.end({ title:p => p >= 75 ? 'Onada completa' : p >= 50 ? 'Onada a mig camp' : 'L\'onada s\'ha aturat', msg:() => `Precisió mitjana picant: <b>${Math.round(mit('total')*100)} %</b>.` });
  }
})();
