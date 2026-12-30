/* Plantilles i banc de rimes de la Fàbrica de Càntics.
   Cada vers: { n:{síl·labes del nom: patró}, x:[opcions del forat {x}] } o { p:patró, x:[…] }. {C} = nom del club.
   Comprovat amb la melodia per a noms d'1 a 5 síl·labes (prova: scratchpad eines/t2.mjs → CLUB.fit). */
window.PLANTILLES = {
  saints: [
    { n: 'Ja som aquí', v: [
      { n: { 1: '{C}, {C}, {C}, {C}, ja som aquí,', 2: '{C}, {C}, ja som aquí,', 3: 'Som {C}, ja som aquí,', 4: '{C}, ja som aquí,', 5: '{C}, som aquí,' } },
      { p: 'lo-lo-lo-lo {x},', x: ['fins a la fi', 'canteu amb mi', 'ja es pot sentir'] },
      { p: '{x} volem cantar,', x: ['des de la plaça', 'amb tot el barri', 'sota la pluja', 'des de la pista'] },
      { n: { 1: '{C}, {C}, sortim a guanyar.', 2: '{C} sortim a guanyar.', 3: '{C}, tots a guanyar.', 4: '{C}, a guanyar.', 5: '{C}, guanyar.' } }] },
    { n: 'Sense cap por', v: [
      { p: 'Quan {x}, salta el cor,', x: ['pica el bombo', 'puja el ritme', 'crida el poble'] },
      { p: 'lo-lo-lo-lo, {x},', x: ['sense cap por', 'amb gran amor', 'amb més calor'] },
      { n: { 1: 'som {C}, {C}, units pel mateix vent,', 2: 'som {C}, units pel mateix vent,', 3: '{C}, units pel mateix vent,', 4: '{C}, i un sol corrent,', 5: '{C}, un sol corrent,' } },
      { n: { 1: '{C}, {C}, la veu de la gent.', 2: '{C}, la veu de la gent.', 3: '{C}, veu de la gent.', 4: '{C}, tanta gent.', 5: '{C}, la gent.' } }] }],
  glory: [
    { n: 'Colla lleial', v: [
      { n: { 1: '{C}, {C}, {C}, colla lleial,', 2: '{C}, {C}, colla lleial,', 3: '{C}, colla lleial,', 4: '{C}, equip lleial,', 5: '{C}, lleial,' } },
      { p: 'lo-lo-lo, {x},', x: ['fins al final', 'un crit total', 'sempre legal'] },
      { n: { 5: '{C} van cantant,' }, p: '{x},', x: ['si cau la pluja anem cantant', 'des del barri anem pujant', 'tot l\'institut està cantant'] },
      { n: { 1: '{C}, {C}, sempre endavant.', 2: '{C}, sempre endavant.', 3: '{C}, endavant.', 4: '{C}, davant.', 5: 'sempre, sempre endavant.' } }] }],
  oda: [
    { n: 'Una bandera', v: [
      { p: '{x},', x: ['Una veu i una bandera', 'Tot el barri a la vorera', 'Una grada ens hi espera'] },
      { n: { 1: '{C}, {C}, sempre, endavant,', 2: '{C}, {C}, endavant,', 3: '{C}, sempre endavant,', 4: '{C}, endavant,', 5: '{C}, avant,' } },
      { p: 'lo-lo-lo, {x},', x: ['la nit sencera', 'la primavera', 'de tal manera'] },
      { n: { 1: '{C}, {C}, la grada cantant.', 2: '{C}, la grada cantant.', 3: '{C}, tothom cantant.', 4: '{C}, ho fem gran.', 5: '{C}, gegant.' } }] }]
};
window.RIMES = {
  '-ar': 'cantar guanyar lluitar somiar cridar arribar mar bategar plegar',
  '-í': 'aquí camí matí destí així fi',
  '-it': 'nit crit pit esperit brunzit infinit',
  '-ant': 'endavant cantant gegant lluitant instant vibrant',
  '-ent': 'gent vent valent moment ardent corrent',
  '-al': 'final total lleial senyal igual ideal',
  '-or': 'cor por amor color calor honor tambor',
  '-ió': 'cançó unió il·lusió emoció campió direcció',
  '-at': 'ciutat costat veritat amistat combat esclat',
  '-oc': 'foc joc lloc xoc',
  '-era': 'bandera primera sencera manera drecera primavera',
  '-ada': 'grada jugada onada vegada estimada alçada',
  '-ella': 'estrella bella meravella vella parella',
  '-és': 'més després només res',
  '-eu': 'veu peu arreu preu'
};
