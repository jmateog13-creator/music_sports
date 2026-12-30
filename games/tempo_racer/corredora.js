'use strict';
/* Pista d'atletisme vora el port amb una corredora articulada: cada passa cau en un cop del pols. */
(function(w){
  const W = 1200, TAU = Math.PI*2, L = (a,b,t) => a+(b-a)*t;
  /* angles (cuixa, genoll) al llarg del cicle; 0 = peu davant tocant terra */
  const CUIXA = [.62,.38,-.05,-.48,-.62,-.2,.55,.92,.62], GENOLL = [.18,.42,.3,.22,.62,1.75,1.85,.95,.18], BRAC = [-.85,-.5,.05,.55,.8,.55,.05,-.5,-.85];
  const mostra = (T, f) => { f = ((f%1)+1)%1*8; const i = f|0, t = f-i, s = t*t*(3-2*t); return L(T[i], T[i+1], s); };
  w.Corredora = function(){
    const H = innerWidth < 760 ? 520 : 300, c = Joc.canvas(W, H); c.setAttribute('role','img'); c.setAttribute('aria-label','Una corredora fa una passa a cada cop del pols');
    let fons = null;
    function pinta(){
      fons = document.createElement('canvas'); fons.width = W*2; fons.height = H*2; const g = fons.getContext('2d'); g.scale(2,2); const h = H*.5;
      let q = g.createLinearGradient(0,0,0,h); q.addColorStop(0,'#9fcbe0'); q.addColorStop(1,'#f5ecd6'); g.fillStyle = q; g.fillRect(0,0,W,h);
      // turons, casetes del port i arbres
      g.fillStyle = '#a9c7bd'; g.beginPath(); g.moveTo(0,h); for(let x=0;x<=W;x+=40) g.lineTo(x, h-44-Math.sin(x/170)*20-Math.sin(x/61)*7); g.lineTo(W,h); g.fill();
      g.fillStyle = '#7fae9d'; g.beginPath(); g.moveTo(0,h); for(let x=0;x<=W;x+=30) g.lineTo(x, h-24-Math.sin(x/110+2)*12); g.lineTo(W,h); g.fill();
      const col = ['#e9d7b8','#d99b78','#f2efe4','#c9d9d2','#e3b45f']; for(let i=0;i<17;i++){ const x = 20+i*70, ww = 44+(i*37%22), hh = 26+(i*53%24); g.fillStyle = col[i%5]; g.fillRect(x,h-hh-8,ww,hh+8); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(x+ww*.72,h-hh-8,ww*.28,hh+8); g.fillStyle = '#a5543a'; g.beginPath(); g.moveTo(x-4,h-hh-8); g.lineTo(x+ww/2,h-hh-22); g.lineTo(x+ww+4,h-hh-8); g.fill(); g.fillStyle = '#46616b'; for(let k=0;k<3;k++) g.fillRect(x+7+k*13,h-hh+2,6,9); }
      for(let i=0;i<13;i++){ const x = 55+i*97; g.fillStyle = '#6b4a30'; g.fillRect(x-2,h-18,4,18); [[0,-30,15,'#3d8a52'],[-8,-22,11,'#347a47'],[8,-21,11,'#2c6b3e'],[-3,-35,8,'#59a66b']].forEach(([a,b,r,cc]) => { g.fillStyle = cc; g.beginPath(); g.arc(x+a,h+b,r,0,TAU); g.fill(); }); }
      g.fillStyle = '#f4f8f4'; g.fillRect(0,h-5,W,5); g.fillStyle = '#3aa35a'; g.fillRect(0,h,W,H*.07);
      // pista
      const y0 = h+H*.07; q = g.createLinearGradient(0,y0,0,H); q.addColorStop(0,'#c05a3c'); q.addColorStop(1,'#a5452b'); g.fillStyle = q; g.fillRect(0,y0,W,H-y0);
      let s = 9; for(let i=0;i<5200;i++){ s = (s*16807)%2147483647; const x = s%W; s = (s*16807)%2147483647; const y = y0+s%Math.max(1,H-y0|0); g.fillStyle = i%2 ? 'rgba(255,220,200,.10)' : 'rgba(60,10,0,.10)'; g.fillRect(x,y,1.6,1.2); }
      for(let k=0;k<=4;k++){ const y = L(y0,H,[0,.17,.38,.64,.97][k]); g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(0,y,W,1.6+k*.8); }
    }
    /* e: { f cicle (2 passes = 1) · x 0..1 · trav desplaçament del terra } */
    function draw(e){
      if(!fons) pinta(); const g = c.fit(); g.drawImage(fons,0,0,W,H);
      const yT = H*.86, y0 = H*.57;
      // marques de metres que passen (sensació de moviment)
      for(let i=0;i<9;i++){ const x = ((i*170-e.trav*70)%1530+1530)%1530-160; g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.moveTo(x+30,y0); g.lineTo(x+36,y0); g.lineTo(x-2,H); g.lineTo(x-14,H); g.fill(); }
      // meta
      const mx = W-88; for(let r=0;r<8;r++) for(let k=0;k<3;k++){ g.fillStyle = (r+k)%2 ? '#14181f' : '#fff'; const u = r/8, yy = L(y0,H,u); g.fillRect(mx+k*13-u*26, yy, 13, (H-y0)/8+1); }
      g.fillStyle = '#14181f'; g.fillRect(mx+30,y0-H*.36,5,H*.4); g.fillStyle = '#0f7a37'; g.fillRect(mx-62,y0-H*.36,94,28); g.fillStyle = '#fff'; g.font = '800 17px Inter,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('META', mx-15, y0-H*.36+15);
      cos(g, L(120, W-190, e.x), yT, (H < 400 ? 1.02 : 1.5), e.f);
    }
    function cos(g, x, y, k, f){
      const C1 = 46*k, C2 = 46*k, bot = Math.abs(Math.sin(f*TAU))*9*k, hip = [x, y-88*k-bot+5*k], esq = [x+13*k, hip[1]-50*k];
      const seg = (p, a, l) => [p[0]+Math.sin(a)*l, p[1]+Math.cos(a)*l];
      g.lineCap = g.lineJoin = 'round'; const linia = (pts, wd, col) => { g.strokeStyle = col; g.lineWidth = wd*k; g.beginPath(); g.moveTo(...pts[0]); pts.slice(1).forEach(p => g.lineTo(...p)); g.stroke(); };
      g.fillStyle = 'rgba(40,8,0,.28)'; g.beginPath(); g.ellipse(x+6*k, y+4*k, (46-bot*.9)*k, 7*k, 0, 0, TAU); g.fill();
      const cama = (ff, osc) => { const a = mostra(CUIXA, ff), b = a-mostra(GENOLL, ff), gen = seg(hip, a, C1), tur = seg(gen, b, C2), P = osc ? '#8a5638' : '#b1744a', M = osc ? '#0d1116' : '#1b212a';
        linia([gen, tur], 11, P); linia([hip, gen], 17, P); linia([hip, seg(hip, a, C1*.66)], 20, M);
        linia([seg(gen, b, C2*.72), tur], 11, '#f7f5ee'); const d = b+1.35, pt = seg(tur, d, 17*k); linia([[tur[0]-3*k,tur[1]+4*k],[pt[0],pt[1]+3*k]], 11, osc ? '#a87c10' : '#d9a520'); linia([[tur[0]-5*k,tur[1]+9*k],[pt[0]+1*k,pt[1]+8*k]], 4, '#fff'); };
      const brac = (ff, osc) => { const a = mostra(BRAC, ff), col = seg(esq, a, 30*k), ma = seg(col, a+1.55, 28*k), P = osc ? '#8a5638' : '#b1744a'; linia([esq, col], 11, P); linia([col, ma], 9, P); g.fillStyle = P; g.beginPath(); g.arc(...ma, 6*k, 0, TAU); g.fill(); };
      brac(f+.5, true); cama(f+.5, true);
      // tors: samarreta negra amb franja blanca
      const q = g.createLinearGradient(hip[0]-16*k,0,esq[0]+16*k,0); q.addColorStop(0,'#0c0f14'); q.addColorStop(.6,'#232b36'); q.addColorStop(1,'#39434f'); g.fillStyle = q;
      g.beginPath(); g.moveTo(hip[0]-11*k,hip[1]+3*k); g.quadraticCurveTo(hip[0]-13*k,hip[1]-28*k,esq[0]-15*k,esq[1]-4*k); g.quadraticCurveTo(esq[0],esq[1]-11*k,esq[0]+12*k,esq[1]); g.quadraticCurveTo(esq[0]+11*k,hip[1]-20*k,hip[0]+11*k,hip[1]+3*k); g.closePath(); g.fill();
      g.save(); g.clip(); linia([[hip[0]-22*k,hip[1]-16*k],[hip[0]+30*k,hip[1]-30*k]], 8, '#f7f5ee'); g.restore();
      cama(f, false);
      // cap
      const cp = [esq[0]+9*k, esq[1]-25*k]; linia([[esq[0]+1*k,esq[1]-3*k],[cp[0]-1*k,cp[1]+8*k]], 10, '#99623e');
      const vol = Math.sin(f*TAU*2)*5*k; g.fillStyle = '#2a1b14'; g.beginPath(); g.moveTo(cp[0]-10*k,cp[1]-8*k); g.quadraticCurveTo(cp[0]-32*k,cp[1]-8*k+vol,cp[0]-38*k,cp[1]+12*k+vol); g.quadraticCurveTo(cp[0]-22*k,cp[1]+8*k+vol*.4,cp[0]-10*k,cp[1]+4*k); g.fill();
      const cg = g.createRadialGradient(cp[0]+4*k,cp[1]-3*k,2,cp[0],cp[1],17*k); cg.addColorStop(0,'#cb8c5e'); cg.addColorStop(1,'#a2683f'); g.fillStyle = cg; g.beginPath(); g.ellipse(cp[0],cp[1],13*k,14.5*k,.12,0,TAU); g.fill(); g.beginPath(); g.moveTo(cp[0]+12*k,cp[1]-3*k); g.lineTo(cp[0]+17*k,cp[1]+3*k); g.lineTo(cp[0]+11*k,cp[1]+5*k); g.fill();
      g.fillStyle = '#2a1b14'; g.beginPath(); g.moveTo(cp[0]+10*k,cp[1]-9*k); g.quadraticCurveTo(cp[0]+2*k,cp[1]-19*k,cp[0]-9*k,cp[1]-13*k); g.quadraticCurveTo(cp[0]-17*k,cp[1]-4*k,cp[0]-9*k,cp[1]+8*k); g.quadraticCurveTo(cp[0]-7*k,cp[1]-5*k,cp[0]+10*k,cp[1]-9*k); g.fill();
      linia([[cp[0]-12*k,cp[1]-8*k],[cp[0]+11*k,cp[1]-9*k]], 4.5, '#d9a520'); g.fillStyle = '#17110d'; g.beginPath(); g.ellipse(cp[0]+7.5*k,cp[1]-1.5*k,1.4*k,2*k,0,0,TAU); g.fill(); g.fillStyle = '#8f5532'; g.beginPath(); g.ellipse(cp[0]-3*k,cp[1]+1*k,2.6*k,3.6*k,0,0,TAU); g.fill(); linia([[cp[0]+6*k,cp[1]+7.5*k],[cp[0]+11*k,cp[1]+6.8*k]], 1.7, '#6d2f22');
      brac(f, false); linia([[esq[0]-3*k,esq[1]-3*k],[esq[0]+3*k,esq[1]+2*k]], 14, '#1b212a');
    }
    return { canvas:c, draw };
  };
})(window);
