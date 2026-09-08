// ============================================================================
// audio.js — Motor de so mínim (Web Audio). Reprodueix notes reals (per oïda),
// figures (durada proporcional) i retroaccions. Sense buffers externs: síntesi
// pura → latència zero, cap dependència. Font d'afinació: Tema_00 (A4 = 440 Hz).
// ============================================================================
'use strict';
import { midiToFreq } from './content.js';

let ctx = null;
function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function unlock() { ac(); }

function tone(freq, dur = 0.5, type = 'sine', gain = 0.22) {
  const c = ac();
  const t0 = c.currentTime;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  // Embolcall suau (evita clics), estil "campana" per a notes.
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playNote(midi, dur = 0.7) { tone(midiToFreq(midi), dur, 'triangle', 0.25); }

// Reprodueix una figura: pols a 90 BPM → una negra (val 1) dura 0.666 s.
export function playFigure(val, midi = 67) {
  const negra = 60 / 90;
  tone(midiToFreq(midi), Math.max(0.12, val * negra), 'triangle', 0.25);
}

export function correct() {
  const c = ac(); const t = c.currentTime;
  [523.25, 659.25, 783.99].forEach((f, i) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0, t + i * 0.08);
    g.gain.linearRampToValueAtTime(0.2, t + i * 0.08 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.08 + 0.35);
    o.connect(g).connect(c.destination);
    o.start(t + i * 0.08); o.stop(t + i * 0.08 + 0.4);
  });
}

export function wrong() {
  const c = ac(); const t = c.currentTime;
  const o = c.createOscillator(), g = c.createGain();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(220, t);
  o.frequency.exponentialRampToValueAtTime(120, t + 0.25);
  g.gain.setValueAtTime(0.18, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
  o.connect(g).connect(c.destination);
  o.start(t); o.stop(t + 0.32);
}

export function fanfare() {
  const c = ac(); const t = c.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'triangle'; o.frequency.value = f;
    const st = t + i * 0.12;
    g.gain.setValueAtTime(0, st);
    g.gain.linearRampToValueAtTime(0.22, st + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, st + 0.6);
    o.connect(g).connect(c.destination);
    o.start(st); o.stop(st + 0.65);
  });
}
