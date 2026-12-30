/* ESCUT · dibuixa l'escut del club en SVG (forma + partició + símbol) i l'exporta en PNG.
   Escut.svg(club, {text:true}) → string SVG · Escut.png(club) → Promise<Blob> */
window.Escut = (function () {
  const hex = h => /^#[0-9a-f]{6}$/i.test(h || '') ? h : '#16a34a';
  const rgb = h => [1, 3, 5].map(i => parseInt(hex(h).slice(i, i + 2), 16));
  const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const lum = h => { const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mir = s => s + `<g transform="matrix(-1 0 0 1 100 0)">${s}</g>`;   // meitat + mirall (caixa 100×100)

  /* Símbols en una caixa 100×100. m = color del símbol, s = la seva ombra, f = color del camp (detalls buidats). */
  const SYM = {
    far: { n: 'Far', q: 'guia, no s\'apaga', d: (m, s, f) => `
      <path fill="${m}" opacity=".34" d="M44 22 3 8v23zM56 22 97 8v23z"/><path fill="${m}" opacity=".55" d="M44 22 3 14v11zM56 22 97 14v11z"/>
      <path fill="${m}" d="M50 3c1.3 0 2 .9 2 2v2.4c4.600.9 7.600 3.700 8.600 7.600H39.400c1-3.900 4-6.700 8.600-7.600V5c0-1.100.7-2 2-2z"/>
      <path fill="${m}" d="M41 17h18v12H41z"/><path fill="${f}" d="M43.500 19h5v8h-5zM51.500 19h5v8h-5z"/><circle cx="50" cy="23" r="3.400" fill="${m}"/>
      <path fill="${m}" d="M36 29.500h28v4.500H36z"/><path fill="${s}" d="M38 34h24l-2 3.500H40z"/>
      <path fill="${m}" d="M41 37.500h18L64.500 80h-29z"/><path fill="${s}" d="M52 37.500h7L64.500 80H53.500z"/>
      <path fill="${f}" d="m39.800 47 20.400 0 1.100 8.500H38.700zM37.600 64h24.800l1.100 8.500H36.500z"/>
      <path fill="${m}" d="M48 41.500h4v4h-4zM47.700 57.700h4.600v4.600h-4.600z" opacity=".0"/>
      <path fill="${s}" d="M24 84c4-6 9-5 12-3 4-4 9-3 13 0 5-4 10-3 14 0 4-2 9-2 13 3l3 4H21z"/>
      <path fill="none" stroke="${m}" stroke-width="3.400" stroke-linecap="round" d="M12 90c5-4 9-4 13 0s8 4 12.500 0 8-4 12.500 0 8 4 12.500 0 8-4 12.500 0 8 4 13 0"/>
      <path fill="none" stroke="${m}" stroke-width="2.400" stroke-linecap="round" d="M26 97c4-3 7-3 11 0s8 3 13 0 8-3 13 0 7 3 11 0"/>` },
    ancora: { n: 'Àncora', q: 'port, origen, fidelitat', d: (m, s, f) => `
      <path fill="${m}" fill-rule="evenodd" d="M50 3a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 5.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9z"/>
      <path fill="${m}" d="M29 27h42a3.500 3.500 0 0 1 0 7H29a3.500 3.500 0 0 1 0-7z"/><circle cx="28" cy="30.500" r="4.800" fill="${m}"/><circle cx="72" cy="30.500" r="4.800" fill="${m}"/>
      <path fill="${m}" d="M45.500 22h9L56 84h-12z"/><path fill="${s}" d="M50 22h4.500L56 84h-6z"/>
      <path fill="${m}" d="M50 97C27 95 14 79 12 60L5 66l8-21 16 15-8.500 1.500C23 74 34 84 50 86z"/>
      <path fill="${s}" d="M50 97c23-2 36-18 38-37l7 6-8-21-16 15 8.500 1.500C77 74 66 84 50 86z"/>
      <path fill="none" stroke="${f}" stroke-width="1.800" stroke-linecap="round" d="M17.500 66c3 12 12 22 26 25"/>
      <path fill="none" stroke="${m}" stroke-width="3" d="M57 15c12 1 17 8 11 15s-20 9-19 18 17 7 16 17-14 8-14 15" stroke-dasharray="5.500 2.600" stroke-linecap="round"/>` },
    onada: { n: 'Onada', q: 'mar, moviment, força', d: (m, s, f) => `
      <path fill="${m}" d="M3 78C8 42 27 14 57 13c21-1 36 12 37 28-5-7-11-9-17-8 4 3 6 7 5 12-4-5-9-6-13-5 2 3 2 6 1 9-4-5-10-6-14-3-7 5-7 17 3 24 9 6 24 6 38 1v9H3z"/>
      <path fill="${s}" d="M3 78c7-27 22-47 44-50-15 9-20 27-12 41 6 10 17 15 30 16l32-2v5H3z"/>
      <path fill="none" stroke="${f}" stroke-width="2.200" stroke-linecap="round" d="M18 72c4-20 13-36 28-44M27 76c1-19 8-34 22-44M38 79C33 62 37 47 50 39"/>
      <circle cx="88" cy="14" r="3" fill="${m}"/><circle cx="96" cy="25" r="2.200" fill="${m}"/><circle cx="77" cy="6" r="2.200" fill="${m}"/>
      <path fill="${m}" d="M3 90c8-5 14-5 21 0s13 5 20 0 14-5 21 0 12 5 32 0v6c-20 5-25 5-32 0s-14-5-21 0-13 5-20 0-13-5-21 0z"/>` },
    torre: { n: 'Torre', q: 'arrels, resistència', d: (m, s, f) => `
      <path fill="${m}" d="M22 8h11v9h11V8h12v9h11V8h11v24l-7 7v45H29V39l-7-7z"/><path fill="${s}" d="M56 8v9h11V8h11v24l-7 7v45H58V39l5-7H56z" opacity=".75"/>
      <path fill="${f}" d="M22.500 27.500h55v3h-55zM29 39h42v2.400H29z"/>
      <path fill="${f}" d="M50 58c6 0 10 4.500 10 11v15H40V69c0-6.500 4-11 10-11zM47.500 45h5v9h-5z"/>
      <path fill="${m}" d="M44.500 64h2.200v20h-2.200zM49 62h2.200v22H49zM53.500 64h2.200v20h-2.200zM40 72h20v2.200H40z"/>
      <path stroke="${f}" stroke-width="1.700" d="M31 48h8M35 54h8M31 60h6M61 50h8M58 56h9M63 62h6M32 70h5M63 74h6" stroke-linecap="round"/>
      <path fill="${m}" d="M14 84h72l6 10H8z"/><path fill="${s}" d="M8 94h84v3H8z"/>` },
    llamp: { n: 'Llamp', q: 'velocitat, sorpresa', d: (m, s, f) => `
      <path fill="${m}" d="M61 2 18 55h24L31 98l51-59H56z"/><path fill="${s}" d="M61 2 40 48h12L31 98l51-59H56z"/>
      <path fill="none" stroke="${f}" stroke-width="2" stroke-linejoin="round" d="M52 18 28 50h20l-8 27"/>
      <path fill="${m}" d="m12 24 10 6-3-11zM8 42l11 1-7-8zM88 60l-10 1 7 7zM86 80l-9-5 2 10z"/>` },
    flama: { n: 'Flama', q: 'passió, energia', d: (m, s, f) => `
      <path fill="${m}" d="M52 2c4 15 25 25 28 49 2 25-12 45-31 46C29 96 17 81 19 62c1-13 9-20 12-32 5 4 7 9 7 15C47 35 53 20 52 2z"/>
      <path fill="${s}" d="M52 2c4 15 25 25 28 49 2 25-12 45-31 46 14-7 20-20 17-34-2-12-10-17-12-28-1-10 1-20-2-33z"/>
      <path fill="${f}" d="M50 44c2 11 14 17 14 31 0 11-7 18-15 18s-15-6-15-16c0-8 5-11 7-18 4 2 5 5 5 8 4-6 5-13 4-23z"/>
      <path fill="${m}" d="M50 66c1 6 7 9 7 16 0 6-4 9-8 9s-8-3-8-8 4-7 5-11c2 1 3 3 3 4 1-3 2-6 1-10z"/>` },
    muntanya: { n: 'Muntanya', q: 'esforç, cim', d: (m, s, f) => `
      <circle cx="73" cy="20" r="10" fill="${m}"/><path fill="${s}" d="M66 48 78 32l20 48H72z"/>
      <path fill="${m}" d="M2 80 40 12l38 68z"/><path fill="${s}" d="M40 12l38 68H46l-7-20 9-12-10-12z"/>
      <path fill="${f}" d="M40 12 27.500 34.500l6 4 5-5 5 7 6-3 4 3z" opacity=".0"/>
      <path fill="none" stroke="${f}" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round" d="m25 39 7 5 6-7 6 8 6-4 6 5"/>
      <path fill="none" stroke="${f}" stroke-width="1.800" stroke-linecap="round" d="M29 52 18 73M36 54 27 74M70 58l8 16"/>
      <path fill="${m}" d="M2 84h96v4H2zM14 91h72v4H14z"/>` },
    arbre: { n: 'Roure', q: 'barri, arrels, créixer', d: (m, s, f) => `
      <path fill="${m}" d="M50 3c8 0 14 4 17 10 9-1 17 5 18 14 8 4 11 13 7 21-3 7-10 11-17 10-5 6-14 7-21 3-3 1-5 1-8 0-7 4-16 3-21-3-7 1-14-3-17-10-4-8-1-17 7-21 1-9 9-15 18-14 3-6 9-10 17-10z"/>
      <path fill="${s}" d="M67 13c9-1 17 5 18 14 8 4 11 13 7 21-3 7-10 11-17 10-5 6-14 7-21 3 13-3 20-10 20-20 4-9 1-20-7-28z"/>
      <path fill="${m}" d="M44 50h12c0 17 2 25 13 31l19 8-22-3 10 11-20-9-6 9-6-9-20 9 10-11-22 3 19-8c11-6 13-14 13-31z"/>
      <path fill="none" stroke="${f}" stroke-width="2.600" stroke-linecap="round" d="M50 80V32M50 50 35 36M50 44l14-13M50 60 68 47M50 62 31 51M35 36v-8M64 31v-8"/>
      <path fill="none" stroke="${f}" stroke-width="1.800" stroke-linecap="round" d="M22 28c2-4 5-6 9-6M39 13c3-3 7-4 11-4M72 24c4 0 6 3 7 6M18 45c1 3 4 5 7 5M80 47c-1 3-4 5-7 5"/>` },
    llop: { n: 'Llop', q: 'colla, lleialtat', d: (m, s, f) => mir(`
      <path fill="${m}" d="M50 26 34 24 15 3l-3 31 3 13-7 11 10 4-1 11 13 1 5 10 15 13z"/>
      <path fill="${s}" d="M17 13 16 33l12-6zM50 26l-7 25 7 8zM8 58l14 1 7 6-12 8 1-11zM30 74l11-2 9 9v16L35 84z"/>
      <path fill="${f}" d="m22 43 20 8-5 5-10-2z"/><path fill="${m}" d="m30 47.500 5 2.200-1 2.400-3.500-.6z"/>
      <path fill="${f}" d="M50 71H40l4 7 6 4z"/><path fill="none" stroke="${f}" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round" d="M50 82v5l-10-2M36 24l8 12M21 63l9 3M30 74l5-6"/>`) },
    brau: { n: 'Brau', q: 'força, coratge', d: (m, s, f) => mir(`
      <path fill="${m}" d="M50 27H33C20 27 9 20 9 5 1 15 0 31 12 39c5 3 10 4 16 4z"/><path fill="${s}" d="M9 5C1 15 0 31 12 39c5 3 10 4 16 4l1-5C15 37 8 26 9 5z"/>
      <path fill="${s}" d="M28 43 8 47c1 8 9 12 21 10z"/>
      <path fill="${m}" d="M50 25c-9 0-17 3-21 9l-1 21 7 13-2 17c4 8 10 12 17 12z"/>
      <path fill="${s}" d="m35 68 7 5-1 9-8 3zM50 25c-4 0-7 1-10 2l10 14z"/>
      <path fill="${f}" d="m31 47 13 6-2 5-9-3z"/><path fill="${m}" d="m36 50.500 4 1.800-.6 2-3.400-1z"/>
      <path fill="${f}" d="M37 78c4-2 8-1 8 3 0 3-4 4-7 2z"/>
      <path fill="none" stroke="${m}" stroke-width="3" d="M50 97c-5 0-8-3-8-6" opacity=".0"/><path fill="none" stroke="${f}" stroke-width="1.700" stroke-linecap="round" d="M50 89c-4 1-7 0-9-2M50 48l-4 14"/>`) },
    mussol: { n: 'Mussol', q: 'saviesa, nit', d: (m, s, f) => mir(`
      <path fill="${m}" d="M50 20c-6 0-10-1-14-4L18 6c0 8 1 13 4 18-9 10-12 23-10 37 3 21 18 34 38 36z"/>
      <path fill="${s}" d="M15 44c-4 24 8 45 35 53-17-9-24-24-23-42-5-2-9-6-12-11z"/>
      <circle cx="34.500" cy="38" r="13.500" fill="${f}"/><circle cx="34.500" cy="38" r="9.500" fill="${m}"/><circle cx="36" cy="38" r="5.200" fill="${f}"/><circle cx="37.800" cy="36" r="1.700" fill="${m}"/>
      <path fill="${f}" d="M50 44l-5.500 5L50 60z"/>
      <path fill="none" stroke="${f}" stroke-width="2" stroke-linecap="round" d="M50 68c-3 4-6 4-9 0M50 78c-3 4-6 4-9 0M41 73c-3 3-6 3-8.500-1M41 83c-2.500 3-5 2-7 0M22 11l12 9M50 88c-2 2-4 2-6 0"/>`) },
    estrella: { n: 'Estrella', q: 'excel·lència, somni', d: (m, s, f) => {
      const p = [...Array(10)].map((_, i) => { const r = i % 2 ? 20 : 48, a = -Math.PI / 2 + i * Math.PI / 5; return [50 + r * Math.cos(a), 52 + r * Math.sin(a)].map(v => v.toFixed(1)).join(' '); });
      return p.map((q, i) => `<path fill="${i % 2 ? s : m}" d="M50 52L${q}L${p[(i + 1) % 10]}z"/>`).join('') + `<path fill="none" stroke="${f}" stroke-width="1.600" stroke-linejoin="round" d="${p.map((q, i) => { const [x, y] = q.split(' ').map(Number); return (i ? 'L' : 'M') + (50 + (x - 50) * .8).toFixed(1) + ' ' + (52 + (y - 52) * .8).toFixed(1); }).join('')}z"/>`; } }
  };

  /* Formes: contorn en 200×230 */
  const SHAPE = {
    classic: { n: 'Clàssica', d: 'M100 6 188 24v92c0 50-34 84-88 108C46 200 12 166 12 116V24z', cy: 96, r: 1.34 },
    rodona:  { n: 'Rodona', d: 'M100 14a98 98 0 1 1 0 196 98 98 0 0 1 0-196z', cy: 100, r: 1.3 },
    punxa:   { n: 'De punxa', d: 'M16 12c28 10 56 8 84-6 28 14 56 16 84 6 10 40 10 78 2 108-10 42-42 78-86 104-44-26-76-62-86-104-8-30-8-68 2-108z', cy: 98, r: 1.32 },
    torneig: { n: 'Quadrada', d: 'M12 14h176v128c0 34-24 48-54 56-16 4-28 12-34 26-6-14-18-22-34-26-30-8-54-22-54-56z', cy: 94, r: 1.36 }
  };
  const FIELD = {
    llis: { n: 'Llis', d: () => '' },
    pal: { n: 'Pals', d: c => `<path fill="${c}" d="M36 0h22v240H36zM142 0h22v240h-22z"/>` },
    banda: { n: 'Banda', d: c => `<path fill="${c}" d="M-10 8 40-32 230 172l-50 48z"/>` },
    partit: { n: 'Partit', d: c => `<path fill="${c}" d="M100 0h110v240H100z"/>` }
  };

  let uid = 0;
  function svg(club = {}, o = {}) {
    const a = hex(club.color), b = hex(club.colorSecondary || '#ffffff'), sh = SHAPE[club.shape] || SHAPE.classic, sy = SYM[club.icon];
    const id = 'e' + (++uid), dark = lum(a) < .4;
    const ombra = mix(b, a, .32), camp2 = mix(a, b, .15);
    const nom = (club.name || '').trim(), text = o.text !== false && nom;
    const L = nom.length, fs = Math.max(11, Math.min(25, 250 / Math.max(L, 9)));
    const H = text ? 262 : 234;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 ${H}" role="img" aria-label="Escut${nom ? ' de ' + esc(nom) : ''}${sy ? ': ' + sy.n.toLowerCase() : ''}">
      <defs>${o.css ? `<style>${o.css}</style>` : ''}<clipPath id="${id}c"><path d="${sh.d}"/></clipPath>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${dark ? .16 : .3}"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs>
      <path d="${sh.d}" fill="${b}" stroke="${mix(a, '#000000', .35)}" stroke-width="3"/>
      <g transform="translate(100 115) scale(.925) translate(-100 -115)"><g clip-path="url(#${id}c)"><path fill="${a}" d="M0 0h200v240H0z"/>${(FIELD[club.field] || FIELD.llis).d(camp2)}<path fill="url(#${id}g)" d="M0 0h200v240H0z"/></g></g>
      <g transform="translate(100 115) scale(.875) translate(-100 -115)"><path d="${sh.d}" fill="none" stroke="${b}" stroke-width="2"/></g>
      ${sy ? `<g transform="translate(100 ${sh.cy}) scale(${sh.r}) translate(-50 -50)">${sy.d(b, ombra, a)}</g>` : `<g fill="none" stroke="${b}" stroke-width="3" stroke-dasharray="7 7" opacity=".7"><circle cx="100" cy="${sh.cy}" r="40"/></g>`}
      ${text ? `<path fill="${mix(b, '#000000', .3)}" d="M20 206 2 214l10 16-8 20 34-6zM180 206l18 8-10 16 8 20-34-6z"/>
      <path fill="${b}" stroke="${mix(a, '#000000', .35)}" stroke-width="2.500" stroke-linejoin="round" d="M16 200c56 12 112 12 168 0v36c-56 13-112 13-168 0z"/>
      <path id="${id}t" fill="none" d="M20 ${226 + fs * .02}c54 11.500 106 11.500 160 0"/>
      <text font-family="'Saira Condensed',sans-serif" font-weight="800" font-size="${fs}" fill="${a}" text-anchor="middle" letter-spacing=".5"><textPath href="#${id}t" startOffset="50%">${esc(nom.toUpperCase())}</textPath></text>` : ''}
    </svg>`;
  }

  const base = (document.currentScript?.src || location.href).replace(/js\/escut\.js.*$/, '');
  async function png(club, w = 1000) {
    let css = '';
    try {
      const get = async f => { const b = new Uint8Array(await (await fetch(base + 'css/fonts/' + f)).arrayBuffer()); let s = ''; b.forEach(x => s += String.fromCharCode(x)); return btoa(s); };
      css = `@font-face{font-family:'Saira Condensed';font-weight:800;src:url(data:font/woff2;base64,${await get('saira-condensed-800.woff2')}) format('woff2')}`;
    } catch { /* sense font: lletra del sistema */ }
    const s = svg(club, { css }), h = Math.round(w * (/viewBox="0 0 200 (\d+)"/.exec(s)[1] / 200));
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s.replace('<svg ', `<svg width="${w}" height="${h}" `));
    await img.decode(); await new Promise(r => setTimeout(r, 60));   // la font incrustada triga un fotograma
    const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h);
    return new Promise(r => c.toBlob(r, 'image/png'));
  }
  return { svg, png, contrast, mix, lum, SYM, SHAPE, FIELD };
})();
