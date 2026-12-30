'use strict';
/* La grada d'Els Far: tribuna a la vora del port, dibuixada per capes (cel, far, coberta, grades corbes, públic, gespa).
   const g = Grada({ H }); g.canvas; g.draw({ frac, bombo, clap, canta, t }) */
(function(w){
  const W = 1200, TAU = Math.PI*2;
  const rnd = s => () => (s = Math.imul(s ^ s>>>15, 1|s), s ^= s + Math.imul(s ^ s>>>7, 61|s), ((s ^ s>>>14)>>>0)/4294967296);
  const PELL = ['#f3cfae','#e8b48c','#d59a6c','#b97a4e','#8f5a38','#6b4029'], CABELL = ['#2a1b14','#4a2e1d','#7a4a26','#b98a4a','#1b1b22','#8d3b22','#5b5b63'];
  const ROBA = [['#14181f','#f7f5ee'],['#f7f5ee','#14181f'],['#14181f','#d4a017'],['#23303c','#f7f5ee'],['#f7f5ee','#16a34a'],['#1d6b3c','#f7f5ee'],['#3a4450','#d4a017']];
  const fosc = (hex, k) => { const n = parseInt(hex.slice(1),16), f = v => Math.max(0,Math.min(255,Math.round(v*k))); return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`; };

  /* una persona de 60×84 (cos fins a la cintura). pose: 0 quieta · 1 cantant, braços amunt · 2 picant de mans */
  function persona(r, pose){
    const S = 2, c = document.createElement('canvas'); c.width = 60*S; c.height = 84*S; const g = c.getContext('2d'); g.scale(S,S);
    const pell = PELL[r()*6|0], cab = CABELL[r()*7|0], [a,b] = ROBA[r()*7|0], tall = r()*4|0, buf = r() < .5, cua = r() < .35;
    g.lineCap = g.lineJoin = 'round';
    const brac = pts => { for(const [col,wd,n] of [[fosc(a,.72),11.5,pts.length-1],[a,9.5,pts.length-1]]){ g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); g.moveTo(...pts[0]); for(let i=1;i<=n;i++) g.lineTo(...pts[i]); g.stroke(); }
      const m = pts[pts.length-1]; g.fillStyle = fosc(pell,.86); g.beginPath(); g.arc(m[0]+.6,m[1]+.6,5.2,0,TAU); g.fill(); g.fillStyle = pell; g.beginPath(); g.arc(m[0],m[1],4.8,0,TAU); g.fill(); };
    if(cua && tall < 3){ g.fillStyle = cab; g.beginPath(); g.ellipse(30,40,14,17,0,0,TAU); g.fill(); }
    // tors
    const gr = g.createLinearGradient(14,0,48,0); gr.addColorStop(0, fosc(a,1.12)); gr.addColorStop(.55, a); gr.addColorStop(1, fosc(a,.7));
    g.fillStyle = gr; g.beginPath(); g.moveTo(15,86); g.bezierCurveTo(13,66,12,54,22,51); g.lineTo(38,51); g.bezierCurveTo(48,54,47,66,45,86); g.closePath(); g.fill();
    g.save(); g.clip(); g.fillStyle = b; if(tall%2){ g.fillRect(12,63,40,6); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(38,63,10,6); } else { g.fillRect(27,50,6,40); } g.restore();
    // coll i cap
    g.fillStyle = fosc(pell,.78); g.fillRect(25.5,42,9,11);
    const cg = g.createRadialGradient(26,28,3,30,32,16); cg.addColorStop(0, fosc(pell,1.08)); cg.addColorStop(.7, pell); cg.addColorStop(1, fosc(pell,.8));
    g.fillStyle = cg; g.beginPath(); g.ellipse(30,32,11.5,13.5,0,0,TAU); g.fill();
    g.beginPath(); g.fillStyle = fosc(pell,.88); g.ellipse(18.6,33,2.2,3.2,0,0,TAU); g.ellipse(41.4,33,2.2,3.2,0,0,TAU); g.fill();
    // cabell
    g.fillStyle = cab; g.beginPath();
    if(tall === 3){ g.ellipse(30,24,13,10,0,Math.PI,TAU); g.fill(); g.fillStyle = b; g.fillRect(17,23,26,5); g.beginPath(); g.arc(30,13.5,3,0,TAU); g.fill(); }
    else { g.moveTo(18,32); g.bezierCurveTo(15,14,45,12,42,32); g.bezierCurveTo(41,25,38,22,tall === 1 ? 24 : 34,22.5); g.bezierCurveTo(22,23,19.5,27,18,32); g.fill(); g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 1.6; g.beginPath(); g.arc(28,28,9.5,-2.5,-1.4); g.stroke(); }
    // cara
    g.fillStyle = '#1b1512'; g.beginPath(); g.arc(25.6,32,1.35,0,TAU); g.arc(34.4,32,1.35,0,TAU); g.fill();
    g.strokeStyle = fosc(cab,.9); g.lineWidth = 1.3; g.beginPath(); g.moveTo(23.4,pose?27.6:28.8); g.lineTo(27.6,pose?27.4:28.4); g.moveTo(32.4,pose?27.4:28.4); g.lineTo(36.6,pose?27.6:28.8); g.stroke();
    g.strokeStyle = fosc(pell,.72); g.lineWidth = 1.1; g.beginPath(); g.moveTo(30,33); g.lineTo(29.2,36.4); g.lineTo(30.8,36.6); g.stroke();
    if(pose){ g.fillStyle = '#5b1a1a'; g.beginPath(); g.ellipse(30,40.2,3.4,pose === 1 ? 3.3 : 2.3,0,0,TAU); g.fill(); g.fillStyle = '#c95a5a'; g.beginPath(); g.ellipse(30,42,2,1.1,0,0,TAU); g.fill(); }
    else { g.strokeStyle = '#7a3a30'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(27.6,40.4); g.lineTo(32.4,40.4); g.stroke(); }
    // bufanda
    if(buf){ g.strokeStyle = b; g.lineWidth = 6; g.beginPath(); g.arc(30,44,9.5,.25,Math.PI-.25); g.stroke(); g.strokeStyle = a === b ? '#d4a017' : fosc(a,1.25); g.lineWidth = 6; g.setLineDash([3.2,5]); g.beginPath(); g.arc(30,44,9.5,.25,Math.PI-.25); g.stroke(); g.setLineDash([]); }
    // braços
    if(pose === 1){ brac([[17,57],[8,42],[7,20]]); brac([[43,57],[52,42],[53,20]]); }
    else if(pose === 2){ brac([[17,58],[14,71],[27,60]]); brac([[43,58],[46,71],[33,60]]); }
    else { brac([[17,57],[13,72],[17,84]]); brac([[43,57],[47,72],[43,84]]); }
    return c;
  }
  function apagada(src){ const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const g = c.getContext('2d'); g.drawImage(src,0,0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(96,122,112,.5)'; g.fillRect(0,0,c.width,c.height); return c; }

  let gent = null;
  function fesGent(){ if(gent) return gent; gent = []; for(let i=0;i<22;i++){ const p = [0,1,2].map(k => persona(rnd(i*7919+13), k)); gent.push({ p, off:apagada(p[0]) }); } return gent; }

  function fons(H, lema){
    const S = 2, c = document.createElement('canvas'); c.width = W*S; c.height = H*S; const g = c.getContext('2d'), r = rnd(77); g.scale(S,S);
    let gr = g.createLinearGradient(0,0,0,H*.5); gr.addColorStop(0,'#8fc3dc'); gr.addColorStop(.6,'#cfe6e4'); gr.addColorStop(1,'#f6ead0'); g.fillStyle = gr; g.fillRect(0,0,W,H);
    // núvols
    for(let i=0;i<7;i++){ const x = r()*W, y = 14+r()*H*.16, s = 26+r()*34; for(let k=0;k<6;k++){ g.fillStyle = `rgba(255,255,255,${.16+r()*.16})`; g.beginPath(); g.ellipse(x+(k-2.5)*s*.55, y+Math.sin(k*1.7)*5, s*.62, s*.24, 0, 0, TAU); g.fill(); } }
    // mar i far
    const mar = H*.36; gr = g.createLinearGradient(0,mar-30,0,mar+20); gr.addColorStop(0,'#6fa9b6'); gr.addColorStop(1,'#3f7f8d'); g.fillStyle = gr; g.fillRect(0,mar-34,W,60);
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; for(let i=0;i<70;i++){ const x = r()*W, y = mar-31+r()*24; g.beginPath(); g.moveTo(x,y); g.lineTo(x+8+r()*22,y); g.stroke(); }
    const fx = W*.915, fb = mar-22, fh = H*.205; g.fillStyle = '#6d7a72'; g.beginPath(); g.ellipse(fx,fb+6,64,13,0,0,TAU); g.fill(); g.fillStyle = '#87948b'; g.beginPath(); g.ellipse(fx-8,fb+2,48,8,0,0,TAU); g.fill();
    const torre = () => { g.beginPath(); g.moveTo(fx-15,fb+2); g.lineTo(fx-9,fb-fh); g.lineTo(fx+9,fb-fh); g.lineTo(fx+15,fb+2); g.closePath(); };
    gr = g.createLinearGradient(fx-15,0,fx+15,0); gr.addColorStop(0,'#fffdf6'); gr.addColorStop(.5,'#efe9da'); gr.addColorStop(1,'#b9b5a8'); g.fillStyle = gr; torre(); g.fill();
    g.save(); torre(); g.clip(); g.fillStyle = 'rgba(20,24,31,.9)'; for(let k=0;k<3;k++) g.fillRect(fx-20, fb-fh+fh*(.12+k*.33), 40, fh*.15); g.fillStyle = 'rgba(0,0,0,.13)'; g.fillRect(fx+5,fb-fh,14,fh+4); g.restore();
    g.fillStyle = '#14181f'; g.fillRect(fx-14,fb-fh-3,28,4); gr = g.createLinearGradient(fx-7,0,fx+7,0); gr.addColorStop(0,'#fff3bf'); gr.addColorStop(1,'#eec04a'); g.fillStyle = gr; g.fillRect(fx-7,fb-fh-15,14,12); g.strokeStyle = '#14181f'; g.lineWidth = 1.4; for(let k=-7;k<=7;k+=4.6){ g.beginPath(); g.moveTo(fx+k,fb-fh-15); g.lineTo(fx+k,fb-fh-3); g.stroke(); } g.fillStyle = '#14181f'; g.beginPath(); g.moveTo(fx-10,fb-fh-15); g.quadraticCurveTo(fx,fb-fh-29,fx+10,fb-fh-15); g.fill();
    // grades de formigó
    for(let i=0;i<g0.F;i++){ const f = fila(i, H); g.beginPath(); for(let x=-20;x<=W+20;x+=20) g.lineTo(x, corba(f.y,x,f.k)+f.s*30); g.lineTo(W+20,H); g.lineTo(-20,H); g.closePath(); const v = 206-i*9; gr = g.createLinearGradient(0,f.y,0,f.y+f.s*60); gr.addColorStop(0,`rgb(${v},${v+4},${v-6})`); gr.addColorStop(1,`rgb(${v-46},${v-38},${v-46})`); g.fillStyle = gr; g.fill(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.6; g.beginPath(); for(let x=-20;x<=W+20;x+=20) g.lineTo(x, corba(f.y,x,f.k)+f.s*30); g.stroke();
      // graons dels passadissos
      if(i < g0.F-1){ const f2 = fila(i+1, H); for(let cx=150;cx<W;cx+=300) for(let k=0;k<3;k++){ const y0 = corba(f.y,cx,f.k)+f.s*30+(f2.y-f.y)*k/3; g.fillStyle = k%2 ? '#c9cfc6' : '#dfe4dc'; g.fillRect(cx-14*f.s,y0,28*f.s,(f2.y-f.y)/3-1); g.fillStyle = '#e0a92a'; g.fillRect(cx-14*f.s,y0,28*f.s,1.6); } }
      // seients
      f.xs.forEach(x => { const y = corba(f.y,x,f.k)+f.s*34, s = f.s; g.fillStyle = (Math.floor(x/170)%2) ? '#1c7a42' : '#22904f'; g.beginPath(); g.roundRect(x-15*s,y,30*s,26*s,5*s); g.fill(); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x+6*s,y+3*s,8*s,22*s); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(x-12*s,y+2*s,20*s,2.4*s); }); }
    // coberta amb encavallades
    g.fillStyle = 'rgba(22,48,31,.16)'; g.beginPath(); g.moveTo(0,H*.15); g.quadraticCurveTo(W*.42,H*.19,W*.8,H*.16); g.lineTo(W*.8,H*.2); g.quadraticCurveTo(W*.4,H*.24,0,H*.2); g.fill();
    gr = g.createLinearGradient(0,0,0,H*.16); gr.addColorStop(0,'#f9fbf8'); gr.addColorStop(.7,'#d3ddd5'); gr.addColorStop(1,'#93a79a'); g.fillStyle = gr; g.beginPath(); g.moveTo(-5,-5); g.lineTo(W*.79,-5); g.lineTo(W*.82,H*.125); g.quadraticCurveTo(W*.42,H*.165,-5,H*.13); g.fill();
    g.strokeStyle = 'rgba(40,66,50,.35)'; g.lineWidth = 1.5; for(let x=0;x<W*.8;x+=58){ g.beginPath(); g.moveTo(x,0); g.lineTo(x+16,H*.138); g.stroke(); }
    g.strokeStyle = '#4d6556'; g.lineWidth = 3; g.beginPath(); g.moveTo(-5,H*.13); g.quadraticCurveTo(W*.42,H*.165,W*.82,H*.125); g.stroke();
    for(let x=60;x<W*.78;x+=136){ g.fillStyle = '#2c3d33'; g.fillRect(x,H*.142,44,7); for(let k=0;k<4;k++){ g.fillStyle = '#fff6cf'; g.beginPath(); g.arc(x+6+k*11,H*.142+7,3.6,0,TAU); g.fill(); } }
    // davant: baranes, tanca publicitària i gespa
    const yv = H*.845; gr = g.createLinearGradient(0,yv,0,yv+34); gr.addColorStop(0,'#20262e'); gr.addColorStop(1,'#0e1217');
    const front = document.createElement('canvas'); front.width = W*S; front.height = H*S; const q = front.getContext('2d'); q.scale(S,S);
    q.strokeStyle = '#e8efe9'; q.lineWidth = 3; q.beginPath(); q.moveTo(0,yv-13); q.lineTo(W,yv-13); q.stroke(); q.strokeStyle = '#9fb3a5'; q.lineWidth = 2.4; for(let x=14;x<W;x+=62){ q.beginPath(); q.moveTo(x,yv-13); q.lineTo(x,yv+2); q.stroke(); }
    q.fillStyle = gr; q.fillRect(0,yv,W,H*.085); q.fillStyle = 'rgba(255,255,255,.14)'; q.fillRect(0,yv,W,2);
    q.font = `800 ${H*.05}px Inter,sans-serif`; q.textBaseline = 'middle'; q.fillStyle = '#f7f5ee'; const txt = (lema || 'ELS FAR NO S\'APAGUEN'), wt = q.measureText(txt).width+90; for(let x=30;x<W;x+=wt){ q.fillText(txt,x,yv+H*.045); q.fillStyle = '#eec04a'; q.beginPath(); q.arc(x+wt-46,yv+H*.043,5,0,TAU); q.fill(); q.fillStyle = '#f7f5ee'; }
    const yg = yv+H*.085; for(let i=0;i<14;i++){ const x0 = W/2+(i-7)*W*.093, x1 = W/2+(i-7)*W*.13; q.fillStyle = i%2 ? '#2f9a4e' : '#38a859'; q.beginPath(); q.moveTo(x0,yg); q.lineTo(x0+W*.094,yg); q.lineTo(x1+W*.131,H); q.lineTo(x1,H); q.fill(); }
    q.strokeStyle = 'rgba(255,255,255,.85)'; q.lineWidth = 3; q.beginPath(); q.moveTo(0,yg+H*.028); q.lineTo(W,yg+H*.028); q.stroke(); q.fillStyle = 'rgba(0,0,0,.2)'; q.fillRect(0,yg,W,4);
    return { c, front };
  }
  const g0 = { F:7 };
  const corba = (y, x, k) => y - Math.pow((x-W/2)/(W/2), 2)*k;                    // les files pugen cap als costats
  function fila(i, H){ const u = i/(g0.F-1), s = .62+u*.44, y = H*(.235+.45*Math.pow(u,1.06)), xs = [], pas = 40*s; let n = 0;
    for(let x=pas*(i%2 ? .5 : 1); x<W; x+=pas){ const px = W/2+(x-W/2); const esc = Math.abs(((px+ (px-W/2)*0) % 300) - 150) < 13; if(!esc) xs.push(px); n++; } return { y, s, xs, k:16+u*12 }; }

  w.Grada = function(o){
    o = o || {}; const H = o.H || 430, cv = Joc.canvas(W, H); cv.setAttribute('role','img'); cv.setAttribute('aria-label', o.alt || 'La grada d\'Els Far');
    let F = null, P = null; const r = rnd(4242);
    function munta(){ fesGent(); F = fons(H, o.lema); P = []; for(let i=0;i<g0.F;i++){ const f = fila(i, H); f.xs.forEach(x => { const d = Math.hypot((x-W/2)/W*1.5, (i-g0.F+1.5)/g0.F*.55); P.push({ x, y:corba(f.y,x,f.k), s:f.s, g:gent[r()*gent.length|0], n:Math.min(.995, d*.72+r()*.3), ph:r()*TAU, on:0, flip:r()<.5 }); }); } const ord = P.map(p => p.n).sort((a,b) => a-b); P.forEach(p => p.n = ord.indexOf(p.n)/P.length); }
    /* e: { frac 0..1 grada sumada · bombo 0..1 i clap 0..1 (1 = acaba de sonar) · canta bool · t segons } */
    function draw(e){
      if(!P){ munta(); if(document.fonts) document.fonts.load('800 20px Inter').then(() => { F = fons(H, o.lema); }).catch(() => {}); }
      const g = cv.fit(); g.drawImage(F.c,0,0,W,H);
      for(const p of P){
        p.on += ((p.n < e.frac ? 1 : 0)-p.on)*.12; const on = p.on > .5, s = p.s*1.02; let y = p.y, im;
        if(on){ const pose = e.clap > .35 ? 2 : (e.canta || e.bombo > .5) ? 1 : 0; im = p.g.p[pose]; if(!Joc.RM) y -= (Math.max(e.bombo, e.clap*.55))*9*s; }
        else { im = p.g.off; if(!Joc.RM) y += Math.sin(e.t*1.1+p.ph)*.8; }
        const ww = 60*s*.8, hh = 84*s*.8; g.drawImage(im, p.x-ww/2, y-26*s, ww, hh);
      }
      g.drawImage(F.front,0,0,W,H);
    }
    return { canvas:cv, draw, get sumats(){ return P ? P.filter(p => p.on > .5).length : 0; }, get total(){ return P ? P.length : 0; } };
  };
})(window);
