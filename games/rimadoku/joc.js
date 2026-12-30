'use strict';
(function(){
  const { el, So, shuffle } = Joc, norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const paraules = t => t.trim().split(/\s+/).length;
  /* cada vers: t text · r terminació de rima */
  const N1 = { club:'Els Far', re:/els far/g, e:'AABB', v:[['Els Far, Els Far, ja som aquí,','í'],['lo-lo-lo-lo fins a la fi,','i'],['i des del port venim a cantar,','ar'],['Els Far sortim a guanyar.','ar']] };
  const N2 = { club:'Drac Blau', re:/drac blau/g, e:'ABAB', v:[['Drac Blau, la pista ja crema,','ema'],['lo-lo-lo, cridem amb el cor,','or'],['som de poble i cap repte és problema,','ema'],['Drac Blau, la pilota és d\'or.','or']] };
  const FALLA = [
    { club:'Club del Cim', e:'AABB', v:['Cim, Cim, Cim, pugem cantant,','lo-lo-lo, sempre endavant,','des de dalt de la muntanya tots volem començar a cridar:','Cim, avui hem de guanyar.'], on:2, r:0, why:'El tercer vers té <b>deu paraules</b>: la grada es queda sense aire. El màxim és 8.', o:['des de dalt volem cridar:','des de dalt veiem la vall:','des de dalt de tot del cim tots volem cridar:'], w:'«Des de dalt volem cridar» té 5 paraules i rima amb «guanyar».' },
    { club:'Club de la Forja', e:'AABB', v:['Forja, Forja, ferro i foc,','no ens aturem en cap lloc,','lo-lo-lo, la grada crida:','Forja, juguem un gran partit.'], on:3, r:1, why:'És un AABB: <b>foc / lloc</b> rimen, però <b>crida / partit</b> no.', o:['Forja, ets la nostra vida.','Forja, tornem a la pista.','Forja, ets el club que portem dins tota la vida.'], w:'«Vida» rima amb «crida» i el vers només té 5 paraules.' },
    { club:'Club del Gel', e:'AABB', v:['Gel, la grada ja t\'espera,','hivern, tardor i primavera,','amb calma i precisió,','Gel, el nostre campió.'], on:2, r:3, why:'Rima, és curt i diu el nom dues vegades, però <b>no hi ha cap Lo-lo-lo</b>: qui no se sap la lletra no pot cantar.', o:['lo-lo-lo, amb precisió,','Gel, amb molta precisió,','lo-lo-lo, tots a la pista,'], w:'Ara tothom pot cantar el «lo-lo-lo», i «precisió» continua rimant amb «campió».' }
  ];
  const C1 = { club:'Llops del Nord', re:/llops del nord/g, e:'AABB', v:[['Llops del Nord, ja som aquí,','í'],['lo-lo-lo, cridem així,','í'],['amb la força i amb el cor,','or'],['Llops del Nord, sou un tresor.','or']], x:[['lo-lo-lo, tota la grada,','ada'],['i tots els del poble cantem amb vosaltres aquí,','í'],['el partit ja ha començat,','at']] };
  const C2 = { club:'Onada', re:/onada/g, e:'ABAB', v:[['Onada, la mar ens fa grans,','ans'],['lo-lo-lo, remem cap a port,','ort'],['cantem amb els peus i les mans,','ans'],['Onada, cridem ben fort.','ort']], x:[['Onada, la piscina és plena,','ena'],['i el bombo no para de picar mai prou fort,','ort'],['que avui els nostres amics vénen amb tots els germans,','ans'],['lo-lo-lo, tota la tarda,','arda']] };
  const REGLES = ['Com a màxim 8 paraules per vers','Els versos rimen segons l\'esquema','El nom del club hi surt 2 cops o més','Hi ha un Lo-lo-lo'];
  const TIP = { 0:'Compta les paraules de cada vers: si passes de 8, la grada es queda sense aire.', 1:'Mira només el final de cada vers. AABB: 1 amb 2, 3 amb 4. ABAB: 1 amb 3, 2 amb 4.', 2:'El nom del club ha de sortir dues vegades o més: és el que tothom recorda.', 3:'Un Lo-lo-lo deixa cantar també qui no se sap la lletra.' };
  let N = {};
  Joc.app({
    id:'sports-s3-rimadoku', tema:'s3', sessio:'Sessió 3 · La veu de l\'estadi', title:'Rimadoku de grada',
    hook:'La pancarta és buida i el partit comença. Col·loca els versos perquè <b>rimin</b> i perquè la grada els pugui <b>cantar a la primera</b>.',
    steps:['<b>AABB:</b> rimen 1 amb 2 i 3 amb 4. <b>ABAB:</b> rimen 1 amb 3 i 2 amb 4.','<b>Arrossega</b> cada vers a la pancarta, o toca\'l i anirà al primer lloc lliure. Toca\'l un altre cop per treure\'l.','Després caldrà trobar el <b>vers que falla</b> i muntar càntics amb les <b>quatre regles</b>.'],
    learn:['Rima AABB i ABAB','Versos de 8 paraules com a màxim','Nom del club, 2 cops o més','Un Lo-lo-lo per a tothom'],
    img:'dib_pancarta.webp', alt:'Una grada desplega una pancarta gegant en blanc', credit:'Il·lustració feta amb IA', pos:'50% 55%', durada:7, unitat:['Nivells','5'], start:'Desplega la pancarta',
    onStart(){ munta(0, N1, false); }
  });
  const TOT = 7;
  const marca = t => t.replace(/([\p{L}'·]+)([^\p{L}]*)$/u, '<u>$1</u>$2');
  function comprova(P, vs){ // vs: 4 versos [t, r]
    const par = P.e === 'AABB' ? [1,0,3,2] : [2,3,0,1], rima = vs.map((v,i) => v && vs[par[i]] && norm(v[1]) === norm(vs[par[i]][1])), tot = vs.filter(Boolean).map(v => v[0]).join(' '), pl = vs.every(Boolean);
    const llarg = vs.map(v => v && paraules(v[0]) > 8);
    return { par, rima, llarg, pl, g:[!llarg.some(Boolean), pl && rima.every(Boolean), (norm(tot).match(P.re) || []).length >= 2, /lo-lo/i.test(tot)] };
  }
  /* nivells 1, 2 (ordena) i 4, 5 (munta amb regles) */
  function munta(i, P, amb){
    const b = Joc.play(P.club, amb ? 'Munta el càntic' : 'Ordena els versos', i, TOT); b.append(el('h2', null, amb ? `Munta el càntic: esquema ${P.e} i quatre regles` : `Ordena els versos: esquema ${P.e}`), el('p','p', amb ? 'Hi ha versos de més. Tria\'n quatre que compleixin <b>totes</b> les regles alhora.' : P.e === 'AABB' ? 'Els versos que comparteixen lletra han de rimar: <b>1 amb 2</b> i <b>3 amb 4</b>.' : 'Ara la rima és creuada: <b>1 amb 3</b> i <b>2 amb 4</b>.'));
    const tf = el('div','tifo'), bk = el('div','banc'), slots = [null,null,null,null]; let intents = 0, fet = false; const lin = [...P.e].map((l,k) => { const d = el('div','lin', `<span class="let ${l}">${l}</span><div class="lloc"></div><span class="pc"></span>`); d.dataset.k = k; tf.appendChild(d); return d; });
    let ordre; do ordre = shuffle([...P.v, ...(P.x || [])]); while(!amb && comprova(P, ordre).g[1]);
    const cartes = ordre.map(v => { const c = el('button','vers', marca(v[0])); c.v = v; c.onkeydown = e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toca(c); c.focus(); } }; c.onpointerdown = e => agafa(c, e); return c; });
    const rg = el('div','regles', REGLES.map(r => `<div>${r}</div>`).join('')), r = el('div','row'), ok = el('button','btn','Comprova'), aj = el('button','btn ghost','Marca les rimes'), z = el('div'); r.style.marginTop = '14px'; r.append(ok, aj); b.append(tf); if(amb) b.append(rg); b.append(bk, r, z);
    aj.onclick = () => { b.classList.toggle('mostra'); aj.textContent = b.classList.contains('mostra') ? 'Amaga les rimes' : 'Marca les rimes'; }; b.classList.remove('mostra');
    const pinta = () => { lin.forEach((d,k) => { const c = slots[k], l = d.children[1]; l.textContent = ''; d.classList.toggle('ple', !!c); d.classList.remove('ok','ko'); if(c) l.appendChild(c); else l.innerHTML = `<span class="buit">Vers ${k+1}</span>`; d.children[2].textContent = c ? `${paraules(c.v[0])} paraules` : ''; }); cartes.forEach(c => { if(!slots.includes(c)) bk.appendChild(c); }); bk.hidden = !bk.children.length; ok.disabled = slots.some(s => !s);
      if(amb){ const q = comprova(P, slots.map(c => c && c.v)); [...rg.children].forEach((d,k) => { const v = k === 0 ? (q.g[0] ? (q.pl ? 'ok' : '') : 'ko') : k === 1 ? '' : q.g[k] ? 'ok' : ''; d.className = v; }); } };
    const treu = c => { const k = slots.indexOf(c); if(k >= 0) slots[k] = null; return k; };
    function toca(c){ if(fet) return; z.innerHTML = ''; if(treu(c) < 0){ const k = slots.indexOf(null); if(k < 0) return; slots[k] = c; So.tic(So.out, So.now+.01); } pinta(); }
    function posa(c, k){ z.innerHTML = ''; const de = treu(c), hi = slots[k]; slots[k] = c; if(hi && de >= 0) slots[de] = hi; So.tic(So.out, So.now+.01); pinta(); }
    function agafa(c, e){ if(fet || e.button) return; e.preventDefault(); So.on(); c.focus({ preventScroll:true }); const x0 = e.clientX, y0 = e.clientY; let g = null, k = -1;
      const mou = v => { if(!g && Math.hypot(v.clientX-x0, v.clientY-y0) > 8){ g = c.cloneNode(true); g.classList.add('ghost2'); g.style.width = Math.min(460, c.offsetWidth)+'px'; document.body.appendChild(g); c.style.opacity = .3; } if(!g) return; g.style.left = v.clientX+'px'; g.style.top = v.clientY+'px'; k = lin.findIndex(d => { const q = d.getBoundingClientRect(); return v.clientX > q.left && v.clientX < q.right && v.clientY > q.top-4 && v.clientY < q.bottom+4; }); lin.forEach((d,j) => d.classList.toggle('hover', j === k));
        if(v.clientY < 70) scrollBy(0,-9); else if(v.clientY > innerHeight-70) scrollBy(0,9); };
      const fi = v => { removeEventListener('pointermove', mou); removeEventListener('pointerup', fi); removeEventListener('pointercancel', fi); lin.forEach(d => d.classList.remove('hover')); c.style.opacity = ''; if(!g){ if(v.type === 'pointerup') toca(c); return; } g.remove(); if(v.type !== 'pointerup') return; if(k >= 0) posa(c, k); else { treu(c); pinta(); } };
      addEventListener('pointermove', mou); addEventListener('pointerup', fi); addEventListener('pointercancel', fi); }
    pinta();
    if(Joc.prova) window.__rima = { bo(){ P.v.forEach(v => { const c = cartes.find(c => c.v === v); if(!slots.includes(c)) toca(c); }); }, dolent(){ cartes.forEach(c => slots.includes(null) && !slots.includes(c) && toca(c)); } };
    ok.onclick = () => {
      intents++; const q = comprova(P, slots.map(c => c.v)), be = amb ? q.g.every(Boolean) : q.g[1]; lin.forEach((d,k) => d.classList.add(q.rima[k] && !(amb && q.llarg[k]) ? 'ok' : 'ko'));
      if(amb) [...rg.children].forEach((d,k) => d.className = q.g[k] ? 'ok' : 'ko');
      const msg = amb ? q.g.map((x,k) => x ? '' : TIP[k]).filter(Boolean).join(' ') : `${q.rima.map((x,k) => x ? 0 : k+1).filter(Boolean).length} versos no rimen amb la seva parella. ${TIP[1]}`;
      if(!be && intents < 3){ z.innerHTML = ''; const f = el('div','fb ko', `<div><b>Encara no.</b> ${msg} Intents que queden: ${3-intents}.</div>`); f.setAttribute('role','status'); z.appendChild(f); f.scrollIntoView({ block:'nearest' }); return; }
      fet = true; z.innerHTML = ''; r.remove(); const p = be ? 1-(intents-1)*.25 : 0;
      if(amb) REGLES.forEach((_,k) => Joc.rec(['Versos curts','Rima AABB i ABAB','El nom del club','El Lo-lo-lo'][k], be ? p : q.g[k] ? .5 : 0, TIP[k])); else Joc.rec('Rima AABB i ABAB', p, TIP[1], 2);
      Joc.marca(i, be); if(!be){ P.v.forEach((v,k) => slots[k] = cartes.find(c => c.v === v)); pinta(); lin.forEach(d => d.classList.add('ok')); if(amb) [...rg.children].forEach(d => d.className = 'ok'); } cartes.forEach(c => c.disabled = true); bk.hidden = true; b.classList.add('mostra'); grada(lin);
      const f = slots.map(c => c.v[0].match(/([\p{L}'·]+)[^\p{L}]*$/u)[1]), pr = P.e === 'AABB' ? `<b>${f[0]} / ${f[1]}</b> i <b>${f[2]} / ${f[3]}</b>` : `<b>${f[0]} / ${f[2]}</b> i <b>${f[1]} / ${f[3]}</b>`;
      Joc.feedback(z, be, `${be ? '' : 'Aquesta és una solució. '}Rimen ${pr}. ${amb ? 'Curt, amb rima, amb el nom del club i un Lo-lo-lo: la grada se\'l sap a la segona volta.' : P.e === 'AABB' ? 'En l\'AABB la rima arriba de seguida: per això és fàcil de recordar.' : 'En l\'ABAB la rima triga més a arribar: crea espera.'}`, () => { So.para(bus); if(i === 0) munta(1, N2, false); else if(i === 1) falla(0); else if(i === 5) munta(6, C2, true); else fi(); }, i < 6 ? 'Següent' : 'Resultat');
    };
  }
  let bus = null; /* la grada pica el càntic: un vers per compàs */
  function grada(lin){ So.on(); So.para(bus); bus = So.bus(.7); const T = 60/112, t = So.now+.1; for(let c=0;c<4;c++){ [0,1].forEach(k => So.bombo(bus, t+(c*4+k)*T, .8)); So.clap(bus, t+(c*4+2)*T, .7); } let k = 0; const p = () => { if(!lin[0].isConnected) return; lin.forEach((d,j) => d.style.background = j === k ? 'rgba(238,192,74,.34)' : ''); if(k++ < 4) setTimeout(p, T*4000); }; p(); }

  /* nivell 3 · la regla que falla */
  function falla(j){
    const F = FALLA[j], i = 2+j, b = Joc.play(F.club, 'El càntic que falla', i, TOT); b.append(el('h2', null, 'Què li falla a aquest càntic?')); const tf = el('div','tifo mostra', F.v.map((v,k) => `<div class="lin ple"><span class="let ${F.e[k]}">${F.e[k]}</span><div class="vers" style="cursor:default;touch-action:auto">${marca(v)}</div><span class="pc">${paraules(v)} paraules</span></div>`).join('')), z = el('div'); b.append(tf, z); let a;
    Joc.ask(z, null, { topic:'Trobar la regla que falla', fix:1, why:F.why, opts:['Un vers és massa llarg','La rima no segueix l\'esquema','El nom del club hi surt poc','No té cap Lo-lo-lo'].map((t,k) => ({ t, ok:k === F.r })), onPick:ok => { a = ok; tf.children[F.on].classList.add('ko'); }, cb:() => { z.innerHTML = '';
      Joc.ask(z, `Quin vers arregla el número ${F.on+1}?`, { topic:'Trobar la regla que falla', why:F.w, opts:F.o.map((t,k) => ({ t, ok:k === 0 })), onPick:ok => { Joc.marca(i, a && ok); const l = tf.children[F.on]; l.className = 'lin ple ok'; l.children[1].innerHTML = marca(F.o[0]); l.children[2].textContent = `${paraules(F.o[0])} paraules`; }, cb:() => j < 2 ? falla(j+1) : munta(5, C1, true), next:'Següent' }); }, next:'Arregla\'l' });
  }
  function fi(){ Joc.end({ title:p => p >= 75 ? 'La grada ja se\'l sap' : p >= 50 ? 'Bon assaig de lletra' : 'La pancarta encara és buida', msg:() => 'Fes servir aquestes quatre regles quan escriguis el càntic del teu club.' }); }
})();
