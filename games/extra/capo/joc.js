'use strict';
(function(){
  const { el, So } = Joc, NIV = ['Res','Poc','Mig','Fort'], CN = { r:['Ritme','tambor','#8a5a00'], v:['Veu','cap_parlant','#0f7a37'], c:['Cor','megafon','#2b5f8f'] };
  /* model de claredat de la lletra (0-100): la veu suma; cor, ritme i soroll la tapen */
  const clar = (e, n) => e.v ? Math.max(0, Math.min(100, Math.round([0,60,80,100][e.v]-.9*(e.c*15+e.r*8+n*14)+10))) : 0, OK = 55;
  const quasi = (e, n) => { const q = [['el cor', e.c*15], ['el ritme', e.r*8], ['el soroll', n*14]].sort((a,b) => b[1]-a[1])[0]; return q[1] ? q[0] : 'la veu fluixa'; };
  const M = [
    { t:'La grada està freda', p:'Falten deu minuts per començar. La gent xerra i ningú pica al mateix temps.', o:'Que tothom agafi el pols abans de cantar.', n:1, ic:'cronometre', top:'Primer el pols',
      f:e => e.r < 2 ? 'Cal un <b>ritme</b> clar, mig o fort: sense pols comú ningú entra alhora.' : e.v+e.c > 1 ? 'Primer <b>només el pols</b>. Si ja hi poses veu i cor, la gent no sap què ha de seguir.' : '', b:'El bombo dona el pols i tothom s\'hi sincronitza.', s:{ r:3, v:0, c:0 } },
    { t:'Lletra nova', p:'Avui estreneu un vers que ningú coneix.', o:'Que s\'entengui cada paraula, amb pols de fons.', n:1, ic:'partitura', top:'Que s\'entengui la lletra',
      f:e => !e.r ? 'Deixa una mica de <b>ritme</b>: sense pols, la gent no sap quan entrar.' : e.c > 1 ? 'El <b>cor</b> encara no se sap la lletra i la tapa. Baixa\'l.' : clar(e,1) < OK ? null : '', b:'Una veu al davant i poc cor: així s\'aprèn una lletra nova.', s:{ r:1, v:3, c:0 } },
    { t:'La tornada', p:'Arriba el «lo-lo-lo». No hi ha lletra per entendre.', o:'Que soni a multitud, amb pols.', n:1, ic:'festa', top:'Cor a la tornada',
      f:e => e.c < 2 ? 'Aquí mana el <b>cor</b>: puja\'l. La multitud és el missatge.' : !e.r ? 'Sense <b>ritme</b>, la multitud es desfà.' : e.v > e.c ? 'La <b>veu</b> sola no ha de passar davant del cor en un «lo-lo-lo».' : '', b:'Al Lo-lo-lo no cal entendre paraules: hi entra tothom.', s:{ r:2, v:1, c:3 } },
    { t:'Un jugador a terra', p:'Un jugador de l\'altre equip s\'ha fet mal i l\'atenen a la pista.', o:'Fes el que ha de fer una bona grada.', n:0, ic:'silenci', top:'Saber callar',
      f:e => e.r+e.v+e.c ? 'Quan algú pren mal, la grada <b>calla</b>. Sigui de l\'equip que sigui.' : '', b:'El silenci també és una decisió, i és respecte.', s:{ r:0, v:0, c:0 } },
    { t:'L\'altra grada canta fort', p:'Hi ha molt de soroll i heu de recordar la lletra a la vostra gent.', o:'Que s\'entengui la lletra, amb una mica de pols.', n:3, ic:'altaveu', top:'Emmascarament',
      f:e => !e.r ? 'Deixa una mica de <b>ritme</b>: amb tant de soroll cal un pols per no perdre\'s.' : clar(e,3) < OK ? null : '', b:'Amb soroll no cal que tothom cridi: cal treure el que tapa la veu.', s:{ r:1, v:3, c:0 } },
    { t:'Pregunta i resposta · 1', p:'Tu crides «Els Far no s\'apaguen» i la grada et contestarà.', o:'Ara sona la pregunta: que se senti una sola veu.', n:1, ic:'megafon', top:'Pregunta i resposta',
      f:e => e.c ? 'Si el <b>cor</b> sona ara, no hi ha pregunta: tothom parla alhora.' : e.v < 2 ? 'La pregunta l\'ha de sentir tota la grada: puja la <b>veu</b>.' : e.r > 1 ? 'Baixa el <b>ritme</b> perquè la frase quedi al descobert.' : '', b:'Una veu sola i espai al voltant: tothom sap que li toca contestar.', s:{ r:1, v:3, c:0 } },
    { t:'Pregunta i resposta · 2', p:'Ja han sentit la pregunta. Ara contesten.', o:'Que respongui tota la grada.', n:1, ic:'encaixada', top:'Pregunta i resposta',
      f:e => e.c < 2 ? 'La resposta és del <b>cor</b>: puja\'l.' : e.v > 1 ? 'Aparta la <b>veu</b>: ara els toca a ells.' : '', b:'El contrast entre una veu i cent és el que emociona.', s:{ r:2, v:0, c:3 } },
    { t:'Un compàs abans de l\'esclat', p:'La tornada final arriba d\'aquí a un compàs. Vols que faci posar la pell de gallina.', o:'Decideix què sona just abans.', n:0, ic:'rellotge_sorra', top:'Saber callar',
      f:e => e.v+e.c+e.r ? 'Prova-ho amb <b>silenci</b>: si abans sona tot, l\'esclat no es nota. És el contrast dinàmic que feia servir Händel.' : '', b:'Un compàs buit i, de cop, tot: el contrast fa l\'esclat més gran.', s:{ r:0, v:0, c:0 } },
    { t:'La gravació de l\'himne', p:'Sou a l\'estudi. Heu doblat la veu per fer el cor i ara toca mesclar.', o:'Que hi hagi les tres capes i s\'entengui la lletra.', n:0, ic:'fader', top:'Mesclar les tres capes',
      f:e => !e.r || !e.c || !e.v ? 'L\'himne necessita les <b>tres capes</b>: ritme, veu i cor.' : e.c >= e.v || e.r >= e.v ? 'La <b>veu</b> ha d\'anar davant: puja-la o baixa el que hi ha al darrere.' : clar(e,0) < OK ? null : '', b:'Veu al davant, cor i ritme al darrere: sona ple i s\'entén.', s:{ r:2, v:3, c:2 } }
  ];
  /* àudio: les tres pistes alineades dels Far */
  const FIT = { r:'els_far_ritme', v:'els_far_veu', c:'els_far_cor' }, buf = {}; let pend = null, viu = null;
  function carrega(){ if(pend) return pend; So.on(); return pend = Promise.all(Object.entries(FIT).map(([k,f]) => fetch(`${Joc.BASE}assets/audio/${f}.mp3`).then(r => { if(!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(b => So.ctx.decodeAudioData(b)).then(b => { buf[k] = b; }).catch(() => {}))); }
  const VOL = [0,.3,.6,1];
  function engega(e, n){
    atura(); const b = So.bus(.9), g = {}, t0 = So.now+.12; viu = { b, g, t0, src:[] };
    ['r','v','c'].forEach(k => { g[k] = So.ctx.createGain(); g[k].gain.value = VOL[e[k]]; g[k].connect(b); if(buf[k]){ const s = So.ctx.createBufferSource(); s.buffer = buf[k]; s.loop = true; s.connect(g[k]); s.start(t0); viu.src.push(s); } });
    if(n){ const s = So.ctx.createBufferSource(), f = So.ctx.createBiquadFilter(), h = So.ctx.createGain(); s.buffer = So.soroll; s.loop = true; f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = .5; h.gain.value = n*.035; s.connect(f).connect(h).connect(b); s.start(t0); viu.src.push(s); }
  }
  function atura(){ if(!viu) return; const v = viu; viu = null; So.para(v.b); setTimeout(() => v.src.forEach(s => { try { s.stop(); } catch(x){} }), 200); }

  Joc.app({
    id:'sports-s3-capo', tema:'s3', sessio:'Sessió 3 · La veu de l\'estadi · Extra', title:'El cap de grada',
    hook:'Tu decideixes què sona: <b>ritme, veu, cor o silenci</b>. Si ho poses tot fort, ningú entén la lletra. Porta la grada d\'Els Far del primer toc fins a la gravació.',
    steps:['Llegeix <b>què passa</b> a la grada i què es necessita.','Tria el nivell de cada capa: <b>res, poc, mig o fort</b>. El dibuix mostra què tapa la veu.','<b>Escolta</b> tant com vulguis i dona l\'ordre. Tens dos intents per moment.'],
    learn:['Capes: ritme, veu i cor','Emmascarament: per què no s\'entén la lletra','Pregunta i resposta','El silenci també és música'],
    img:'dib_capo.webp', alt:'El cap de grada, d\'esquena, parla pel megàfon a una grada plena', credit:'Il·lustració feta amb IA', pos:'50% 12%', durada:6, unitat:['Moments','9'], start:'Agafa el megàfon',
    onStart(){ carrega(); moment(0); }
  });

  /* espectre: greus a l'esquerra, aguts a la dreta. Ratllat vermell = part de la veu tapada */
  function espectre(E, n){ const W = 560, H = 210, c = Joc.canvas(W, H), d = el('div','espec'); c.setAttribute('role','img'); c.setAttribute('aria-label','Dibuix de freqüències: el que tapa la veu surt ratllat'); d.append(c, el('p')); const v = { r:0, v:0, c:0 };
    const gau = (x, m, s) => Math.exp(-(((x-m)/s)**2)); const F = { r:x => .92*gau(x,.13,.09)+.3*gau(x,.6,.13), v:x => .72*gau(x,.46,.15)+.5*gau(x,.72,.09), c:x => .66*gau(x,.43,.19)+.34*gau(x,.7,.12), n:x => .17*gau(x,.5,.4) };
    Joc.loop(() => { ['r','v','c'].forEach(k => v[k] += (E[k]/3-v[k])*(Joc.RM ? 1 : .16)); const g = c.fit(), y0 = H-30, A = H-52; g.fillStyle = '#fff'; g.fillRect(0,0,W,H); g.fillStyle = '#fbf3dc'; g.fillRect(W*.66,8,W*.2,y0-8); g.fillStyle = '#6d5200'; g.font = '600 13px Inter,sans-serif'; g.textAlign = 'center'; g.fillText('consonants', W*.76, 22);
      const cam = f => { g.beginPath(); g.moveTo(0,y0); for(let i=0;i<=90;i++) g.lineTo(W*i/90, y0-A*Math.min(1, f(i/90))); g.lineTo(W,y0); g.closePath(); };
      const tapa = x => v.c*F.c(x)+v.r*F.r(x)*.8+n*F.n(x), veu = x => v.v*F.v(x);
      if(n){ cam(x => n*F.n(x)); g.fillStyle = '#d5dad6'; g.fill(); } cam(x => v.r*F.r(x)); g.fillStyle = 'rgba(138,90,0,.45)'; g.fill(); cam(x => v.c*F.c(x)); g.fillStyle = 'rgba(43,95,143,.42)'; g.fill();
      cam(veu); g.fillStyle = 'rgba(15,122,55,.2)'; g.fill(); g.save(); cam(x => Math.min(veu(x), tapa(x))); g.clip(); g.strokeStyle = '#c23a2b'; g.lineWidth = 2; for(let x=-H;x<W;x+=9){ g.beginPath(); g.moveTo(x,H); g.lineTo(x+H,0); g.stroke(); } g.restore(); cam(veu); g.strokeStyle = '#0f7a37'; g.lineWidth = 3; g.stroke();
      g.fillStyle = '#16301f'; g.fillRect(0,y0,W,2); g.fillStyle = '#41574a'; g.font = '600 13px Inter,sans-serif'; g.textAlign = 'left'; g.fillText('Greus · bombo', 10, H-10); g.textAlign = 'center'; g.fillText('Mitjans · veus', W*.45, H-10); g.textAlign = 'right'; g.fillText('Aguts', W-10, H-10); });
    d.lastChild.innerHTML = '<b style="color:#0f7a37">Verd</b>: la veu. <b style="color:#a32a1c">Ratllat</b>: la part que queda tapada. Les consonants fan entendre les paraules.'; return d; }

  function moment(i){
    const m = M[i], E = { r:0, v:0, c:0 }, b = Joc.play(`Moment ${i+1} de 9`, "La grada d'Els Far", i, 9), G = Grada({ H:innerWidth < 760 ? 460 : 250, lema:'ELS FAR NO S\'APAGUEN' }), sc = el('div','scene'); sc.appendChild(G.canvas); let intents = 0, fet = false, sonant = false;
    Joc.loop(() => { const t = So.ctx ? So.now-So.lat : 0, on = viu && t > viu.t0, p = on ? (t-viu.t0-.3)*112/60 : 0, u = ((p%4)+4)%4; G.draw({ frac:Math.min(1, .08+(on ? E.c*.28+E.r*.05+E.v*.03 : 0)), bombo:on && E.r && (u%1 < .22) && u < 2 ? 1 : 0, clap:on && E.r && u >= 2 && u < 2.3 ? 1 : 0, canta:on && E.c ? 1 : 0, t }); });
    const lay = el('div','lay'), st = el('div','strips'); Object.keys(CN).forEach(k => { const [n,ic,col] = CN[k], s = el('div','strip', `<b><img alt="" src="${ic === 'tambor' ? Joc.spr(ic) : Joc.ico(ic)}">${n}</b><div class="niv" role="radiogroup" aria-label="${n}"></div>`), w = s.lastChild; s.style.setProperty('--c', col); NIV.forEach((t,j) => { const x = el('button', null, t); x.setAttribute('role','radio'); x.setAttribute('aria-checked', !j); x.dataset.p = k+j; x.onclick = () => { if(fet) return; E[k] = j; [...w.children].forEach((y,q) => y.setAttribute('aria-checked', q === j)); if(viu) viu.g[k].gain.setTargetAtTime(VOL[j], So.now, .04); }; w.appendChild(x); }); st.appendChild(s); });
    lay.append(st, espectre(E, m.n)); const a = el('div','acc'), sent = el('button','btn ghost','Escolta'), ok = el('button','btn','Dona l\'ordre'), z = el('div'); a.append(sent, ok);
    b.append(sc, el('div','sit', `<img alt="" src="${Joc.ico(m.ic)}"><div><b>${m.t}</b><p>${m.p} <b style="font-size:1em">${m.o}</b></p></div>`), lay, a, z);
    const toca = async () => { sent.disabled = true; await carrega(); if(!b.isConnected) return; sent.disabled = false; engega(E, m.n); sent.textContent = 'Atura'; };
    sent.onclick = () => { if(viu){ atura(); sent.textContent = 'Escolta'; } else toca(); };
    ok.onclick = () => { if(fet) return; let r = m.f(E); const q = clar(E, m.n); if(r === null) r = E.v ? `La lletra només s'entén un <b>${q} %</b>. El que més la tapa és <b>${quasi(E, m.n)}</b>: això és l'<b>emmascarament</b>. ${E.v < 3 ? 'Puja la veu o baixa el que la tapa.' : 'Baixa el que la tapa.'}` : 'No hi ha <b>veu</b>: ningú pot entendre la lletra.';
      const be = !r; intents++; z.innerHTML = ''; if(!be && intents < 2){ const f = el('div','fb ko', `<div><b>Encara no.</b> ${r} Et queda un intent.</div>`); f.setAttribute('role','status'); z.appendChild(f); f.scrollIntoView({ block:'nearest' }); return; }
      fet = true; a.remove(); Joc.rec(m.top, be ? (intents > 1 ? .7 : 1) : 0, be ? m.b : r); Joc.marca(i, be); if(!be) Object.entries(m.s).forEach(([k,v]) => { fet = false; st.querySelector(`[data-p=${k}${v}]`).click(); fet = true; }); st.querySelectorAll('button').forEach(x => x.disabled = true); if(!viu && E.r+E.v+E.c) toca(); else if(!(E.r+E.v+E.c)) atura();
      if(i === 7) setTimeout(() => { if(b.isConnected){ Object.assign(E, { r:3, v:2, c:3 }); toca(); } }, 2140);
      const pc = E.v && [1,4,8].includes(i) ? ` La lletra s'entén un <b>${clar(E, m.n)} %</b>.` : ''; Joc.feedback(z, be, `${be ? '' : r+' Ara sona una solució possible. '}${m.b}${pc}`, () => { atura(); i < 8 ? moment(i+1) : Joc.end({ title:p => p >= 75 ? 'La grada et segueix' : p >= 50 ? 'Ja tens el megàfon' : 'Massa soroll encara', msg:() => 'A la mescla de l\'himne del club fareu les mateixes decisions.' }); }, i < 8 ? 'Següent' : 'Resultat'); };
  }
  if(Joc.prova) window.__capo = M;
})();
