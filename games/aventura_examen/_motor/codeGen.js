// ============================================================================
// codeGen.js — Codi final determinístic per equip (Motor Escape Room, doc §15).
// Cada màquina té un machineId persistent (localStorage). Dos equips reben codis
// diferents per als MATEIXOS enigmes → no es poden copiar el resultat final.
// Genèric: el prefix i la longitud els injecta cada joc.
// ============================================================================
'use strict';

function mulberry32(seed) {
  return function () {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashStr(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return h >>> 0;
}

function machineKey(prefix) { return `aventura_${prefix}_machine_id`; }

export function getMachineId(prefix) {
  const key = machineKey(prefix);
  let id = localStorage.getItem(key);
  if (!id) {
    const fp = [navigator.userAgent, navigator.language, screen.width, screen.height,
                Date.now(), Math.random()].join('|');
    id = prefix + '-' + hashStr(fp).toString(36).toUpperCase().slice(0, 5)
       + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    localStorage.setItem(key, id);
  }
  return id;
}
export function resetMachineId(prefix) { localStorage.removeItem(machineKey(prefix)); }

// Codi complet (longitud = nombre de proves). alphabet numèric per defecte.
export function getCode(prefix, len, alphabet = '0123456789') {
  const rand = mulberry32(hashStr(getMachineId(prefix)));
  let code = '';
  for (let i = 0; i < len; i++) code += alphabet[Math.floor(rand() * alphabet.length)];
  return code;
}
export function getDigit(prefix, len, index, alphabet = '0123456789') {
  return getCode(prefix, len, alphabet)[index] || '0';
}
