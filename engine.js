/* Dama Street : moteur de jeu. Aucune dépendance au navigateur. */

/* ---------- Plateaux ----------
   Un plateau de base = 3 colonnes x 5 rangées = 15 points. Le 2v2 colle 2 plateaux côte à côte (6 colonnes),
   le 3v3 en colle 3 (9 colonnes). Chaque rangée devient une seule ligne droite d'un bord à l'autre ;
   les diagonales restent propres à chaque plateau. */
function makeArena(boards) {
  const cols = 3 * boards, rows = 5, n = cols * rows;
  const nid = (c, r) => r * cols + c, col = x => x % cols, row = x => (x / cols) | 0;
  const lines = [];
  for (let r = 0; r < rows; r++) lines.push(Array.from({ length: cols }, (_, c) => nid(c, r)));
  for (let c = 0; c < cols; c++) lines.push([0, 1, 2, 3, 4].map(r => nid(c, r)));
  for (let b = 0; b < boards; b++) {
    const o = 3 * b;
    lines.push([nid(o, 0), nid(o + 1, 1), nid(o + 2, 2)]);
    lines.push([nid(o + 2, 0), nid(o + 1, 1), nid(o, 2)]);
    lines.push([nid(o, 2), nid(o + 1, 3), nid(o + 2, 4)]);
    lines.push([nid(o + 2, 2), nid(o + 1, 3), nid(o, 4)]);
  }
  // Pour chaque point : les rayons (points rencontrés en partant dans un sens sur une ligne).
  // dr = -1 vers le haut, 0 à l'horizontale, +1 vers le bas.
  const rays = Array.from({ length: n }, () => []);
  for (const line of lines) {
    for (let i = 0; i < line.length; i++) {
      for (const ray of [line.slice(i + 1), line.slice(0, i).reverse()]) {
        if (ray.length) rays[line[i]].push({ nodes: ray, dr: Math.sign(row(ray[0]) - row(line[i])) });
      }
    }
  }
  return { boards, cols, rows, n, nid, col, row, lines, rays };
}
const ARENAS = { 1: makeArena(1), 2: makeArena(2), 3: makeArena(3) };
const arenaOf = state => ARENAS[state.arena];

// Plateau seul (1v1) : constantes pratiques pour l'interface et les tests.
const COLS = ARENAS[1].cols, ROWS = ARENAS[1].rows, N = ARENAS[1].n;
const nid = ARENAS[1].nid, col = ARENAS[1].col, row = ARENAS[1].row, LINES = ARENAS[1].lines, RAYS = ARENAS[1].rays;

/* ---------- Camps, joueurs et jetons ----------
   Deux camps : player1 (Bleu, en haut) et player2 (Orange, en bas).
   Chaque camp compte un joueur par plateau (« seat » 0, 1, 2 de gauche à droite) ; chaque jeton est rattaché à son joueur. */
const PLAYER_IDS = ['player1', 'player2'];
const SIDES = {
  player1: { color: 'bleu',   label: 'Bleu',   fwd: +1, promoRow: ROWS - 1, home: [0, 1] },            // en haut, descend
  player2: { color: 'orange', label: 'Orange', fwd: -1, promoRow: 0,        home: [ROWS - 1, ROWS - 2] } // en bas, monte
};
const otherPlayer = pid => (pid === 'player1' ? 'player2' : 'player1');

// Les 6 pions d'origine, puis les 6 pions de la boutique (voir catalog.js).
const ORIGINAL_TYPES = ['soldier', 'knight', 'joker', 'white_queen', 'black_queen', 'core'];
const TOKEN_TYPES = [...ORIGINAL_TYPES, 'sniper', 'temporal_mage', 'sentinel_tank', 'phantom_assassin', 'druid', 'berserker', 'lasso', 'grand_maitre', 'skater', 'basketteur'];
const REWINDS = 2; // Grand Maître : nombre de retours arrière par partie

// Composition d'un joueur : 6 rôles, posés sur la ligne de fond (gauche, centre, droite) puis la ligne avant.
// Les reines ne sont plus posées au départ : on choisit sa reine (donc son camp) avant la partie, et tout jeton qui atteint le bout du damier la devient.
// Leurs deux places sont tenues par un soldat et le Cowboy.
const QUEEN_TYPES = ['white_queen', 'black_queen'];
const DEFAULT_LOADOUT = ['soldier', 'core', 'soldier', 'soldier', 'knight', 'joker']; // provisoire
const LAB_LOADOUT = ['sniper', 'phantom_assassin', 'joker', 'soldier', 'soldier', 'soldier']; // ligne de fond (3 pouvoirs) puis ligne avant (3 fantassins)
// La couleur de la reine fait le camp : reine blanche = en haut (Bleu), reine noire = en bas (Orange).
const DEFAULT_QUEENS = { player1: 'white_queen', player2: 'black_queen' };

// Réglages modifiables.
const CONFIG = {
  evoBasicSideways: true, // pions éveillés ou non : les jetons du mode arène vont aussi de côté
  powerFreeWindows: 2,    // pouvoirs interdits pendant les N premières fenêtres : 2 = le premier coup de chaque camp
  allowDraw: false,       // plus de partie nulle : ni répétition de position, ni fenêtres sans prise
  drawAfterQuiet: 50      // (si allowDraw) nulle après N fenêtres sans prise
};

/* État du jeu :
   { mode: 'classic' | 'evolutif', arena: 1 | 2 | 3, currentLevel, turn: camp qui joue, window, moved: joueurs ayant déjà joué
     dans la fenêtre, quiet, capturedInWindow, queens: reine choisie par chaque camp, players: { player1: { id, color, tokens: [...] }, player2: {...} } }
   Jeton : { id, position, type, isPromoted, hasSpecialAbilities, seat }
   Les états sont traités comme immuables : chaque coup renvoie un nouvel état.
   Fenêtre : un camp joue, chacun de ses joueurs fait UN coup (premier arrivé, premier servi). Quand tous ont joué
   (ou que le temps est écoulé), la fenêtre passe à l'autre camp. En 1v1, une fenêtre = un coup. */
// Champs propres à certains rôles : le Grand Maître garde sa dernière case (prev) et ses retours arrière restants.
const extraFor = type => (type === 'grand_maitre' ? { prev: null, rewinds: REWINDS } : {});
function createState(mode = 'classic', options = {}) {
  const boards = options.boards || 1, A = ARENAS[boards], loadouts = options.loadouts || {};
  const players = {};
  for (const pid of PLAYER_IDS) {
    const loadout = loadouts[pid] || DEFAULT_LOADOUT, tokens = [];
    for (let seat = 0; seat < boards; seat++) {
      loadout.forEach((type, slot) => {
        const r = SIDES[pid].home[slot < 3 ? 0 : 1];
        tokens.push({ id: `${pid}:${seat}:${slot}:${type}`, position: A.nid(3 * seat + (slot % 3), r), type, isPromoted: false, hasSpecialAbilities: false, seat, ...extraFor(type) });
      });
    }
    players[pid] = { id: pid, color: SIDES[pid].color, tokens };
  }
  return { mode, arena: boards, currentLevel: 1, turn: 'player2', window: 0, moved: [], quiet: 0, capturedInWindow: false, queens: { ...DEFAULT_QUEENS, ...(options.queens || {}) }, players };
}

// Mode arène de test : tous les jetons ont leur pouvoir (rôles dont le pouvoir est écrit). queens : { player1, player2 } = reine choisie par camp.
function createLabState(boards = 1, queens = {}, loadouts = null) {
  let s = createState('evolutif', { boards, queens, loadouts: loadouts || { player1: LAB_LOADOUT, player2: LAB_LOADOUT } });
  for (const pid of PLAYER_IDS) s = setLevel(s, 10, pid);
  return s;
}

// Construit un état à partir d'une liste { pid, pos, promoted?, type?, seat? } (tests, positions d'étude).
function customState(mode, pieces, turn = 'player2', boards = 1, queens = {}) {
  const players = { player1: { id: 'player1', color: 'bleu', tokens: [] }, player2: { id: 'player2', color: 'orange', tokens: [] } };
  const count = { player1: 0, player2: 0 };
  for (const p of pieces) {
    const i = count[p.pid]++;
    players[p.pid].tokens.push({ id: `${p.pid}:t${i}`, position: p.pos, type: p.type || ORIGINAL_TYPES[i % 6], isPromoted: !!p.promoted, hasSpecialAbilities: false, seat: p.seat || 0, ...extraFor(p.type || ORIGINAL_TYPES[i % 6]) });
  }
  return { mode, arena: boards, currentLevel: 1, turn, window: 0, moved: [], quiet: 0, capturedInWindow: false, queens: { ...DEFAULT_QUEENS, ...queens }, players };
}

function occupancy(state) {
  const n = arenaOf(state).n, own = new Array(n).fill(0), tok = new Array(n).fill(null);
  PLAYER_IDS.forEach((pid, i) => {
    for (const t of state.players[pid].tokens) { own[t.position] = i + 1; tok[t.position] = t; }
  });
  return { own, tok };
}

/* ---------- Règles de déplacement ----------
   Profil d'un jeton :
   move  : directions de déplacement ('fwd', 'fwd+side', 'all')
   slide : se déplace sur plusieurs points d'une ligne
   fly   : prend à distance en sautant (dame classique)
   ghost : traverse les jetons adverses ; capture en arrivant sur un jeton adverse
   shot  : { min, max } capture à distance sans bouger, ligne de vue dégagée
   lob   : { min, max } lancer (dynamite du Joker) : capture à distance sans bouger, par-dessus les jetons intermédiaires
   twin  : deux pistolets (Cowboy) : tire sans bouger sur un ou deux adversaires collés à lui */
const PROFILE_MAN = { move: 'fwd+side', slide: false, fly: false, ghost: false, shot: null, lob: null, twin: false };
const PROFILE_KING = { move: 'all', slide: true, fly: true, ghost: false, shot: null, lob: null, twin: false };
const LOB = { min: 2, max: 2 };
const LOB3 = { min: 3, max: 3 }; // Basketteur : tir à 3 points
const SHOT = { min: 2, max: 3 };
const GHOST_RANGE = 2;

function evoBase() {
  return { move: CONFIG.evoBasicSideways ? 'fwd+side' : 'fwd', slide: false, fly: false, ghost: false, shot: null, lob: null, twin: false };
}

// Pouvoirs de déplacement : chaque rôle transforme le profil de base. Les rôles absents gardent les règles de base.
const PROFILE_RULES = {
  soldier: base => base,                                             // le Soldat suit les règles de base, comme le pion classique
  skater: base => base,                                              // Skateur (récompense du grade Maître) : un look, aucun pouvoir
  sniper: base => ({ ...base, shot: SHOT }),                         // tir de précision
  phantom_assassin: base => ({ ...base, ghost: true })               // marche ombrale : traverse les adverses (portée 2)
};
// Reines (nées d'une promotion) : elles vont dans toutes les directions, sur toute la ligne.
// La noire vole : elle prend de loin, comme une dame. La blanche protège ses voisins (voir protectedNodes) mais prend de près.
const QUEEN_RULES = {
  black_queen: base => ({ ...base, move: 'all', slide: true, fly: true }),
  white_queen: base => ({ ...base, move: 'all', slide: true })
};

const SPECIAL_RULES = {
  ...PROFILE_RULES,
  ...QUEEN_RULES,
  joker: base => ({ ...base, lob: LOB }), // dynamite : lancée à 2 points sur une ligne, par-dessus ce qui se trouve entre les deux
  lasso: base => ({ ...base, twin: true }), // Cowboy : deux pistolets
  grand_maitre: base => ({ ...base, rewind: true }), // Grand Maître : retour arrière quand il est menacé
  basketteur: base => ({ ...base, lob: LOB3 })       // Basketteur n°1 (récompense Légendaire) : tir à 3 points, par-dessus ce qui se trouve entre les deux
};

function profileFor(state, token) {
  if (state.mode === 'evolutif') {
    const base = evoBase();
    if (!token.hasSpecialAbilities || state.window < CONFIG.powerFreeWindows) return base;
    const rule = SPECIAL_RULES[token.type];
    return rule ? rule(base, state, token) : base;
  }
  // Classique : le pion avance ou va de côté, la dame vole dans toutes les directions.
  return token.isPromoted ? PROFILE_KING : PROFILE_MAN;
}

// Reine blanche : un jeton allié collé à elle (sur une ligne) ne peut pas être pris. Elle-même reste vulnérable.
// Renvoie les points protégés pour le camp pid, ou null s'il n'y en a pas.
function protectedNodes(state, A, pid) {
  if (state.mode !== 'evolutif' || state.window < CONFIG.powerFreeWindows) return null;
  const queens = state.players[pid].tokens.filter(t => t.type === 'white_queen' && t.hasSpecialAbilities);
  if (!queens.length) return null;
  const set = new Set();
  for (const q of queens) for (const ray of A.rays[q.position]) set.add(ray.nodes[0]);
  for (const q of queens) set.delete(q.position);
  return set;
}

const dirOk = (prof, dr, fwd) => prof.move === 'all' || dr === fwd || (prof.move === 'fwd+side' && dr === 0);

// Toutes les prises par saut d'un jeton, enchaînements et virages compris. Les jetons pris restent en place jusqu'à la fin du coup.
function captureSeqs(A, own, token, me, prof, prot = null, noBack = false) {
  const enemy = 3 - me, start = token.position, fwd = SIDES[PLAYER_IDS[me - 1]].fwd;
  const b = own.slice();
  b[start] = 0;
  const taken = new Set(), out = [];
  (function dfs(pos, path, caps) {
    let more = false;
    for (const ray of A.rays[pos]) {
      if (noBack && prof.move !== 'all' && ray.dr === -fwd) continue; // option : pas de prise en arrière pour les pions
      const nodes = ray.nodes;
      let i = 0;
      if (prof.fly) while (i < nodes.length && b[nodes[i]] === 0) i++;
      if (i >= nodes.length) continue;
      const victim = nodes[i];
      if (b[victim] !== enemy || taken.has(victim) || (prot && prot.has(victim))) continue;
      for (let j = i + 1; j < nodes.length && b[nodes[j]] === 0; j++) {
        if (!prof.fly && j > i + 1) break;
        more = true;
        taken.add(victim);
        dfs(nodes[j], path.concat(nodes[j]), caps.concat(victim));
        taken.delete(victim);
      }
    }
    if (!more && caps.length) out.push({ tokenId: token.id, path, caps });
  })(start, [start], []);
  return out;
}

// Prises propres aux pouvoirs : tir à distance (le tireur ne bouge pas) et arrivée sur un jeton adverse (fantôme).
function powerCaptures(A, own, token, pid, me, prof, prot = null) {
  const out = [], from = token.position, enemy = 3 - me, fwd = SIDES[pid].fwd;
  if (prof.shot) {
    for (const ray of A.rays[from]) {
      for (let i = 0; i < ray.nodes.length; i++) {
        const n = ray.nodes[i];
        if (own[n] === 0) continue;
        if (own[n] === enemy && !(prot && prot.has(n)) && i + 1 >= prof.shot.min && i + 1 <= prof.shot.max) {
          out.push({ tokenId: token.id, path: [from, n], caps: [n], shot: true });
        }
        break; // la ligne de vue s'arrête au premier jeton rencontré
      }
    }
  }
  if (prof.lob) { // dynamite : le jeton visé est exactement à `min..max` points sur la ligne, rien ne gêne le lancer
    for (const ray of A.rays[from]) {
      for (let i = prof.lob.min - 1; i < Math.min(prof.lob.max, ray.nodes.length); i++) {
        const n = ray.nodes[i];
        if (own[n] === enemy && !(prot && prot.has(n))) out.push({ tokenId: token.id, path: [from, n], caps: [n], shot: true, lob: true });
      }
    }
  }
  if (prof.twin) { // deux pistolets : un adversaire collé, ou deux à la fois (on choisit la paire)
    const near = [];
    for (const ray of A.rays[from]) { const n = ray.nodes[0]; if (n !== undefined && own[n] === enemy && !(prot && prot.has(n))) near.push(n); }
    if (near.length === 1) out.push({ tokenId: token.id, path: [from, near[0]], caps: [near[0]], shot: true, twin: true });
    for (let a = 0; a < near.length; a++) for (let b = a + 1; b < near.length; b++) out.push({ tokenId: token.id, path: [from, near[a], near[b]], caps: [near[a], near[b]], shot: true, twin: true });
  }
  if (prof.ghost) {
    for (const ray of A.rays[from]) {
      if (!dirOk(prof, ray.dr, fwd)) continue;
      for (const n of ray.nodes.slice(0, GHOST_RANGE)) {
        if (own[n] === me) break; // un allié bloque le passage
        if (own[n] === enemy && !(prot && prot.has(n))) out.push({ tokenId: token.id, path: [from, n], caps: [n] });
      }
    }
  }
  return out;
}

function simpleMoves(A, own, token, pid, me, prof) {
  const fwd = SIDES[pid].fwd, out = [], from = token.position;
  for (const ray of A.rays[from]) {
    if (!dirOk(prof, ray.dr, fwd)) continue;
    for (const n of ray.nodes) {
      const o = own[n];
      if (o === 0) {
        out.push({ tokenId: token.id, path: [from, n], caps: [] });
        if (!prof.slide) break;
      } else if (o !== me && prof.ghost) continue; // le fantôme passe au travers des jetons adverses
      else break;
    }
  }
  return out;
}

// Points que le camp `attacker` peut prendre au prochain coup (sert au retour arrière du Grand Maître : « il est menacé »).
function attackedBy(state, A, own, attacker) {
  const me = PLAYER_IDS.indexOf(attacker) + 1, prot = protectedNodes(state, A, otherPlayer(attacker)), set = new Set();
  for (const t of state.players[attacker].tokens) {
    const prof = profileFor(state, t);
    for (const c of [...captureSeqs(A, own, t, me, prof, prot, !!state.noBack), ...powerCaptures(A, own, t, attacker, me, prof, prot)]) c.caps.forEach(n => set.add(n));
  }
  return set;
}

// Retour arrière : le Grand Maître menacé revient sur la case d'où il vient (si elle est libre), un nombre limité de fois par partie.
function rewindMoves(own, token, prof, attacked) {
  if (!prof.rewind || !((token.rewinds ?? REWINDS) > 0) || token.prev == null || own[token.prev] !== 0) return [];
  if (!attacked().has(token.position)) return [];
  return [{ tokenId: token.id, path: [token.position, token.prev], caps: [], rewind: true }];
}

// Coups légaux d'un camp (de tous ses joueurs, ou d'un seul si seat est donné). La prise est obligatoire, joueur par joueur.
// Un joueur qui a déjà joué dans la fenêtre n'a plus de coup.
function legalMoves(state, pid = state.turn, seat = null) {
  const A = arenaOf(state), { own } = occupancy(state);
  const me = PLAYER_IDS.indexOf(pid) + 1, out = [], prot = protectedNodes(state, A, otherPlayer(pid));
  let atk = null; const attacked = () => atk || (atk = attackedBy(state, A, own, otherPlayer(pid)));
  const seats = seat === null ? [...new Set(state.players[pid].tokens.map(t => t.seat))] : [seat];
  for (const s of seats) {
    if (state.moved.includes(s)) continue;
    const toks = state.players[pid].tokens.filter(t => t.seat === s);
    const caps = [], moves = [];
    for (const t of toks) {
      const prof = profileFor(state, t);
      caps.push(...captureSeqs(A, own, t, me, prof, prot, !!state.noBack), ...powerCaptures(A, own, t, pid, me, prof, prot));
    }
    if (caps.length) { out.push(...caps); continue; }
    for (const t of toks) { const prof = profileFor(state, t); moves.push(...simpleMoves(A, own, t, pid, me, prof), ...rewindMoves(own, t, prof, attacked)); }
    out.push(...moves);
  }
  return out;
}

const seatsAlive = (state, pid) => [...new Set(state.players[pid].tokens.map(t => t.seat))];

function endWindow(state) {
  return { ...state, turn: otherPlayer(state.turn), window: state.window + 1, moved: [],
    quiet: state.capturedInWindow ? 0 : state.quiet + 1, capturedInWindow: false };
}
// La fenêtre se termine quand tous les joueurs encore en lice du camp ont joué.
function settleWindow(state) {
  return seatsAlive(state, state.turn).every(s => state.moved.includes(s)) ? endWindow(state) : state;
}

function applyMove(state, mv) {
  const A = arenaOf(state), pid = state.turn, other = otherPlayer(pid);
  const mover = state.players[pid].tokens.find(t => t.id === mv.tokenId);
  const end = mv.shot ? mv.path[0] : mv.path[mv.path.length - 1]; // un tir ne déplace pas le tireur
  const arrived = A.row(end) === SIDES[pid].promoRow;
  const mine = state.players[pid].tokens.map(t => {
    if (t.id !== mv.tokenId) return t;
    let moved = { ...t, position: end, isPromoted: t.isPromoted || arrived };
    if (t.type === 'grand_maitre') { // il mémorise sa case de départ ; un retour arrière la consomme
      if (mv.rewind) moved = { ...moved, prev: null, rewinds: (t.rewinds ?? REWINDS) - 1 };
      else if (!mv.shot) moved = { ...moved, prev: mv.path[0] };
    }
    if (state.mode === 'evolutif') {
      if (arrived && !QUEEN_TYPES.includes(t.type)) { // arrivé au bout du damier : devient la reine du camp, quel que soit le rôle
        return { ...moved, type: (state.queens || DEFAULT_QUEENS)[pid], hasSpecialAbilities: true };
      }
    }
    return moved;
  });
  const theirs = mv.caps.length ? state.players[other].tokens.filter(t => !mv.caps.includes(t.position)) : state.players[other].tokens;
  return settleWindow({
    ...state,
    moved: [...state.moved, mover.seat],
    capturedInWindow: state.capturedInWindow || mv.caps.length > 0,
    players: { ...state.players, [pid]: { ...state.players[pid], tokens: mine }, [other]: { ...state.players[other], tokens: theirs } }
  });
}

/* ---------- Temps écoulé et joueur bloqué : pion soufflé ----------
   Le pion soufflé est retiré du plateau. Si le joueur devait prendre, c'est le pion qui devait prendre ;
   sinon, son pion le plus avancé (règle provisoire). */
function progress(state, pid, t) {
  const A = arenaOf(state);
  return pid === 'player2' ? A.rows - 1 - A.row(t.position) : A.row(t.position);
}
function huffTarget(state, seat) {
  const pid = state.turn;
  const caps = legalMoves(state, pid, seat).filter(m => m.caps.length);
  if (caps.length) return caps[0].tokenId;
  const mine = state.players[pid].tokens.filter(t => t.seat === seat);
  if (!mine.length) return null;
  mine.sort((a, b) => progress(state, pid, b) - progress(state, pid, a) || (a.id < b.id ? -1 : 1));
  return mine[0].id;
}
function huff(state, seat) {
  const pid = state.turn, id = huffTarget(state, seat);
  const tokens = id ? state.players[pid].tokens.filter(t => t.id !== id) : state.players[pid].tokens;
  return { state: settleWindow({ ...state, moved: [...state.moved, seat], players: { ...state.players, [pid]: { ...state.players[pid], tokens } } }), removed: id };
}
// Joueurs du camp qui n'ont pas encore joué et n'ont aucun coup possible (2v2 et 3v3).
function blockedSeats(state) {
  if (state.arena === 1) return [];
  return seatsAlive(state, state.turn).filter(s => !state.moved.includes(s) && legalMoves(state, state.turn, s).length === 0);
}
// Joueurs du camp qui n'ont pas encore joué (pour le chrono).
function pendingSeats(state) {
  return seatsAlive(state, state.turn).filter(s => !state.moved.includes(s));
}

// Niveau atteint par un joueur (conservé pour la structure de données ; le mode arène éveille tout de suite).
function setLevel(state, level, pid) {
  const awaken = state.mode === 'evolutif' && level >= 10;
  const players = awaken
    ? { ...state.players, [pid]: { ...state.players[pid], tokens: state.players[pid].tokens.map(t => ({ ...t, hasSpecialAbilities: true })) } }
    : state.players;
  return { ...state, currentLevel: Math.max(state.currentLevel, level), players };
}

// Identifiant de position, pour détecter les répétitions.
function positionKey(state) {
  return state.turn + '|' + state.moved.join('') + '|' + PLAYER_IDS.map(pid =>
    state.players[pid].tokens.map(t => `${t.id}@${t.position}${t.isPromoted ? '*' : ''}${t.hasSpecialAbilities ? '!' : ''}${t.type}${t.type === 'grand_maitre' ? 'r' + (t.rewinds ?? REWINDS) + 'p' + t.prev : ''}`).sort().join(',')
  ).join('|');
}

// Fin de partie : null si la partie continue, sinon { winner: camp | null, why }.
// On gagne en mangeant tous les jetons adverses. En 1v1, un joueur bloqué perd aussi.
function gameResult(state, keys = []) {
  for (const pid of PLAYER_IDS) {
    if (!state.players[pid].tokens.length) return { winner: otherPlayer(pid), why: `${SIDES[pid].label} n’a plus aucun jeton.` };
  }
  if (state.arena === 1 && !legalMoves(state).length) {
    return { winner: otherPlayer(state.turn), why: `${SIDES[state.turn].label} ne peut plus bouger.` };
  }
  if (!CONFIG.allowDraw) return null; // pas de partie nulle : la partie continue jusqu'à un vainqueur
  const k = positionKey(state);
  if (keys.filter(x => x === k).length >= 3) return { winner: null, why: 'La même position est revenue 3 fois.' };
  if (state.quiet >= CONFIG.drawAfterQuiet) return { winner: null, why: `${CONFIG.drawAfterQuiet} fenêtres sans prise.` };
  return null;
}

/* ---------- Ordinateur ---------- */
function evaluate(state, pid) {
  const A = arenaOf(state);
  let s = 0;
  for (const id of PLAYER_IDS) {
    const sign = id === pid ? 1 : -1, side = SIDES[id];
    for (const t of state.players[id].tokens) {
      const prof = profileFor(state, t);
      let v = prof.fly ? 320 : prof.move === 'all' ? 260 : 100 + (t.isPromoted ? 10 : 0);
      if (t.hasSpecialAbilities && SPECIAL_RULES[t.type]) v += 40;
      if (t.type === 'grand_maitre') v += 15 * (t.rewinds ?? REWINDS);
      if (!t.isPromoted) v += (side.fwd === -1 ? A.rows - 1 - A.row(t.position) : A.row(t.position)) * 4;
      s += sign * v;
    }
  }
  return s;
}

// 1v1 : negamax avec élagage alpha-bêta (un coup = une fenêtre).
function negamax(state, depth, alpha, beta) {
  const moves = legalMoves(state);
  if (!moves.length) return -100000 - depth;
  if (depth <= 0 && !moves[0].caps.length) return evaluate(state, state.turn);
  if (depth < -8) return evaluate(state, state.turn);
  let best = -Infinity;
  for (const m of moves) {
    const sc = -negamax(applyMove(state, m), depth - 1, -beta, -alpha);
    if (sc > best) best = sc;
    if (best > alpha) alpha = best;
    if (alpha >= beta) break;
  }
  return best;
}

// 2v2 et 3v3 : choix glouton pour un joueur (matériel, moins la plus grosse menace de prise de l'adversaire).
// Pénalité de répétition : plus une position est déjà revenue, plus l'ordinateur préfère autre chose (30, 120, 270…).
// Comme il n'y a plus de nulle, c'est ce qui l'empêche de tourner en rond.
function repPenalty(state, m, keys) {
  if (!keys || !keys.length) return 0;
  const k = positionKey(applyMove(state, m)), n = keys.filter(x => x === k).length;
  return 30 * n * n;
}
function chooseTeamMove(state, seat, randomness, keys) {
  const camp = state.turn, moves = legalMoves(state, camp, seat);
  if (!moves.length) return null;
  if (randomness && Math.random() < randomness) return moves[(Math.random() * moves.length) | 0];
  let best = null, bs = -Infinity;
  for (const m of moves.slice().sort(() => Math.random() - 0.5)) {
    const next = applyMove(state, m);
    const probe = { ...next, turn: otherPlayer(camp), moved: [] };
    const threat = legalMoves(probe, otherPlayer(camp)).reduce((mx, x) => Math.max(mx, x.caps.length), 0);
    const sc = evaluate(next, camp) - 90 * threat - repPenalty(state, m, keys);
    if (sc > bs) { bs = sc; best = m; }
  }
  return best;
}

function chooseMove(state, depth, randomness = 0, seat = null, keys = null) {
  if (state.arena > 1) return chooseTeamMove(state, seat, randomness, keys);
  const moves = legalMoves(state);
  if (!moves.length) return null;
  if (moves.length === 1) return moves[0];
  if (randomness && Math.random() < randomness) return moves[(Math.random() * moves.length) | 0];
  const order = moves.slice().sort(() => Math.random() - 0.5);
  let best = null, bs = -Infinity;
  for (const m of order) {
    const sc = -negamax(applyMove(state, m), depth - 1, -Infinity, -bs) - repPenalty(state, m, keys);
    if (sc > bs) { bs = sc; best = m; }
  }
  return best || order[0];
}

if (typeof module !== 'undefined') {
  module.exports = { REWINDS, attackedBy, makeArena, ARENAS, COLS, ROWS, N, nid, col, row, LINES, RAYS, PLAYER_IDS, SIDES, otherPlayer, ORIGINAL_TYPES, TOKEN_TYPES, DEFAULT_LOADOUT, LAB_LOADOUT, QUEEN_TYPES, DEFAULT_QUEENS, CONFIG, SPECIAL_RULES, PROFILE_RULES, QUEEN_RULES, protectedNodes,
    createState, createLabState, customState, occupancy, profileFor, captureSeqs, powerCaptures, simpleMoves, legalMoves, applyMove, huff, huffTarget, blockedSeats, pendingSeats, seatsAlive,
    endWindow, setLevel, positionKey, gameResult, evaluate, negamax, chooseTeamMove, chooseMove };
}
