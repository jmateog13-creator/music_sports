/* L'ACTA DEL CLUB · llegeix el club desat i el pinta; PDF = impressió del navegador. */
(() => {
  const $ = id => document.getElementById(id), B = CLUB, E = B.esc, c = B.load(), h = c.history;
  B.mount({ back: 's4' });
  const L = B.lines(c.music.lyrics), M = B.MEL[c.music.melodia], bp = c.beat_pattern;
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : '', dot = s => s && !/[.!?…]$/.test(s) ? s + '.' : s, buit = t => `<span class="buit">${t}</span>`;
  // colors segurs: text sobre el color 1, i color 1/2 com a tinta sobre paper
  const surt = (fons, pref) => Escut.contrast(fons, pref) >= 4.5 ? pref : Escut.lum(fons) > .4 ? '#14181f' : '#ffffff';
  const t = surt(c.color, c.colorSecondary), x = [c.color, c.colorSecondary].find(k => Escut.contrast(k, '#fdfcf7') >= 4.5) || '#1a1f1b', b2 = Escut.mix(x, '#ffffff', .55);
  const xb = Escut.contrast(c.colorSecondary, c.color) >= 4.5 ? c.color : surt(c.colorSecondary, '#14181f');
  for (const el of [$('acta'), $('md')]) Object.entries({ '--a': c.color, '--b': c.colorSecondary, '--t': t, '--x': x, '--b2': b2 }).forEach(([k, v]) => el.style.setProperty(k, v));

  const falta = [[!c.name || !c.icon || !c.motto || !(h.origin && h.why && h.against), 'Generador_Relat/index.html', 'El nostre club', [!c.name && 'nom', !c.icon && 'símbol', !c.motto && 'lema', !(h.origin && h.why && h.against) && 'relat'].filter(Boolean).join(', ')], [!bp, 'Sequenciador_Ostinato/index.html', 'El Ritme Base', 'ritme'], [L.length < 4, 'Fabrica_Cantics/index.html', 'La Fàbrica de Càntics', 'lletra']].filter(f => f[0]);
  const r = B.rules(c.music.lyrics, c.name), pend = L.length >= 4 ? r.filter(q => !q.ok && !q.soft) : [];
  $('falta').className = 'avis ' + (falta.length || pend.length ? '' : 'ok');
  $('falta').innerHTML = falta.length ? '<b>Encara falta:</b> ' + falta.map(f => `${f[3]} → <a href="${f[1]}">${f[2]}</a>`).join(' · ') : pend.length ? `<b>La lletra no compleix totes les regles.</b> ${E(pend[0].m)} <a href="Fabrica_Cantics/index.html">Arregla-ho</a>` : '<b>L\'acta és completa.</b> Llegiu-la en veu alta entre tots i deseu-la en PDF.';

  const g = bp ? `<div class="rit"><span></span><div class="r c">${'1 i 2 i 3 i 4 i 1 i 2 i 3 i 4 i'.split(' ').map(v => `<i>${v}</i>`).join('')}</div>
    <span>Bombo</span><div class="r">${bp.kick.map(v => `<i class="${v ? 'on' : ''}"></i>`).join('')}</div><span>Palmes</span><div class="r p">${bp.clap.map(v => `<i class="${v ? 'on' : ''}"></i>`).join('')}</div></div><p class="sota">2 compassos de 4/4 que es repeteixen · ${bp.bpm} BPM</p>` : buit('Encara no hi ha Ritme Base');
  const rol = [['cap', 'Cap de grada'], ['bombo', 'Bombo'], ['veu', 'Veu'], ['delegat', 'Delegat/da']];
  $('acta').innerHTML = `<div class="escut">${Escut.svg(c)}</div>
    <div class="dalt"><p class="k">${E([c.sport, c.barri].filter(Boolean).join(' · ')) || 'Club de grada'}</p><h1>${E(c.name) || 'Club sense nom'}</h1><p class="k">Acta de fundació</p></div>
    <p class="buf"><span style="color:${xb}">${c.motto ? E(c.motto) : 'Lema per escriure'}</span></p>
    <div class="cos">
      <section class="relat"><h2>El relat</h2>${[['Qui', h.origin], ['Per què', h.why], ['Contra què', h.against]].map(([k, v]) => `<p><b>${k}.</b> ${v ? E(dot(cap(v))) : buit('per escriure')}</p>`).join('')}</section>
      <section><h2>El càntic</h2><div class="lletra">${L.length ? L.map(l => `<span>${E(l)}</span>`).join('') : buit('Encara no hi ha lletra')}</div>${M && L.length ? `<p class="sota">Es canta amb la melodia de ${M.n}.</p>` : ''}</section>
      <section><h2>El Ritme Base</h2>${g}</section>
      <section><h2>L'equip</h2><div class="eq">${rol.map(([k, n]) => `<div><b>${n}</b><span>${E(c.roles[k])}</span></div>`).join('')}</div></section>
    </div>
    <div class="peu"><span>L'himne del club · Música i Esport · 3r d'ESO</span><span>Data: ${new Date().toLocaleDateString('ca-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div>`;

  $('pdf').onclick = () => { const o = document.title; document.title = 'acta_' + B.slug(c.name); window.print(); document.title = o; };
  $('png').onclick = async () => { B.file(await Escut.png(c), 'escut_' + B.slug(c.name) + '.png'); B.toast('Escut desat a Descàrregues'); };

  $('fx').onclick = B.exporta; $('fo').onclick = B.obre;

  const md = $('md'); let url;
  md.innerHTML = `<div class="e">${Escut.svg(c)}</div><div><h2>${E(c.name) || 'Club sense nom'}</h2><p class="l">${E(c.motto)}</p><div class="t">${L.map(l => `<span>${E(l)}</span>`).join('')}</div></div>
    <div class="b"><button class="pillb" data-o>← Torna a l'acta</button><button class="pillb" data-f>Pantalla completa</button><button class="pillb" data-m>Posa l'MP3 de l'himne</button><input type="file" accept="audio/*" hidden><audio controls hidden></audio></div>`;
  const tanca = () => { md.hidden = true; md.querySelector('audio').pause(); if (document.fullscreenElement) document.exitFullscreen(); $('mdb').focus(); };
  $('mdb').onclick = () => { md.hidden = false; md.querySelector('[data-o]').focus(); };
  md.querySelector('[data-o]').onclick = tanca;
  md.querySelector('[data-f]').onclick = () => document.fullscreenElement ? document.exitFullscreen() : md.requestFullscreen?.();
  md.querySelector('[data-m]').onclick = () => md.querySelector('input').click();
  md.querySelector('input').onchange = e => { const f = e.target.files[0]; if (!f) return; const a = md.querySelector('audio'); if (url) URL.revokeObjectURL(url); a.src = url = URL.createObjectURL(f); a.hidden = false; a.play().catch(() => {}); };
  md.addEventListener('keydown', e => { if (e.key === 'Escape') return tanca(); if (e.key !== 'Tab') return; const f = [...md.querySelectorAll('button,audio:not([hidden])')], i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } });
})();
