'use strict';
/* Base comuna dels jocs de Música i Esport: inici, marcador, retroacció, informe final, XP i so.
   Cada joc: Joc.app({...}) i, en acabar, Joc.end({...}). Una partida acabada = un enviament. */
(function(w){
  const BASE = new URL('../../', document.currentScript.src).href;           // 0.SAs/music_sports/
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, cls, html) => { const e = document.createElement(tag); if(cls) e.className = cls; if(html != null) e.innerHTML = html; return e; };
  const shuffle = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = Math.random()*(i+1)|0; [a[i],a[j]] = [a[j],a[i]]; } return a; };
  const ico = n => `${BASE}assets/icons/${n}.png`, spr = n => `${BASE}assets/sprites/icon_${n}.png`;
  let C, root, recs, sent, t0, run = 0, loops = [];

  /* ---------- so ---------- */
  const So = {
    ctx:null, out:null, mut:false,
    on(){
      if(!this.ctx){
        const c = this.ctx = new (w.AudioContext || w.webkitAudioContext)({ latencyHint:'interactive' });
        const lim = c.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 8; lim.attack.value = .003; lim.release.value = .16;
        this.out = c.createGain(); this.out.gain.value = this.mut ? 0 : .85; this.out.connect(lim); lim.connect(c.destination);
        const n = c.createBuffer(1, c.sampleRate*2, c.sampleRate), d = n.getChannelData(0); for(let i=0;i<d.length;i++) d[i] = Math.random()*2-1; this.soroll = n;
      }
      if(this.ctx.state !== 'running') this.ctx.resume();
      return this.ctx;
    },
    get now(){ return this.ctx ? this.ctx.currentTime : 0; },
    get lat(){ const c = this.ctx; return c ? (c.outputLatency || c.baseLatency || 0) : 0; },
    silencia(v){ this.mut = v; if(this.out) this.out.gain.setTargetAtTime(v ? 0 : .85, this.now, .02); },
    /* un "bus" per reproducció: parar = desconnectar-lo */
    bus(v){ const g = this.on().createGain(); g.gain.value = v == null ? 1 : v; g.connect(this.out); return g; },
    para(b){ if(!b) return; try { b.gain.cancelScheduledValues(this.now); b.gain.setTargetAtTime(0, this.now, .02); setTimeout(() => b.disconnect(), 150); } catch(e){} },
    env(b, t, v, a, d, r){ const g = this.ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t+a); g.gain.setValueAtTime(v, t+Math.max(a, d)); g.gain.exponentialRampToValueAtTime(.0008, t+Math.max(a, d)+r); g.connect(b); return g; },
    osc(type, f, t, end, to, det){ const o = this.ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if(det) o.detune.value = det; o.connect(to); o.start(t); o.stop(end); return o; },
    nois(t, dur, v, type, f, q, b){ const c = this.ctx, s = c.createBufferSource(); s.buffer = this.soroll; const bi = c.createBiquadFilter(); bi.type = type; bi.frequency.value = f; bi.Q.value = q; const g = c.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t+dur); s.connect(bi); bi.connect(g); g.connect(b); s.start(t, Math.random()); s.stop(t+dur+.02); },
    bombo(b, t, v=1){ const g = this.ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t+.38); g.connect(b); const o = this.osc('sine', 135, t, t+.4, g); o.frequency.exponentialRampToValueAtTime(48, t+.12); this.nois(t, .04, v*.35, 'lowpass', 900, .5, b); },
    clap(b, t, v=1){ [0,.011,.023].forEach(d => this.nois(t+d, .05, v*.7, 'bandpass', 1500, 1.1, b)); this.nois(t+.03, .16, v*.5, 'bandpass', 1900, .8, b); },
    tic(b, t, fort){ const g = this.env(b, t, fort ? .3 : .18, .002, .01, .06); this.osc('triangle', fort ? 1568 : 1046, t, t+.1, g); },
    timbal(b, t, f=73.4, v=.9, d=.9){ const g = this.ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t+d); g.connect(b); [[1,1],[1.5,.4],[1.98,.22]].forEach(([m,a]) => { const h = this.ctx.createGain(); h.gain.value = a; h.connect(g); const o = this.osc('sine', f*m*1.06, t, t+d, h); o.frequency.exponentialRampToValueAtTime(f*m, t+.05); }); this.nois(t, .05, v*.3, 'lowpass', 600, .5, b); },
    trompeta(b, t, f, d, v=.2){ const g = this.env(b, t, v, .025, d, .09), lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 1.2; lp.frequency.setValueAtTime(f*2, t); lp.frequency.linearRampToValueAtTime(Math.min(9000, f*9), t+.05); lp.frequency.linearRampToValueAtTime(f*6, t+d); lp.connect(g); this.osc('sawtooth', f, t, t+d+.12, lp); this.osc('square', f, t, t+d+.12, lp, 4); },
    corda(b, t, f, d, v=.11){ const g = this.env(b, t, v, .03, d*.8, .12), lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = Math.min(5200, f*7); lp.connect(g); [-7,0,8].forEach(x => this.osc('sawtooth', f, t, t+d+.16, lp, x)); },
    /* veu cantada: serra + formants de la vocal «o» (o «a») */
    veu(b, t, f, d, v=.3, n=1, a){
      const c = this.ctx, g = this.env(b, t, v/Math.sqrt(n), .035, Math.max(.06, d-.06), .07);
      const mix = c.createGain(); mix.gain.value = .5;
      (a ? [[720,5,1],[1150,7,.6],[2700,9,.35]] : [[430,5,1],[820,7,.6],[2600,9,.28]]).forEach(([ff,q,amp]) => { const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = ff; bp.Q.value = q; const h = c.createGain(); h.gain.value = amp*2.4; mix.connect(bp); bp.connect(h); h.connect(g); });
      const vib = c.createOscillator(), vg = c.createGain(); vib.frequency.value = 5.2; vg.gain.value = f*.007; vib.connect(vg); vib.start(t+.12); vib.stop(t+d+.1);
      for(let i=0;i<n;i++){ const o = this.osc('sawtooth', f, t+(n > 1 ? Math.random()*.02 : 0), t+d+.1, mix, n > 1 ? (i-(n-1)/2)*11+Math.random()*6 : 0); vg.connect(o.frequency); }
    },
    midi:m => 440*Math.pow(2, (m-69)/12)
  };

  /* ---------- pantalles ---------- */
  function app(cfg){
    C = cfg; document.title = `${C.title} · Música i Esport`;
    if(C.accent) document.documentElement.style.setProperty('--accent', C.accent);
    root = document.querySelector('main') || document.body.appendChild(el('main'));
    intro();
  }
  const torna = () => `${BASE}index.html#${C.tema}`;
  function stopLoops(){ loops.forEach(f => f()); loops = []; }
  function screen(node){ stopLoops(); root.innerHTML = ''; node.classList.add('scr'); root.appendChild(node); w.scrollTo(0,0); }
  function intro(){
    const s = el('section','card intro', `<div class="l"><span class="badge">${C.sessio}</span><h1>${C.title}</h1><p class="hook">${C.hook}</p>
      <ol class="steps">${C.steps.map(x => `<li><span>${x}</span></li>`).join('')}</ol></div>
      <div class="r"><figure><img src="${BASE}games/_comu/img/${C.img}" alt="${C.alt}" style="object-position:${C.pos || 'center'}"><figcaption>${C.credit}</figcaption></figure>
      <div class="in"><span class="k">Què hi practicaràs</span><ul class="learn">${C.learn.map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="meta"><div><div class="k">Durada</div><div class="v">≈ ${C.durada} min</div></div><div><div class="k">${C.unitat[0]}</div><div class="v">${C.unitat[1]}</div></div><div><div class="k">Objectiu</div><div class="v">≥ 75 %</div></div></div>
      <button class="btn" id="go">${C.start || 'Comença'} <span aria-hidden="true">→</span></button></div></div>`);
    screen(s); s.querySelector('#go').onclick = start;
  }
  function start(){ run++; recs = []; sent = false; t0 = Date.now(); So.on(); C.onStart(); }

  /* marcador: Joc.play('Nivell 1','Subtítol') -> contenidor buit */
  function play(title, sub, ara, total){
    const s = el('section','card play'), hud = el('div','hud');
    hud.innerHTML = `<div class="t"><b>${title}</b><span class="k">${sub || ''}</span></div><div class="dots" aria-hidden="true"></div>`;
    const d = hud.querySelector('.dots'); s._dots = d;
    for(let i=0;i<(total||0);i++) d.appendChild(el('i', i === ara ? 'now' : i < ara ? (marques[i] === false ? 'ko' : 'ok') : ''));
    const m = el('button','icb', `<img alt="" src="${ico(So.mut ? 'altaveu_mut' : 'altaveu')}">`); m.setAttribute('aria-label', So.mut ? 'Activa el so' : 'Treu el so'); m.title = 'So';
    m.onclick = () => { So.silencia(!So.mut); m.firstChild.src = ico(So.mut ? 'altaveu_mut' : 'altaveu'); m.setAttribute('aria-label', So.mut ? 'Activa el so' : 'Treu el so'); };
    hud.appendChild(m); const body = el('div'); s.append(hud, body); screen(s); return body;
  }
  let marques = [];
  const marca = (i, ok) => { if(i === 0) marques = []; marques[i] = ok; };

  /* anota una idea (surt a l'informe). pes: quant compta */
  function rec(topic, ok, txt, pes){ recs.push({ topic, v: ok === true ? 1 : ok === false ? 0 : ok, txt, pes: pes || 1 }); }

  /* pregunta amb retroacció; cb(ok) en prémer «Continua» */
  function ask(host, q, o){
    const box = el('div'); if(q) box.appendChild(el('h2', null, q)); if(o.p) box.appendChild(el('p','p', o.p));
    const g = el('div','opts'), list = o.fix ? o.opts : shuffle(o.opts); let done = false;
    const pick = (x, b) => {
      if(done) return; done = true; w.removeEventListener('keydown', key);
      b.classList.add(x.ok ? 'ok' : 'ko'); [...g.children].forEach((e,i) => { e.disabled = true; if(list[i].ok) e.classList.add('ok'); });
      if(o.topic) rec(o.topic, !!x.ok, o.why, o.pes);
      if(o.onPick) o.onPick(!!x.ok);
      feedback(box, !!x.ok, x.fb || (x.ok ? o.why : o.why), () => o.cb(!!x.ok), o.next);
    };
    list.forEach((x,i) => { const b = el('button','opt', `<kbd>${i+1}</kbd><span>${x.t}</span>`); b.onclick = () => pick(x, b); if(w.Joc.prova) b.__ok = !!x.ok; g.appendChild(b); });
    const key = e => { if(!g.isConnected) return w.removeEventListener('keydown', key); if(e.metaKey || e.ctrlKey || e.altKey) return; const b = g.children[+e.key-1]; if(b){ e.preventDefault(); b.click(); } };
    w.addEventListener('keydown', key);
    box.appendChild(g); host.appendChild(box); return box;
  }
  function feedback(host, ok, html, cb, next){
    const f = el('div','fb '+(ok ? 'ok' : 'ko'), `<div><b>${ok ? 'Correcte.' : 'Encara no.'}</b> ${html}</div>`); f.setAttribute('role','status');
    const b = el('button','btn small', `${next || 'Continua'} <span aria-hidden="true">→</span>`); b.onclick = () => { b.disabled = true; cb(); };
    f.appendChild(b); host.appendChild(f); setTimeout(() => { b.focus({ preventScroll:true }); f.scrollIntoView({ block:'nearest', behavior: RM ? 'auto' : 'smooth' }); }, 30); return f;
  }

  function end(o){
    const pes = recs.reduce((a,r) => a+r.pes, 0) || 1, p = Math.max(0, Math.min(1, recs.reduce((a,r) => a+r.v*r.pes, 0)/pes)), pc = Math.round(p*100);
    const g = {}; recs.forEach(r => { const x = g[r.topic] || (g[r.topic] = { n:0, v:0, txt:r.txt }); x.n += r.pes; x.v += r.v*r.pes; if(r.v < .75) x.txt = r.txt; });
    const items = Object.entries(g).map(([t,x]) => ({ t, ok:x.v/x.n >= .75, v:x.v/x.n, txt:x.txt })).sort((a,b) => a.ok - b.ok), rep = items.filter(x => !x.ok).length;
    const T = pc >= 75 ? 'Objectiu assolit' : pc >= 50 ? 'Hi ets a prop' : 'Cal repassar-ho';
    const s = el('section','card final', `<div class="fhead"><div class="ring" style="--p:${pc}"><span>${pc}%</span></div><div><span class="badge">${T}</span><h2>${o && o.title ? o.title(pc) : C.title}</h2>
      <p class="p">${o && o.msg ? o.msg(pc) + ' ' : ''}${rep ? rep === 1 ? 'Et queda <b>1 idea</b> per repassar: és la primera de la llista.' : `Et queden <b>${rep} idees</b> per repassar: són les primeres de la llista.` : 'Domines totes les idees d\'aquest joc.'}</p></div></div>
      <div class="report">${items.map(x => `<div class="ri ${x.ok ? 'ok' : 'ko'}"><div class="mk" aria-hidden="true">${x.ok ? '✓' : '!'}</div><div><b>${x.t}${x.ok ? '' : ' · a repassar'}</b><span>${x.txt}</span></div></div>`).join('')}</div>
      <div class="row mid"><button class="btn" id="again">Torna-hi</button><a class="btn ghost" href="${torna()}">Torna a la sessió</a></div>`);
    screen(s); s.querySelector('#again').onclick = start;
    if(!sent){ sent = true; const err = recs.filter(r => r.v < .75).length;
      if(w.AulaTechBridge) AulaTechBridge.send(C.id, { completat:true, precisio:Math.round(p*100)/100, errors:err, tempsMs:Date.now()-t0, perfecte:pc === 100, bloc:'sa', tema:C.tema }); }
  }

  /* bucle de dibuix: rAF + reserva si la finestra queda tapada. Torna una funció per parar-lo. */
  function loop(fn){
    let on = true, last = 0; const f = () => { last = performance.now(); fn(last); };
    const r = () => { if(!on) return; f(); requestAnimationFrame(r); }; r();
    const iv = setInterval(() => { if(on && performance.now()-last > 120) f(); }, 60);
    const stop = () => { on = false; clearInterval(iv); }; loops.push(stop); return stop;
  }
  /* llenç nítid amb mida lògica W×H (s'adapta a l'ample) */
  function canvas(W, H){
    const c = el('canvas'); c.style.aspectRatio = W+'/'+H; const g = c.getContext('2d');
    c.fit = () => { const r = Math.min(2, w.devicePixelRatio || 1), k = Math.max(.2, c.clientWidth/W); const pw = Math.round(c.clientWidth*r); if(c.width !== pw && pw > 0){ c.width = pw; c.height = Math.round(pw*H/W); } g.setTransform(k*r,0,0,k*r,0,0); return g; };
    return c;
  }
  const espera = (ms, my) => new Promise(r => setTimeout(r, ms)).then(() => my === undefined || my === run);
  w.Joc = { app, play, rec, ask, feedback, end, loop, canvas, marca, el, shuffle, ico, spr, So, RM, BASE, espera, get run(){ return run; }, prova: /[?&]prova\b/.test(location.search) };
})(window);
