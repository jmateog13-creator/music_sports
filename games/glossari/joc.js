'use strict';
(function(){
  const { el, shuffle } = Joc;
  /* un sol glossari per a tota la SA: 3 blocs, un per sessió. [terme, definició amb _, paraula] */
  const B = [
    { n:'Sessió 1 · El batec de la grada', d:[
      ['BPM','Batecs per minut: mesuren la _ de la música. El tempo de grada va de 100 a 130.','velocitat'],
      ['Pols','Els cops _ que segueixes amb el peu. En repòs, el del cor en fa uns 60-100 per minut.','regulars'],
      ['Mesurar el pols','Comptes els cops durant 15 segons i els multipliques per _.','quatre'],
      ['Ostinato','Patró curt que es _ sense parar, com el PUM-PUM-CLAP.','repeteix'],
      ['Sincronització','Passa quan molta gent segueix el mateix pols i pica o canta _.','alhora'] ] },
    { n:'Sessió 2 · Un himne i un escut', d:[
      ['«Zadok the Priest»','Peça de Händel de 1727, de l\'època del _. Tony Britten s\'hi va inspirar per a l\'himne de la Champions (1992).','Barroc'],
      ['Cadència V-I','Dos acords seguits: el primer crea tensió i el segon la _.','resol'],
      ['Contrast dinàmic','Canvi de piano a forte de cop. És el que fa tan potent l\'_.','esclat'],
      ['Leitmotiv','Motiu musical curt que s\'associa a un _, un lloc o una idea.','personatge'],
      ['Lema','Frase del club que es pot cridar. Té com a màxim _ paraules.','sis'],
      ['Relat del club','Explica qui som, per què existim i contra _ lluitem.','què'] ] },
    { n:'Sessió 3 · La veu de l\'estadi', d:[
      ['Contrafactum','Posar una lletra nova a una _ que ja existia.','melodia'],
      ['Rima AABB','El primer vers rima amb el _, i el tercer amb el quart.','segon'],
      ['Regles del càntic','Com a màxim _ paraules per vers, rima, el nom del club dues vegades o més i un Lo-lo-lo.','vuit'],
      ['Hertz (Hz)','Vibracions per segon. Com més n\'hi ha, més _ és el so.','agut'],
      ['Emmascarament','Un so en _ un altre quan tots dos són a la mateixa zona de freqüències.','tapa'],
      ['Capes','Pistes que se sumen a la mescla: ritme, veu i _.','cor'] ] }
  ], N = B.reduce((a,b) => a+b.d.length, 0);
  let nom = '', nets;
  Joc.app({
    id:'sports-glossari', tema:'final', sessio:'Repàs de la SA · Glossari', title:'Glossari: Música i Esport',
    hook:'Els <b>17 conceptes</b> de les tres sessions, amb una paraula que falta a cada definició. Aquest és l\'examen de la SA: completa\'ls i puja la captura al Moodle.',
    steps:['Escriu el teu <b>nom</b>: sortirà al resultat.','Toca una <b>paraula</b> i anirà al forat marcat. Si vols un altre forat, toca\'l primer.','Per treure una paraula, toca\'n el forat. Tens <b>dos intents</b> per sessió.'],
    learn:['Pols, BPM i ostinato','Barroc, cadència, leitmotiv i identitat','Contrafactum, rima, emmascarament i capes'],
    img:'dib_llibreta.webp', alt:'Una llibreta en blanc, una bufanda i uns auriculars en un banc de vestidor', credit:'Il·lustració feta amb IA', pos:'50% 60%', durada:8, unitat:['Conceptes', String(N)], start:'Comença',
    onStart(){ const i = document.getElementById('nom'); if(i) nom = i.value.trim(); nets = 0; bloc(0); }
  });
  const go = [...document.querySelectorAll('.btn')].find(b => /Comença/.test(b.textContent)); if(go){ const l = el('label','camp','El teu nom<input id="nom" type="text" maxlength="40" autocomplete="off" placeholder="Nom i cognom">'); go.before(l); l.querySelector('input').onkeydown = e => { if(e.key === 'Enter') go.click(); }; }
  function bloc(i){
    const D = B[i], b = Joc.play(`Bloc ${i+1} de 3`, 'Glossari', i, 3); b.append(el('h2', null, D.n), el('p','p','Quina paraula falta a cada definició?'));
    const L = el('div','defs'), bk = el('div','banc'), z = el('div'), r = el('div','row'), ok = el('button','btn','Comprova'); r.style.marginTop = '14px'; r.appendChild(ok); let intents = 0, act = 0;
    const F = D.d.map(([t,d,p],k) => { const [x,y] = d.split('_'), c = el('div','def', `<b>${t}.</b> ${x}`), f = el('button','forat'); c.append(f, el('span', null, y)); f.p = p; f.t = t; f.v = null; f.onclick = () => { if(f.v){ bk.appendChild(f.v); f.v = null; } act = k; pinta(); }; L.appendChild(c); return f; });
    const pinta = () => { F.forEach((f,k) => { f.textContent = f.v ? f.v.textContent : '…'; f.classList.toggle('ple', !!f.v); f.classList.toggle('on', k === act && !f.v && !f.disabled); if(f.v) f.classList.remove('ko'); f.setAttribute('aria-label', f.v ? `${f.t}: ${f.v.textContent}. Toca per treure-la` : `${f.t}: forat buit`); }); ok.disabled = F.some(f => !f.v); bk.hidden = !bk.children.length; };
    shuffle(D.d.map(x => x[2])).forEach(p => { const w = el('button','par', p); w.onclick = () => { let f = F[act]; if(!f || f.v || f.disabled){ act = F.findIndex(f => !f.v); f = F[act]; } if(!f) return; f.v = w; w.remove(); const s = F.findIndex((f,k) => k > act && !f.v); act = s >= 0 ? s : F.findIndex(f => !f.v); z.innerHTML = ''; pinta(); }; bk.appendChild(w); });
    b.append(L, bk, r, z); pinta(); if(Joc.prova) window.__glo = { F, bk };
    ok.onclick = () => { intents++; let mal = 0; F.forEach(f => { if(f.disabled) return; const be = f.v.textContent === f.p; if(be){ f.disabled = true; f.classList.add('ok'); Joc.rec(f.t, intents > 1 ? .5 : 1, defi(f)); if(intents === 1) nets++; } else { mal++; f.classList.add('ko'); } });
      if(mal && intents < 2){ F.forEach(f => { if(!f.disabled){ bk.appendChild(f.v); f.v = null; } }); act = F.findIndex(f => !f.v); pinta(); F.forEach(f => { if(!f.disabled) f.classList.add('ko'); }); z.innerHTML = ''; const m = el('div','fb ko', `<div><b>${mal} per corregir.</b> Les encertades queden fixades. Torna a col·locar les altres.</div>`); m.setAttribute('role','status'); z.appendChild(m); return; }
      F.forEach(f => { if(!f.disabled){ Joc.rec(f.t, 0, defi(f)); f.textContent = f.p; f.disabled = true; } f.classList.remove('on'); }); r.remove(); bk.hidden = true; Joc.marca(i, !mal);
      Joc.feedback(z, !mal, mal ? 'Els forats vermells ja mostren la paraula correcta. Llegeix-los sencers abans de seguir.' : intents > 1 ? 'Tot corregit al segon intent.' : 'Tot el bloc a la primera.', () => i < 2 ? bloc(i+1) : Joc.end({ title:p => p >= 75 ? 'Glossari superat' : p >= 50 ? 'Falta una mica' : 'Cal tornar a la teoria', msg:p => `${nom ? `<b>${nom.replace(/[<>&"]/g, '')}</b> · ` : ''}Nota: <b>${(p/10).toFixed(1).replace('.', ',')}</b> · <b>${nets} de ${N}</b> a la primera.` }), i < 2 ? 'Bloc següent' : 'Resultat'); };
  }
  const defi = f => { for(const b of B) for(const d of b.d) if(d[0] === f.t) return d[1].replace('_', `<b>${d[2]}</b>`); };
})();
