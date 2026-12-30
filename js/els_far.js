/* Els Far · club model de la SA. Font ÚNICA del text (llibre, eines, jocs i DAW).
   La lletra encaixa nota a nota amb la melodia de «When the Saints» (tradicional, domini públic): 8 · 8 · 9 · 7 síl·labes = 8 · 8 · 9 · 7 notes. */
window.ELS_FAR = {
  name: 'Els Far',
  motto: 'Els Far no s\'apaguen',
  sport: 'Rem',
  place: 'El port',
  origin: 'Un grup de veïns i veïnes del port',
  why: 'Una nit de temporal es va espatllar el far i van fer llum amb llanternes perquè totes les barques tornessin',
  against: 'La foscor i la por de quedar-se sols',
  icon: 'far',
  shape: 'classic',
  colors: ['#14181f', '#f7f5ee'],            // negre, blanc
  bpm: 112,
  melodia: 'saints',
  lyrics: [
    'Els Far, Els Far, ja som aquí,',
    'lo-lo-lo-lo fins a la fi,',
    'i des del port venim a cantar,',
    'Els Far sortim a guanyar.'
  ],
  // Una síl·laba per nota (mateix ordre que la melodia)
  syllables: [
    ['Els', 'Far,', 'Els', 'Far,', 'ja', 'som', 'a-', 'quí,'],
    ['lo-', 'lo-', 'lo-', 'lo', 'fins', 'a', 'la', 'fi,'],
    ['i', 'des', 'del', 'port', 've-', 'nim', 'a', 'can-', 'tar,'],
    ['Els', 'Far', 'sor-', 'tim', 'a', 'gua-', 'nyar.']
  ],
  // [nota MIDI, durada en temps de negra]. 1 temps de silenci + 63 temps de melodia = 16 compassos de 4/4. Els versos entren als temps 1, 17, 33 i 50 (comptant des de 0).
  notes: [
    [[60,1],[64,1],[65,1],[67,5],[60,1],[64,1],[65,1],[67,5]],
    [[60,1],[64,1],[65,1],[67,2],[64,2],[60,2],[64,2],[62,5]],
    [[64,1],[64,1],[62,1],[60,3],[60,1],[64,2],[67,1],[67,1],[65,6]],
    [[64,1],[65,1],[67,2],[64,2],[60,2],[62,2],[60,4]]
  ],
  // 16 passos de corxera = 2 compassos de 4/4:   1 i 2 i 3 i 4 i | 1 i 2 i 3 i 4 i
  beat: {
    kick: [1,0,0,0,1,1,0,0, 1,0,0,0,1,1,0,0],
    clap: [0,0,1,0,0,0,1,0, 0,0,1,0,0,0,1,1]
  }
};
