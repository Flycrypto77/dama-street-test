/* Le niveau Fort réfléchit ici, à côté du jeu : l'image reste fluide pendant qu'il cherche. */
importScripts('engine.js');
onmessage = e => {
  const d = e.data;
  if (d.kind === 'move') postMessage({ id: d.id, kind: 'move', m: chooseStrongMove(d.state, d.seat, d.keys, d.mem) });
  else if (d.kind === 'study') { const n = studyLoss(d.mem, d.played, 300); postMessage({ id: d.id, kind: 'study', l: d.mem.l, b: d.mem.b, n }); } // il revoit la partie perdue
};
