/* Dama Street : interface. Utilise le moteur défini dans engine.js.
   Formats : 1 contre 1 (un plateau), 2 contre 2 (deux plateaux collés), 3 contre 3 (trois plateaux).
   En équipe, l'équipe Orange est formée de joueurs humains sur le même téléphone (Toi : plateau de gauche, Joueur 2 : le suivant) ;
   seule l'équipe Bleu est pilotée par l'ordinateur.
   Pas de chrono en 2 contre 2 contre l'ordinateur : on prend son temps. En 1 contre 1, le chrono de 15 secondes est facultatif
   (un joueur qui ne joue pas à temps voit un de ses pions soufflé). */
(function () {
  const $ = s => document.querySelector(s);
  const NS = 'http://www.w3.org/2000/svg';
  const LIMIT = 15000, TICK = 100;
  const PEBBLE = 'M-26 -3C-27 -18 -13 -27 2 -26C18 -25 27 -13 26 3C25 18 13 26 -3 26C-18 26 -25 15 -26 -3Z';
  const UI = { player2: { chip: '#chipO', n: '#nO', sub: '#subO' }, player1: { chip: '#chipB', n: '#nB', sub: '#subB' } };
  // Géométrie du dessin selon le nombre de plateaux : écart horizontal, vertical, marges, taille des pions.
  const GEO = { 1: { sx: 126, sy: 100, mx: 62, my: 62, ps: 1 }, 2: { sx: 78, sy: 92, mx: 46, my: 56, ps: 0.82 }, 3: { sx: 62, sy: 92, mx: 40, my: 56, ps: 0.72 } };

  let rule = 'classic', opponent = '2p', level = 'facile', human = 'player2', boards = 1, clockOn = false, theme = 'trottoir';
  let G, A, geo, W, H, keys = [], legal = [], sel = null, busy = false, over = null, hist = [], last = null, els = new Map(), flashT = 0;
  let wt = 0, due = {}, winKey = '';
  // Vue 3D (Three.js + GSAP, voir src3d/) : elle ne fait qu'afficher l'état du moteur et rejouer ses coups. Sans WebGL, la vue 2D reste seule.
  const D3 = window.Dames3D;
  let v3 = false;

  const svg = $('#board');
  let gT, gH, gP, gTg, gFx, gHit;
  // Arènes en image : le décor vient des maquettes, le plateau (plaque, rails, points) est dessiné ici avec une grille exacte.
  // Les repères sont en pixels de l'image (896 x 1200). plate = plaque noire, bev = épaisseur du cadre bronze.
  const PLATE = {
    1: { W: 896, H: 1200, plate: { x: 112, y: 148, w: 672, h: 894 }, bev: 22, inner: 18, mx: 205, my: 235, sx: 243, sy: 180, ps: 1.5 },
    2: { W: 896, H: 1200, plate: { x: 56, y: 308, w: 784, h: 598 }, bev: 14, inner: 12, mx: 122, my: 368, sx: 130.4, sy: 119.5, ps: 1.05 }
  };
  const IMAGE_ARENAS = {
    stade: { 1: { ...PLATE[1], img: 'art/arena-tennis.webp', frame: 'bronze' }, 2: { ...PLATE[2], img: 'art/arena-foot.webp', frame: 'bronze' } },
    cage: { 1: { ...PLATE[1], img: 'art/arena-cage1.webp', frame: 'steel' }, 2: { ...PLATE[2], img: 'art/arena-cage2.webp', frame: 'steel' } }
  };
  const geoFor = (th, b) => (IMAGE_ARENAS[th] && IMAGE_ARENAS[th][b]) || GEO[b];
  const PX = n => geo.mx + A.col(n) * geo.sx, PY = n => geo.my + A.row(n) * geo.sy;
  const tf = (x, y) => `translate(${x} ${y}) scale(${geo.ps})`;
  const team = () => G.arena > 1;

  /* ---------- Arènes (habillages du plateau) ----------
     Chaque arène fournit le fond, le style des lignes et celui des points. Les règles ne changent pas. */
  const THEMES = {
    trottoir: {
      name: 'Street',
      build: c => ({
        under: `<rect width="${c.W}" height="${c.H}" rx="26" fill="#262a31"/><rect width="${c.W}" height="${c.H}" rx="26" filter="url(#grain)"/>`,
        lineAttr: `filter="url(#chalk)" stroke="#f1ecdf" stroke-width="${c.b > 1 ? 3.8 : 4.5}" opacity=".92"`,
        dot: '#f1ecdf', dotR: c.b > 1 ? 5.5 : 7
      })
    },
    noel: {
      name: 'Village d’hiver',
      build: c => ({
        under: `<rect width="${c.W}" height="${c.H}" rx="26" fill="#1b2a47"/><rect width="${c.W}" height="${c.H}" rx="26" filter="url(#grain)"/><rect x="6" y="6" width="${c.W - 12}" height="${c.H - 12}" rx="22" fill="none" stroke="#9fe0ff" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round"/><rect x="14" y="14" width="${c.W - 28}" height="${c.H - 28}" rx="18" fill="none" stroke="#f4f8ff" stroke-width="3" stroke-dasharray="2 18" stroke-linecap="round" stroke-dashoffset="9"/>`,
        lineAttr: `filter="url(#chalk)" stroke="#f4f8ff" stroke-width="${c.b > 1 ? 3.8 : 4.5}" opacity=".92"`,
        dot: '#bfe9ff', dotR: c.b > 1 ? 5.5 : 7
      })
    },
    marche: {
      name: 'Le marché',
      build: c => ({
        under: `<rect width="${c.W}" height="${c.H}" rx="26" fill="#174f52"/><rect width="${c.W}" height="${c.H}" rx="26" filter="url(#grain)"/>`,
        lineAttr: `stroke="#fff4d8" stroke-width="${c.b > 1 ? 3.8 : 4.5}" opacity=".95"`,
        dot: '#fff4d8', dotR: c.b > 1 ? 5.5 : 7
      })
    },
    cage: {
      name: 'Cage futuriste',
      build: c => {
        if (c.geo.img) return imageArena(c);
        const { W, H } = c, i = 12, k = 38;
        const oct = [[i + k, i], [W - i - k, i], [W - i, i + k], [W - i, H - i - k], [W - i - k, H - i], [i + k, H - i], [i, H - i - k], [i, i + k]];
        return {
          under: `<rect width="${W}" height="${H}" rx="26" fill="#12151b"/><rect width="${W}" height="${H}" rx="26" fill="url(#mesh)"/>
<circle cx="${W / 2}" cy="${H / 2}" r="${c.geo.sy * 0.85}" fill="none" stroke="#dce8ff" stroke-opacity=".12" stroke-width="3"/>
<polygon points="${oct.map(p => p.join(',')).join(' ')}" fill="none" stroke="url(#edge)" stroke-width="4.5" stroke-linejoin="round" filter="url(#glow)"/>
${oct.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#dce8ff" opacity=".7"/>`).join('')}`,
          lineAttr: `stroke="#dce8ff" stroke-width="${c.b > 1 ? 2.8 : 3.2}" filter="url(#glow)"`,
          dot: '#eef4ff', dotR: c.b > 1 ? 5 : 6.5
        };
      }
    },
    stade: {
      name: 'Stade futuriste',
      build: c => {
        if (c.geo.img) return imageArena(c);
        const { W, H } = c, sy = c.geo.sy, m = 'fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2.5"';
        return {
          under: `<rect width="${W}" height="${H}" rx="26" fill="url(#stripes)"/>
<rect x="12" y="12" width="${W - 24}" height="${H - 24}" rx="16" ${m}/>
<circle cx="${W / 2}" cy="${H / 2}" r="${sy * 0.95}" ${m}/><circle cx="${W / 2}" cy="${H / 2}" r="5" fill="#fff" fill-opacity=".35"/>
<rect x="${W * 0.22}" y="12" width="${W * 0.56}" height="${sy * 1.05}" ${m}/><rect x="${W * 0.22}" y="${H - 12 - sy * 1.05}" width="${W * 0.56}" height="${sy * 1.05}" ${m}/>
<rect x="${W * 0.38}" y="12" width="${W * 0.24}" height="${sy * 0.45}" ${m}/><rect x="${W * 0.38}" y="${H - 12 - sy * 0.45}" width="${W * 0.24}" height="${sy * 0.45}" ${m}/>
<line x1="${W * 0.38}" y1="12" x2="${W * 0.62}" y2="12" stroke="#4f7bff" stroke-width="7" stroke-linecap="round" filter="url(#glow)"/>
<line x1="${W * 0.38}" y1="${H - 12}" x2="${W * 0.62}" y2="${H - 12}" stroke="#e8743b" stroke-width="7" stroke-linecap="round" filter="url(#glow)"/>`,
          lineAttr: `stroke="#f6fff9" stroke-width="${c.b > 1 ? 3 : 3.6}" filter="url(#glow)"`,
          dot: '#ffffff', dotR: c.b > 1 ? 5 : 6.5
        };
      }
    }
  };

  function imageArena(c) {
    const g = c.geo, p = g.plate, R = Math.round(Math.min(g.sx, g.sy) * 0.24), rw = Math.max(9, Math.round(Math.min(g.sx, g.sy) * 0.085));
    const b = g.bev, i = g.inner, ix = p.x + b + i, iy = p.y + b + i, iw = p.w - 2 * (b + i), ih = p.h - 2 * (b + i);
    const pts = l => l.map(n => PX(n) + ',' + PY(n)).join(' ');
    const rails = A.lines.map(l => `<polyline points="${pts(l)}"/>`).join('');
    const zone = n => { const r = A.row(n); return r <= 1 ? '#5fd0ff' : r >= 3 ? '#ffa23c' : '#59616f'; };
    const nodes = Array.from({ length: A.n }, (_, n) => {
      const x = PX(n), y = PY(n), z = zone(n);
      return `<g><circle cx="${x + 3}" cy="${y + 5}" r="${R + 3}" fill="#000" opacity=".5"/><circle cx="${x}" cy="${y}" r="${R}" fill="#181b22" stroke="#07090c" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${R * 0.9}" fill="url(#nodeG)"/><circle cx="${x}" cy="${y}" r="${R * 0.68}" fill="none" stroke="${z}" stroke-width="${Math.max(3, R * 0.11)}" filter="url(#glow)"/><circle cx="${x}" cy="${y}" r="${R * 0.52}" fill="#2a2f38" opacity=".85"/></g>`;
    }).join('');
    let band = '';
    if (A.boards > 1) { // couture entre deux plateaux collés : bande de bronze avec rivets
      band = Array.from({ length: A.boards - 1 }, (_, k) => {
        const x = geo.mx + (3 * k + 2.5) * geo.sx, w = Math.max(14, g.sx * 0.16);
        const rivets = Array.from({ length: 7 }, (_, j) => `<circle cx="${x}" cy="${iy + 20 + j * (ih - 40) / 6}" r="3" fill="#2a2210" opacity=".8"/>`).join('');
        return `<rect x="${x - w / 2}" y="${iy}" width="${w}" height="${ih}" fill="url(#${g.frame === 'steel' ? 'steelH' : 'bronzeH'})" opacity=".95"/>${rivets}`;
      }).join('');
    }
    return {
      under: `<image href="${g.img}" x="0" y="0" width="${c.W}" height="${c.H}" preserveAspectRatio="none"/>
<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="10" fill="#05070a" stroke="#000" stroke-width="3"/>
<rect x="${p.x + b * 0.5}" y="${p.y + b * 0.5}" width="${p.w - b}" height="${p.h - b}" rx="6" fill="url(#${g.frame === 'steel' ? 'steelP' : 'bronze'})" stroke="${g.frame === 'steel' ? '#0c1016' : '#2a2210'}" stroke-width="2"/>
<rect x="${ix - i}" y="${iy - i}" width="${iw + 2 * i}" height="${ih + 2 * i}" rx="4" fill="url(#panel)" stroke="#000" stroke-opacity=".6" stroke-width="3"/>${band}`,
      custom: `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<g stroke="#000" stroke-opacity=".45" stroke-width="${rw + 9}" transform="translate(2 5)">${rails}</g>
<g stroke="#5b6574" stroke-width="${rw + 2}">${rails}</g><g stroke="#b7c2d0" stroke-width="${rw - 3}">${rails}</g><g stroke="#f2f6fb" stroke-opacity=".8" stroke-width="${Math.max(2, rw * 0.22)}">${rails}</g></g>${nodes}`
    };
  }

  function buildBoard() {
    A = ARENAS[boards]; geo = geoFor(theme, boards);
    W = geo.W || geo.mx * 2 + geo.sx * (A.cols - 1); H = geo.H || geo.my * 2 + geo.sy * (A.rows - 1);
    svg.style.setProperty('--k', geo.ps);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('aria-label', `Plateau de jeu à ${A.n} points, arène ${THEMES[theme].name}`);
    document.body.dataset.theme = theme;
    const sk = THEMES[theme].build({ W, H, geo, b: boards });
    const mineX = geo.mx - geo.sx * 0.55, mineW = geo.sx * 3.05;
    const extra = boards > 1 ? `${Array.from({ length: boards }, (_, b) => `
<rect x="${mineX + 3 * b * geo.sx}" y="${geo.img ? geo.plate.y + 8 : 10}" width="${mineW}" height="${geo.img ? geo.plate.h - 16 : H - 20}" rx="18" fill="${b > 0 ? '#ffcf5a' : human === 'player1' ? '#4f7bff' : '#e8743b'}" opacity=".1"/>`).join('')}
${geo.img ? '' : Array.from({ length: boards - 1 }, (_, b) => `<line x1="${geo.mx + (3 * b + 2.5) * geo.sx}" y1="14" x2="${geo.mx + (3 * b + 2.5) * geo.sx}" y2="${H - 14}" stroke="#f1ecdf" stroke-opacity=".25" stroke-width="2" stroke-dasharray="3 9" stroke-linecap="round"/>`).join('')}` : '';
    svg.innerHTML = `
<defs>
  <filter id="chalk" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter>
  <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.10 0"/></filter>
  <filter id="glow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <linearGradient id="edge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f7bff"/><stop offset=".5" stop-color="#9aa6c8"/><stop offset="1" stop-color="#e8743b"/></linearGradient>
  <pattern id="mesh" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H22M0 0V22" stroke="#fff" stroke-opacity=".06" stroke-width="2" fill="none"/></pattern>
  <pattern id="stripes" width="${W}" height="${H / 3}" patternUnits="userSpaceOnUse"><rect width="${W}" height="${H / 6}" fill="#0f3f2b"/><rect y="${H / 6}" width="${W}" height="${H / 6}" fill="#134b31"/></pattern>
  <linearGradient id="panel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#143a55"/><stop offset=".3" stop-color="#0b121b"/><stop offset=".7" stop-color="#0b0f16"/><stop offset="1" stop-color="#4a2a12"/></linearGradient>
  <linearGradient id="bronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a7840"/><stop offset=".5" stop-color="#5a4c26"/><stop offset="1" stop-color="#3b3219"/></linearGradient>
  <linearGradient id="bronzeH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a3f20"/><stop offset=".5" stop-color="#9a8648"/><stop offset="1" stop-color="#4a3f20"/></linearGradient>
  <linearGradient id="steelP" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#566174"/><stop offset=".5" stop-color="#2d3542"/><stop offset="1" stop-color="#1a2029"/></linearGradient>
  <linearGradient id="steelH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a313c"/><stop offset=".5" stop-color="#7d8ba0"/><stop offset="1" stop-color="#2a313c"/></linearGradient>
  <radialGradient id="nodeG" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#d8dee8"/><stop offset=".6" stop-color="#7d8794"/><stop offset="1" stop-color="#3a4049"/></radialGradient>
  <clipPath id="medal"><circle r="27"/></clipPath>
</defs>
${sk.under}${extra}
${sk.custom || `<g fill="none" stroke-linecap="round" stroke-linejoin="round" ${sk.lineAttr}>${A.lines.map(l => `<polyline points="${l.map(n => PX(n) + ',' + PY(n)).join(' ')}"/>`).join('')}</g>
<g fill="${sk.dot}">${Array.from({ length: A.n }, (_, n) => `<circle cx="${PX(n)}" cy="${PY(n)}" r="${sk.dotR}"/>`).join('')}</g>`}
<g id="trail"></g><g id="hints"></g><g id="pieces"></g><g id="targets"></g><g id="fx" pointer-events="none"></g><g id="hits"></g>`;
    gT = $('#trail'); gH = $('#hints'); gP = $('#pieces'); gTg = $('#targets'); gFx = $('#fx'); gHit = $('#hits');
    if (v3) D3.setArena({ A, geo, theme, boards, human, classic: rule === 'classic' });
    const hr = Math.min(geo.sx * 0.42, 42 * Math.max(1, geo.ps));
    for (let n = 0; n < A.n; n++) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', PX(n)); c.setAttribute('cy', PY(n)); c.setAttribute('r', hr); c.setAttribute('fill', 'transparent');
      c.addEventListener('click', () => onNode(n));
      gHit.appendChild(c);
    }
  }

  // Symboles provisoires des rôles éveillés, en attendant les images définitives (voir catalog.js).
  const GLYPHS = {
    soldier: '<path d="M-9 -2L0 -10L9 -2M-9 7L0 -1L9 7"/>',
    sniper: '<circle r="7"/><path d="M0 -12V-4M0 4V12M-12 0H-4M4 0H12"/>',
    phantom_assassin: '<path d="M0 -12L7 0L0 12L-7 0ZM0 -6V6"/>'
  };

  // Un jeton : même caillou pour tous. Éveil des pouvoirs = aura + symbole du rôle. Promotion = couronne.
  // En équipe, les jetons de chaque joueur humain portent un anneau : clair pour Toi, doré pour Joueur 2.
  function pieceEl(n, token, pid, cls) {
    const g = document.createElementNS(NS, 'g');
    const power = token.hasSpecialAbilities;
    const awake = power && G.window >= CONFIG.powerFreeWindows; // les pouvoirs agissent après le tout premier coup
    const mine = G.arena > 1 && pid === human ? token.seat + 1 : 0; // 1 = Toi, 2 = Joueur 2
    const info = xmasInfo(CATALOG_BY_TYPE[token.type], token.type), art = power && info && !G.xmas ? info.art : null;
    const queen = QUEEN_TYPES.includes(token.type); // la reine a son image : pas de couronne dessinée, l'anneau garde la couleur du camp
    g.setAttribute('class', `piece ${SIDES[pid].color}${token.isPromoted && !queen ? ' promoted' : ''}${awake ? ' power' : ''}${cls ? ' ' + cls : ''}`);
    const rot = (n * 53) % 360;
    const both = power && token.isPromoted;
    const label = (info || {}).label || '';
    const common = `<circle class="halo" r="36"/>${mine ? `<circle class="mine${mine === 2 ? ' m2' : ''}" r="33"/>` : ''}${awake ? '<circle class="aura" r="33"/>' : ''}`;
    if (art) { // médaillon : l'image du pion dans un anneau à la couleur de l'équipe, endormi puis éveillé
      const crown = token.isPromoted && !queen ? `<path class="crown" transform="translate(0 -29) scale(.5)" d="M-12 8L-14 -7L-5 0L0 -11L5 0L14 -7L12 8Z"/>` : '';
      g.innerHTML = `${common}<circle class="sh2" r="28" cx="2" cy="5"/><g clip-path="url(#medal)"><image href="${awake ? art.med.awake : art.med.base}" x="-28" y="-28" width="56" height="56" preserveAspectRatio="xMidYMid slice"/></g><circle class="ring" r="27"/>${crown}<text class="rolelabel" y="42">${label}</text>`;
    } else {
      const flip = pid === 'player1' && token.type === 'soldier' ? ' rotate(180)' : '';
      const glyph = power ? `<g class="glyph" transform="${both ? 'translate(0 1) scale(.5)' : 'translate(0 -5) scale(.72)'}${flip}">${GLYPHS[token.type] || '<circle r="3"/>'}</g>` : '';
      const crown = token.isPromoted ? `<path class="crown" transform="${both ? 'translate(0 -15) scale(.5)' : ''}" d="M-12 8L-14 -7L-5 0L0 -11L5 0L14 -7L12 8Z"/>` : '';
      const name = power && !(token.isPromoted && !both) ? `<text class="rolelabel" y="${both ? 19 : 18}">${label}</text>` : '';
      const badge = G.badges && !token.isPromoted && token.type !== 'soldier' && info && info.art ? info.art.med.base : null;
      g.innerHTML = `${common}<g transform="translate(2 6) rotate(${rot})"><path class="sh" d="${PEBBLE}"/></g><g transform="rotate(${rot})"><path class="body" d="${PEBBLE}"/></g><ellipse class="hl" cx="-9" cy="-11" rx="10" ry="6" transform="rotate(-30 -9 -11)"/>${glyph}${crown}${name}`;
      if (badge) g.insertAdjacentHTML('beforeend', `<g transform="scale(.66)"><g clip-path="url(#medal)"><image href="${badge}" x="-28" y="-28" width="56" height="56" preserveAspectRatio="xMidYMid slice"/></g><circle class="badgering" r="27"/></g>`);
    }
    g.setAttribute('transform', tf(PX(n), PY(n)));
    return g;
  }

  function drawPieces(skip, dim, movable) {
    els = new Map();
    for (const pid of PLAYER_IDS) {
      for (const t of G.players[pid].tokens) {
        if (t.position === skip) continue;
        const g = pieceEl(t.position, t, pid, (movable.has(t.position) ? 'movable ' : '') + (dim.has(t.position) ? 'dim' : ''));
        gP.appendChild(g);
        els.set(t.position, g);
      }
    }
  }

  const tokenAtNode = n => PLAYER_IDS.map(pid => ({ pid, t: G.players[pid].tokens.find(t => t.position === n) })).find(x => x.t);
  const humanTurn = () => !over && !busy && legal.length > 0;
  const matches = (m, path) => path.every((x, i) => m.path[i] === x);
  const paused = () => !!document.querySelector('.veil:not([hidden])');
  const campName = pid => (team() ? `L’équipe ${SIDES[pid].label}` : SIDES[pid].label);
  // En équipe, tout le camp du joueur (Orange) est humain ; l'autre camp est l'ordinateur.
  const seatName = (camp, s) => (camp === human ? (s === 0 ? 'Toi' : 'Joueur ' + (s + 1)) : 'Ordi ' + (s + 1));

  // Coups que le joueur humain peut jouer maintenant.
  function myLegal() {
    if (over || !G) return [];
    if (team()) return G.turn === human ? legalMoves(G, human) : []; // tous les plateaux de ton équipe, ceux qui n'ont pas encore joué
    return opponent === '2p' || G.turn === human ? legalMoves(G) : [];
  }
  const limitOn = () => clockOn; // chrono facultatif en 1 contre 1 ; jamais en équipe (2 joueurs sur le même téléphone contre l'ordinateur)

  function updateMsg() {
    const m = $('#msg');
    let text = '', warn = false;
    const picked = !over && sel && sel.length === 1 ? tokenAtNode(sel[0]) : null;
    const info = picked && picked.t.hasSpecialAbilities && xmasInfo(CATALOG_BY_TYPE[picked.t.type], picked.t.type);
    if (info) text = `${info.label || info.name} : ${info.hint || info.summary}`;
    else if (over) text = over.winner ? `${SIDES[over.winner].label} gagne` : 'Partie nulle';
    else if (team()) {
      if (G.turn === human) {
        const pend = pendingSeats(G), seatOf = m => G.players[human].tokens.find(t => t.id === m.tokenId).seat;
        const must = [...new Set(legal.filter(m => m.caps.length).map(seatOf))].sort();
        warn = must.length > 0;
        if (!pend.length) text = `${campName(otherPlayer(human))} va jouer…`;
        else if (warn) text = `Prise obligatoire pour ${must.map(s => seatName(human, s)).join(' et ')}`;
        else if (pend.length > 1) text = 'Jouez chacun un pion';
        else text = pend[0] === 0 ? 'À toi : joue un pion de ton plateau' : `${seatName(human, pend[0])} : joue un pion de ton plateau`;
      } else text = `${campName(G.turn)} joue…`;
    } else if (opponent === 'ai' && G.turn !== human) text = 'L’ordinateur réfléchit…';
    else {
      warn = !!(legal.length && legal[0].caps.length);
      const lbl = SIDES[G.turn].label;
      text = `Tour ${/^[AEIOUYÉÈH]/i.test(lbl) ? 'd’' : 'de '}${lbl}` + (warn ? ' : prise obligatoire' : '');
    }
    m.textContent = text;
    m.className = warn ? 'warn' : info ? 'info' : '';
    holdMsg(m);
  }

  // Pastilles des joueurs de l'équipe qui joue : fait / en attente. Orange : Toi et Joueur 2 (humains) ; Bleu : Ordi 1 et Ordi 2.
  function updateSeats() {
    const box = $('#seats');
    box.hidden = !team() || !!over;
    if (box.hidden) return;
    const alive = seatsAlive(G, G.turn);
    box.innerHTML = alive.map(s => {
      const done = G.moved.includes(s), mineCamp = G.turn === human;
      return `<span class="sd ${done ? 'done' : 'pend'}${mineCamp && s === 0 ? ' you' : ''}${mineCamp && s === 1 ? ' p2' : ''}"><i></i>${seatName(G.turn, s)}${done ? ' ✓' : ''}</span>`;
    }).join('');
  }

  function updateClock() {
    const box = $('#clock');
    const show = !over && limitOn() && (team() || humanTurn() || (!busy && opponent === '2p'));
    box.hidden = !show;
    if (!show) return;
    const left = Math.max(0, LIMIT - wt);
    $('#clockBar').style.width = (left / LIMIT * 100) + '%';
    $('#clockT').textContent = Math.ceil(left / 1000) + ' s';
    box.classList.toggle('low', left <= 4000);
  }

  function render() {
    gP.innerHTML = ''; gH.innerHTML = ''; gT.innerHTML = ''; gTg.innerHTML = '';
    const movable = new Set(!sel && humanTurn() ? legal.map(m => m.path[0]) : []);
    const cands = sel ? legal.filter(m => matches(m, sel)) : [];
    const dim = new Set();
    if (sel && cands.length) for (let k = 0; k < sel.length - 1; k++) dim.add(cands[0].caps[k]);
    if (last && !sel) gT.innerHTML = `<polyline class="trail" points="${last.map(n => PX(n) + ',' + PY(n)).join(' ')}"/>`;
    drawPieces(sel ? sel[0] : -1, dim, movable);
    const hints3 = [], targets3 = [];
    if (sel && cands.length) {
      const at = sel[sel.length - 1], src = tokenAtNode(sel[0]);
      const g = pieceEl(sel[0], src.t, src.pid, 'sel');
      g.setAttribute('transform', tf(PX(at), PY(at)));
      gP.appendChild(g);
      const nexts = new Set();
      cands.forEach(m => { if (m.path.length > sel.length) nexts.add(m.path[sel.length]); });
      const p = geo.ps;
      nexts.forEach(n => {
        if (tokenAtNode(n)) { // point occupé : tir ou arrivée sur un jeton adverse, la cible est cerclée au-dessus du jeton
          gTg.insertAdjacentHTML('beforeend', `<circle class="targetring" cx="${PX(n)}" cy="${PY(n)}" r="${34 * p}"/>`);
          targets3.push(n);
        } else {
          gH.insertAdjacentHTML('beforeend', `<circle class="hintring" cx="${PX(n)}" cy="${PY(n)}" r="${31 * p}"/><circle class="hint" cx="${PX(n)}" cy="${PY(n)}" r="${9 * p}"/>`);
          hints3.push(n);
        }
      });
    }
    for (const pid of PLAYER_IDS) {
      $(UI[pid].n).textContent = G.players[pid].tokens.length;
      $(UI[pid].chip).classList.toggle('on', !over && G.turn === pid);
    }
    $('#bUndo').disabled = busy || !hist.length;
    updateMsg(); updateSeats(); updateClock();
    if (v3) D3.update({ G, human, awakeWindow: CONFIG.powerFreeWindows, sel: sel && cands.length ? sel : null, selAt: sel && cands.length ? sel[sel.length - 1] : undefined,
      movable: [...movable], hints: hints3, targets: targets3, dim: [...dim], last: last && !sel ? last : null });
  }

  // 3D plein écran : un message sur plusieurs lignes déborde vers le bas sans repousser le plateau
  function holdMsg(m) { m.style.marginBottom = ''; if (v3 && m.offsetHeight > 37) m.style.marginBottom = (36 - m.offsetHeight) + 'px'; }
  function flash(text) {
    const m = $('#msg');
    m.textContent = text; m.className = 'warn'; holdMsg(m);
    clearTimeout(flashT);
    flashT = setTimeout(updateMsg, 1900);
  }

  // Éclat à l'endroit d'un pion soufflé.
  function puff(pos) {
    if (v3) D3.puff(pos);
    gFx.insertAdjacentHTML('beforeend', `<circle class="puff" cx="${PX(pos)}" cy="${PY(pos)}" r="${30 * geo.ps}"/>`);
    setTimeout(() => { const e = gFx.querySelector('.puff'); if (e) e.remove(); }, 900);
  }

  function showOver() {
    const t = $('#ovTitle');
    t.textContent = over.winner ? `${SIDES[over.winner].label} gagne` : 'Partie nulle';
    t.style.color = over.winner ? `var(--${SIDES[over.winner].color})` : 'var(--chalk)';
    $('#ovWhy').textContent = over.why;
    if (window.__reward) { const g = window.__reward({ gid, winner: over.winner, human, vsAI: opponent === 'ai' || boards > 1, level }); if (g) $('#ovWhy').textContent += ' ' + g; }
    { const t = botLearns(over.winner), w = $('#ovWhy'); if (t) w.textContent += (/[.!]$/.test(w.textContent) ? '' : '.') + t; }
    $('#overlay').hidden = false;
    if (v3 && over.winner) { D3.sound('win'); D3.cheer && D3.cheer(over.winner); }
  }

  // Fiche des pions du mode arène : cartes avec image (touche une carte pour voir l'éveil), puis les rôles sans image.
  const STATUS = { implemented: 'Jouable', 'to-define': 'Règle à définir', planned: 'Prévu' };
  // Cartes des personnages : une page par mode (Spécial ou Hiver), avec le déplacement et le pouvoir de chacun.
  const MOVE_BASE = 'Un pas devant ou de côté, prise par saut.';
  const LAB_CARDS = [
    ['sniper', MOVE_BASE, 'Tir de précision : prend un adversaire à 2 ou 3 points sur une ligne dégagée, sans bouger.'],
    ['phantom_assassin', MOVE_BASE, 'Marche ombrale : traverse les adversaires et prend jusqu’à 2 points. Un allié le bloque.'],
    ['joker', MOVE_BASE, 'Dynamite : lancée sur un adversaire à exactement 2 points, par-dessus ce qui se trouve entre les deux.'],
    ['lasso', MOVE_BASE, 'Deux pistolets : tire sur un ou deux adversaires collés à lui, sans bouger.'],
    ['black_queen', 'Née d’une promotion : toutes les directions, sur toute la ligne.', 'Vole et prend de loin, comme une dame. Chaque prise est un coup de foudre.'],
    ['white_queen', 'Née d’une promotion : toutes les directions, sur toute la ligne.', 'Protège : les alliés collés à elle ne peuvent pas être pris.'],
    ['skater', MOVE_BASE, 'Aucun pouvoir : un look de rue, il se déplace et prend comme le pion de base. Récompense du grade Maître, jamais en vente.'],
    ['grand_maitre', MOVE_BASE, 'Retour arrière : quand un adversaire peut le prendre, il revient sur la case d’où il vient (2 fois par partie, case libre obligatoire). Récompense du grade Grand Maître, jamais en vente.'],
    ['basketteur', MOVE_BASE, 'Tir à 3 points : touche un adversaire à exactement 3 points sur une ligne, par-dessus ce qui se trouve entre les deux, sans bouger. Récompense du grade Légendaire, exclusive.']
  ];
  const XM_CARDS = [
    ['xm-sniper', 'Yéti lance-boules', MOVE_BASE, 'Boule de neige : prend un adversaire à 2 ou 3 points sur une ligne dégagée, sans bouger.'],
    ['xm-lasso', 'Pingouin pistolero', MOVE_BASE, 'Deux pistolets de glace : tire sur un ou deux adversaires collés à lui, sans bouger.'],
    ['xm-assassin', 'Renard furtif', MOVE_BASE, 'Marche furtive : traverse les adversaires et prend jusqu’à 2 points. Un allié le bloque.'],
    ['xm-elf', 'Bonhomme de neige', MOVE_BASE, 'Pas de pouvoir : c’est le pion de base, en trois tenues (bonnet, casquette, casque audio).']
  ];
  const card = (img, alt, name, move, power, extra = '') => `<button class="pc" type="button" ${extra} aria-pressed="false"><span class="pic"><img src="${img}" alt="${alt}" loading="lazy"><i class="st">${extra ? 'Endormi' : ''}</i></span><b>${name}</b><span class="sm"><strong>Déplacement :</strong> ${move}</span><span class="sm"><strong>Pouvoir :</strong> ${power}</span></button>`;
  function showRoles(kind) {
    kind = kind || 'lab';
    const mini = type => `<svg class="piece orange power" viewBox="-32 -32 64 64" width="44" height="44" aria-hidden="true"><path class="body" d="${PEBBLE}"/><g class="glyph" transform="scale(.95)">${GLYPHS[type] || ''}</g></svg>`;
    if (kind === 'noel') {
      $('#roTitle').textContent = 'Les personnages de l’hiver';
      $('#roIntro').textContent = 'Le Yéti, le Pingouin, le Renard et les bonshommes de neige se déplacent comme au Classique. Les trois premiers ont en plus un pouvoir, qui s’éveille après le premier coup. Quand un jeton arrive au bout du plateau, il devient une dame classique.';
      $('#rolesGal').innerHTML = XM_CARDS.map(([img, name, mv, pw]) => card(`art/${img}.webp`, name, name, mv, pw)).join('');
      $('#rolesGal').querySelectorAll('.pc').forEach(b => b.style.cursor = 'default');
      $('#rolesList').innerHTML = '';
    } else {
      $('#roTitle').textContent = 'Les personnages du mode Spécial';
      $('#roIntro').textContent = 'Tous les jetons avancent d’un point ou vont de côté, et prennent en sautant par-dessus un adversaire. Chaque personnage a en plus son pouvoir. Au premier coup ils sont endormis : leurs pouvoirs s’éveillent ensuite. Touche une carte pour voir le personnage éveillé.';
      $('#rolesGal').innerHTML = LAB_CARDS.map(([t, mv, pw]) => { const p = CATALOG_BY_TYPE[t]; return card(p.art.card.base, `${p.name}, endormi`, p.name, mv, pw, `data-t="${t}"`); }).join('');
      $('#rolesGal').querySelectorAll('.pc').forEach(btn => btn.addEventListener('click', () => {
        const p = CATALOG_BY_TYPE[btn.dataset.t], on = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', on);
        const img = btn.querySelector('img');
        img.src = on ? p.art.card.awake : p.art.card.base;
        img.alt = `${p.name}, ${on ? 'éveillé' : 'endormi'}`;
        btn.querySelector('.st').textContent = on ? 'Éveillé' : 'Endormi';
      }));
      $('#rolesList').innerHTML = `<li class="role">${mini('soldier')}<div><b>Soldat</b><span>Le pion de base : un pas devant ou de côté, prise par saut. Pas de pouvoir.</span></div></li>`
        + `<li><h3 style="margin:16px 0 4px">Décor « Village d’hiver »</h3><p style="color:var(--muted);font-size:13px;margin:0 0 6px">Choisis ce décor dans les options du mode Spécial : les personnages d’hiver équipés jouent avec leurs pouvoirs, et un bonhomme de neige prend chaque place libre. Le Yéti est offert, les autres sont à la boutique.</p><div class="gal">${XM_CARDS.slice(0, 3).map(([img, name, mv, pw]) => card(`art/${img}.webp`, name, name, mv, pw)).join('')}</div></li>`;
    }
    $('#roles').hidden = false;
  }

  /* ---------- Fenêtres de jeu ---------- */
  // Début d'une fenêtre : le chrono repart, et chaque joueur piloté par l'ordinateur reçoit une heure de jeu.
  function startWindow() {
    wt = 0; due = {};
    const camp = G.turn;
    for (const s of pendingSeats(G)) {
      const mine = team() ? camp === human : opponent === '2p' || camp === human; // en équipe, tout le camp Orange est humain
      if (mine) continue;
      due[s] = team() ? 1200 + Math.random() * 2300 : 350; // l'ordinateur « réfléchit » 1 à 3,5 s ; les humains n'ont pas de limite en équipe
    }
    winKey = G.window + ':' + G.turn;
  }

  // Souffle un pion du joueur `seat` (temps écoulé ou joueur bloqué).
  function doHuff(seat, why) {
    const camp = G.turn, id = huffTarget(G, seat), tok = id && G.players[camp].tokens.find(t => t.id === id);
    const r = huff(G, seat);
    if (tok) puff(tok.position);
    G = r.state; keys.push(positionKey(G)); sel = null; last = null;
    const who = team() && camp === human ? (seat === 0 ? 'Ton pion' : `Le pion de ${seatName(camp, seat)}`) : `Un pion ${SIDES[camp].label.toLowerCase()}`;
    flash(`${why} : ${who} est soufflé`);
  }

  // Après chaque changement d'état : fin de partie, joueurs bloqués, nouvelle fenêtre, coups possibles.
  function afterState() {
    let guard = 0;
    over = gameResult(G, keys);
    while (!over && guard++ < 40) {
      const b = blockedSeats(G);
      if (!b.length) break;
      doHuff(b[0], 'Joueur bloqué');
      over = gameResult(G, keys);
    }
    if (!over && winKey !== G.window + ':' + G.turn) startWindow();
    legal = myLegal();
    if (sel && !legal.some(m => matches(m, sel))) sel = null;
  }

  /* ---------- Le cerveau du niveau Fort ----------
     Il réfléchit dans ia-worker.js (à défaut, ici même et plus vite) et garde sa mémoire sur le téléphone (clé « dama-ia »). */
  let brain = newMemory(), worker = null, asked = 0, waiting = null, played = [];
  try { const b = JSON.parse(localStorage.getItem('dama-ia') || 'null'); if (b && b.v === 1) brain = { ...brain, ...b }; } catch (e) { /* mémoire illisible : on repart de zéro */ }
  const saveBrain = () => { try { localStorage.setItem('dama-ia', JSON.stringify(brain)); } catch (e) { /* stockage plein ou indisponible */ } };
  const vsFort = () => level === 'fort' && (opponent === 'ai' || boards > 1);
  try {
    worker = new Worker('ia-worker.js');
    worker.onerror = () => { worker = null; if (waiting) waiting.now(); };
    worker.onmessage = e => {
      const d = e.data;
      if (d.kind === 'study') { brain.l = d.l; brain.b = d.b; saveBrain(); return; }
      if (waiting && waiting.id === d.id) waiting.done(d.m);
    };
  } catch (e) { worker = null; }
  function askBot(seat, cb) {
    if (level !== 'fort') { cb(chooseLevelMove(G, level, seat, keys)); return; }
    const state = G, id = ++asked;
    const done = m => { if (!waiting || waiting.id !== id) return; clearTimeout(waiting.t); waiting = null; if (G === state && !over) cb(m); };
    const now = () => done(chooseStrongMove(state, seat, keys, brain, { ms: 160 }));
    waiting = { id, done, now, t: setTimeout(now, 4000) }; // sans réponse au bout de 4 s, il joue ici
    if (worker) worker.postMessage({ kind: 'move', id, state, seat, keys, mem: brain }); else now();
  }
  // Chaque coup d'une partie contre Fort est noté : les habitudes du joueur d'un côté, les coups du bot de l'autre.
  function noteMove(s, m) {
    if (!vsFort()) return;
    const seat = s.players[s.turn].tokens.find(t => t.id === m.tokenId).seat;
    played.push({ s, m, seat, bot: s.turn !== human, sig: moveSig(m) });
  }
  function botLearns(winner) {
    if (!vsFort() || !winner || !played.length) return '';
    for (const p of played) if (!p.bot) rememberMove(brain, p.s, p.m);
    const mine = played.filter(p => p.bot).map(({ s, seat, sig }) => ({ s, seat, sig })), lost = winner === human;
    const r = learnGame(brain, boards, played.filter(p => p.bot).map(p => quickKey(applyMove(p.s, p.m))), lost);
    if (!lost) keepLine(brain, mine); else if (worker) worker.postMessage({ kind: 'study', id: ++asked, mem: brain, played: mine });
    played = []; saveBrain();
    if (r.now > r.before) return ` Le bot a retenu ta partie : il passe au cran ${r.now} sur ${FORT_MAX}.`;
    if (r.now < r.before) return ` Le bot redescend au cran ${r.now} sur ${FORT_MAX}.`;
    return lost ? ` Le bot est à son maximum : cran ${FORT_MAX}. Respect !` : ` Bot au cran ${r.now} sur ${FORT_MAX}.`;
  }

  function tick() {
    if (!G || over || busy || waiting || paused() || (v3 && D3.introBusy())) return; // le chrono et l'ordinateur attendent que la caméra soit posée
    wt += TICK;
    for (const s of Object.keys(due)) {
      if (wt >= due[s]) {
        delete due[s];
        const seat = +s;
        if (!pendingSeats(G).includes(seat)) continue;
        askBot(seat, m => { if (m) play(m); else { doHuff(seat, 'Joueur bloqué'); afterState(); render(); } });
        return;
      }
    }
    if (limitOn() && wt >= LIMIT) {
      const humanCamp = team() ? G.turn === human : opponent === '2p' || G.turn === human;
      if (humanCamp || team()) {
        const camp = G.turn;
        for (const seat of pendingSeats(G).slice()) {
          if (G.turn !== camp) break;
          doHuff(seat, 'Temps écoulé');
        }
        afterState(); render();
        if (over) showOver();
        return;
      }
    }
    updateClock();
  }

  // Choix des personnages de la ligne 1 (la ligne 2 reste trois fantassins)
  const PICKS = ['sniper', 'phantom_assassin', 'joker', 'lasso', 'skater', 'grand_maitre', 'basketteur'], CREW_DEFAULT = ['sniper', 'phantom_assassin', 'joker'];
  // Récompenses de grade : elles ne se choisissent qu'une fois débloquées (jamais en vente).
  const REWARD_GRADE = { skater: ['Maître', '3 600'], grand_maitre: ['Grand Maître', '5 500'], basketteur: ['Légendaire', '8 000'] };
  const unlocked = t => !REWARD_GRADE[t] || !!(window.__shop && window.__shop.unlocked && window.__shop.unlocked(t));
  let crew = { player1: CREW_DEFAULT.slice(), player2: CREW_DEFAULT.slice() };
  try { const s = JSON.parse(localStorage.getItem('dama-crew') || 'null'); if (s) for (const k of ['player1', 'player2']) if (Array.isArray(s[k]) && s[k].length === 3 && s[k].every(t => PICKS.includes(t))) crew[k] = s[k]; } catch (e) { /* stockage indisponible */ }
  let userView = true; // vue choisie pour le Classique (les autres modes sont toujours en 3D)
  let crewSet = false; // Classique : galets simples tant que tu n'as pas composé ton équipe
  try { crewSet = !!(JSON.parse(localStorage.getItem('dama-crew') || 'null') || {}).set; } catch (e) { /* idem */ }
  const crewLoad = pid => [...crew[pid].map(t => unlocked(t) ? t : 'soldier'), 'soldier', 'soldier', 'soldier'];
  const crewSave = () => { try { localStorage.setItem('dama-crew', JSON.stringify({ ...crew, set: crewSet })); } catch (e) { /* ignoré */ } };
  function showCrew() {
    $('#tmGo').hidden = false;
    const camps = [['player2', 'Orange (en bas)'], ['player1', 'Bleu (en haut)']], cols = ['Gauche', 'Milieu', 'Droite'];
    $('#tmBody').innerHTML = camps.map(([pid, name]) => `<h3>${name}</h3>` + cols.map((c, s) => `<div class="slot"><span>${c}</span><div class="opts4">${PICKS.map(t => {
      const p = CATALOG_BY_TYPE[t];
      const lock = !unlocked(t);
      return `<button class="ch" type="button" data-pid="${pid}" data-s="${s}" data-t="${t}" aria-pressed="${!lock && crew[pid][s] === t}"${lock ? ' disabled title="Récompense du grade ${REWARD_GRADE[t][0]} (${REWARD_GRADE[t][1]} points)"' : ''}><img src="art/${t}-base-med.webp" alt="" loading="lazy"${lock ? ' style="filter:grayscale(1) brightness(.45)"' : ''}>${lock ? '🔒 ' : ''}${p.label || p.name}</button>`;
    }).join('')}</div></div>`).join('')).join('');
    $('#tmNote').textContent = 'Compose ton équipe : choisis les 3 personnages de ta ligne 1, au fond de ton camp. La ligne 2 est formée de 3 soldats.';
    $('#tmPlain').hidden = true;
    if (rule === 'arena') $('#tmNote').textContent = 'En Arène, les personnages sont un costume : les règles restent celles du Classique. Choisis les 3 de ta ligne 1 ; la ligne 2 est formée de 3 soldats.';
    $('#tmBody').querySelectorAll('.ch').forEach(b => b.addEventListener('click', () => {
      crew[b.dataset.pid][+b.dataset.s] = b.dataset.t;
      $('#tmBody').querySelectorAll(`.ch[data-pid="${b.dataset.pid}"][data-s="${b.dataset.s}"]`).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    }));
    $('#team').hidden = false;
  }
  // Hiver : les mêmes pouvoirs, habillés pour la neige (noms internes d'origine : xmas, noel, xm-…)
  const XM_INFO = {
    soldier: ['Bonhomme de neige', 'un pas, prise par saut'],
    sniper: ['Yéti lance-boules', 'lance une boule de neige sur un adverse à 2 ou 3 points, sans bouger (cible cerclée en rouge)'],
    lasso: ['Pingouin pistolero', 'tire avec ses pistolets de glace sur un ou deux adverses collés à lui, sans bouger'],
    phantom_assassin: ['Renard furtif', 'se glisse à travers les adverses et prend jusqu’à 2 points']
  };
  const xmasInfo = (info, type) => (G && G.xmas && XM_INFO[type]) ? { ...info, label: XM_INFO[type][0], name: XM_INFO[type][0], hint: XM_INFO[type][1] } : info;
  let gid = 0, seen3 = '';
  function newGame() {
    gid++;
    const decor = rule === 'arena' || rule === 'lab'; // Arène et Spécial ont les décors ; Hiver a le sien
    // Hiver = Classique dans la neige, sans pouvoirs. Les personnages d'hiver à pouvoirs jouent en Spécial, décor « Village d'hiver ».
    const xmPlain = rule === 'noel', veg = rule === 'marche', xm = rule === 'lab' && $('#selTheme').value === 'noel';
    $('#bRoles').hidden = rule !== 'lab';
    $('#bTeam').hidden = (rule !== 'lab' && rule !== 'arena') || xm;
    $('#bView').hidden = !(can3d && rule === 'classic');
    if (can3d && v3 !== (rule === 'classic' ? userView : true)) setView(rule === 'classic' ? userView : true, false);
    $('#themeWrap').hidden = !decor;
    $('#modeTag').hidden = rule !== 'lab' && !xmPlain && !veg;
    $('#modeTag').textContent = veg ? 'Marché' : xmPlain ? 'Hiver' : 'Spécial'; // étiquette courte : les pastilles de score ont besoin de la place
    theme = veg ? 'marche' : xmPlain || xm ? 'noel' : decor && !(rule === 'arena' && $('#selTheme').value === 'noel') ? $('#selTheme').value : 'trottoir';
    boards = +$('#selFmt').value;
    if (boards > 1) { opponent = 'ai'; $('#selMode').value = 'ai'; }
    $('#selMode').disabled = boards > 1;
    $('#clockWrap').hidden = boards > 1;
    clockOn = boards === 1 && $('#selClock').value === '1';
    // La couleur de la reine fait le camp : reine blanche = en haut (Bleu), reine noire = en bas (Orange).
    // Contre l'ordinateur (et en équipe), tu choisis ta reine, donc ton camp ; l'ordinateur prend l'autre.
    const solo = rule === 'lab' && !xm && (opponent === 'ai' || boards > 1);
    $('#queenWrap').hidden = !solo;
    human = solo && $('#selQ2').value === 'white_queen' ? 'player1' : 'player2';
    buildBoard();
    { const scene3 = [rule, theme, boards].join(); if (v3) D3.intro(scene3 === seen3); seen3 = scene3; } // le décor d'abord, puis la caméra descend sur le plateau (plus court pour une revanche)
    // les personnages d'hiver équipés dans la collection jouent ; sinon un bonhomme de neige prend la place (par défaut : le Yéti offert)
    let eq; try { eq = JSON.parse(localStorage.getItem('dama-equip')); } catch (e) { eq = null; }
    if (!Array.isArray(eq)) eq = ['xm-sniper'];
    const XM_LOAD = [['xm-sniper', 'sniper'], ['xm-lasso', 'lasso'], ['xm-assassin', 'phantom_assassin']].map(([id, t]) => eq.includes(id) ? t : 'soldier').concat(['soldier', 'soldier', 'soldier']);
    const loads = xm ? { player1: XM_LOAD, player2: XM_LOAD } : { player1: crewLoad('player1'), player2: crewLoad('player2') };
    if (xm) G = { ...createLabState(boards, { player1: 'black_queen', player2: 'black_queen' }, loads), xmas: true }; // Hiver : dame classique pour les deux camps
    else if (rule === 'lab') G = createLabState(boards, {}, loads);
    else if (xmPlain) { // règles du Classique, six bonshommes de neige par camp, aucun pouvoir
      const snowmen = Array(6).fill('soldier');
      G = { ...createState('classic', { boards, loadouts: { player1: snowmen, player2: snowmen } }), skins: true, xmas: true };
    }
    else if (veg) { // règles du Classique, des légumes à la place des pions
      const crops = Array(6).fill('soldier');
      G = { ...createState('classic', { boards, loadouts: { player1: crops, player2: crops } }), skins: true, veg: true };
    }
    else if (rule === 'arena') G = { ...createState('classic', { boards, loadouts: loads }), skins: true }; // règles du Classique, pions en personnages
    else G = createState('classic', { boards });
    if ($('#selBack').value === '0') G = { ...G, noBack: true };
    waiting = null; played = [];
    // Fort : le perdant commence la partie suivante (celui qui commence a un avantage)
    const botFirst = vsFort() && brain.last[boards] === 'perdu';
    if (vsFort()) G = { ...G, turn: botFirst ? otherPlayer(human) : human };
    keys = [positionKey(G)];
    hist = []; sel = null; last = null; busy = false; over = null; winKey = '';
    $('#overlay').hidden = true;
    $('#bUndo').hidden = boards > 1 || clockOn;
    setLabels();
    afterState();
    render();
    if (xmPlain) flash(opponent === 'ai' || boards > 1 ? 'Hiver : tu joues les Orange, en bas' : 'Orange : en bas · Bleu : en haut');
    else if (veg) flash(opponent === 'ai' || boards > 1 ? 'Marché : à toi la tomate, la patate et la carotte, en bas' : 'Orange : en bas · Bleu : en haut');
    else if (xm) flash(opponent === 'ai' || boards > 1 ? 'Village d’hiver : tu joues les Orange, en bas' : 'Orange : en bas · Bleu : en haut');
    else if (rule === 'lab') {
      flash(solo ? (human === 'player1' ? 'Reine blanche : tu joues en haut (Bleu)' : 'Reine noire : tu joues en bas (Orange)') : 'Orange : reine noire, en bas · Bleu : reine blanche, en haut');
    }
    if (vsFort()) flash(`Fort, cran ${rankOf(brain, boards)} sur ${FORT_MAX} · ${botFirst ? 'le bot commence' : 'tu commences'}`);
  }

  /* ---------- Effets de prise ----------
     Reine : coup de foudre sur chaque victime (violet pour la noire, doré pour la blanche).
     Joker : avance en zigzag, s'arrête devant sa victime et sort une épée de pirate. */
  const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const R = (lo, hi) => lo + Math.random() * (hi - lo);
  const isQueen = t => QUEEN_TYPES.includes(t);
  const ease = u => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
  function tween(ms, f, cb) {
    if (ms <= 0) { f(1); cb(); return; }
    const t0 = performance.now();
    const step = t => {
      const u = Math.min(1, (t - t0) / ms);
      f(u);
      if (u < 1) requestAnimationFrame(step); else cb();
    };
    requestAnimationFrame(step);
  }
  function boltPoints(x0, y0, x1, y1, amp) {
    const n = 8, dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len, out = [[x0, y0]];
    for (let i = 1; i < n; i++) {
      const t = i / n, off = R(-1, 1) * amp * Math.sin(Math.PI * t) ** 0.6;
      out.push([x0 + dx * t + nx * off, y0 + dy * t + ny * off]);
    }
    out.push([x1, y1]);
    return out.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  }
  // Un éclair qui scintille quatre fois, avec un flash à l'impact.
  function bolt(kind, x0, y0, x1, y1) {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', `bolt ${kind}`);
    gFx.appendChild(g);
    let n = 0;
    const draw = () => {
      const pts = boltPoints(x0, y0, x1, y1, 20 * geo.ps);
      g.innerHTML = `<polyline class="bg" points="${pts}"/><polyline class="bc" points="${pts}"/>`;
    };
    draw();
    const iv = setInterval(() => { if (++n >= 4) { clearInterval(iv); g.remove(); } else draw(); }, 70);
  }
  function shake() {
    if (reduced()) return;
    svg.classList.remove('shake'); void svg.getBoundingClientRect(); svg.classList.add('shake');
    setTimeout(() => svg.classList.remove('shake'), 420);
  }
  // Foudre de la reine : du ciel sur la victime, et un arc de la reine à la victime.
  function strike(type, qx, qy, vx, vy, victimEl) {
    const kind = type === 'white_queen' ? 'w' : 'b';
    bolt(kind, vx + R(-24, 24) * geo.ps, 0, vx, vy);
    bolt(kind, qx, qy, vx, vy);
    gFx.insertAdjacentHTML('beforeend', `<circle class="zapflash ${kind === 'w' ? 'w' : ''}" cx="${vx}" cy="${vy}" r="${34 * geo.ps}"/>`);
    setTimeout(() => { const f = gFx.querySelector('.zapflash'); if (f) f.remove(); }, 600);
    if (victimEl) victimEl.classList.add('zap');
    shake();
  }
  // Promotion : un éclair frappe le point d'arrivée, la reine apparaît.
  function promoFx(pos, type) {
    if (reduced()) return;
    const x = PX(pos), y = PY(pos), kind = type === 'white_queen' ? 'w' : 'b';
    bolt(kind, x, 0, x, y);
    gFx.insertAdjacentHTML('beforeend', `<circle class="zapflash ${kind === 'w' ? 'w' : ''}" cx="${x}" cy="${y}" r="${44 * geo.ps}"/>`);
    setTimeout(() => { const f = gFx.querySelector('.zapflash'); if (f) f.remove(); }, 650);
    shake();
  }
  // Épée de pirate : le sabre se lève, fend l'air vers la victime, un trait blanc la traverse.
  function sword(sx, sy, vx, vy, victimEl, cb) {
    const ps = geo.ps, ang = Math.atan2(vy - sy, vx - sx) * 180 / Math.PI + 90;
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'sword');
    g.innerHTML = `<rect class="grip" x="-3" y="-2" width="6" height="14" rx="2"/>
<path class="blade" d="M-3.6 -5C-8 -24 -4 -44 10 -58C9 -42 7.6 -24 3.6 -5Z"/>
<path class="edge" d="M-0.6 -9C-3.4 -26 -1.4 -42 6.4 -53"/>
<path class="gold" d="M-11 -5Q0 -12 11 -5L8 0Q0 -6 -8 0Z"/>
<path class="bow" d="M8 0Q13 9 0 12"/>
<circle class="gold" cx="0" cy="13" r="3.2"/>`;
    gFx.appendChild(g);
    const ox = sx + Math.cos((ang - 90) * Math.PI / 180) * 18 * ps, oy = sy + Math.sin((ang - 90) * Math.PI / 180) * 18 * ps;
    let hit = false;
    const place = a => g.setAttribute('transform', `translate(${ox.toFixed(1)} ${oy.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${ps * 1.2})`);
    const SW = reduced() ? 0 : 340;
    tween(SW, u => {
      const e = 1 - Math.pow(1 - u, 3);
      place(ang - 95 + 135 * e);
      if (!hit && u >= 0.62) {
        hit = true;
        const ux = (vx - sx), uy = (vy - sy), L = Math.hypot(ux, uy) || 1, nx = -uy / L, ny = ux / L, r = 30 * ps;
        const x1 = vx - nx * r - ux / L * 6 * ps, y1 = vy - ny * r - uy / L * 6 * ps, x2 = vx + nx * r + ux / L * 6 * ps, y2 = vy + ny * r + uy / L * 6 * ps;
        gFx.insertAdjacentHTML('beforeend', `<path class="slash" pathLength="1" d="M${x1.toFixed(1)} ${y1.toFixed(1)}Q${(vx - ux / L * 14 * ps).toFixed(1)} ${(vy - uy / L * 14 * ps).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"/><circle class="spark" cx="${vx}" cy="${vy}" r="${12 * ps}"/>`);
        setTimeout(() => gFx.querySelectorAll('.slash,.spark').forEach(e => e.remove()), 600);
        if (victimEl) victimEl.classList.add('fade');
      }
    }, () => {
      if (victimEl) victimEl.classList.add('fade');
      setTimeout(() => { g.remove(); cb(); }, reduced() ? 0 : 160);
    });
  }

  // Dynamite du Joker : un bâton rouge décrit une cloche jusqu'à la cible, boum, la cible disparaît.
  function dynamite(x0, y0, x1, y1, victimEl, cb) {
    const ps = geo.ps, dist = Math.hypot(x1 - x0, y1 - y0), lift = dist * 0.55 + 20 * ps;
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = `<g transform="scale(${ps * 1.1})"><rect x="-9" y="-5" width="6" height="22" rx="2" fill="#d6382c" stroke="#5a0f0a" stroke-width="1.2" transform="rotate(-12)"/><rect x="-3" y="-6" width="6" height="22" rx="2" fill="#e5483a" stroke="#5a0f0a" stroke-width="1.2"/><rect x="3" y="-5" width="6" height="22" rx="2" fill="#c42f24" stroke="#5a0f0a" stroke-width="1.2" transform="rotate(12)"/><rect x="-10" y="4" width="20" height="5" rx="1.5" fill="#f1e2b0" stroke="#5a4410" stroke-width="1"/><path d="M0 -6Q4 -14 -1 -19" fill="none" stroke="#3a2a12" stroke-width="1.8" stroke-linecap="round"/><circle class="fuse" cx="-1" cy="-20" r="3.4" fill="#ffd45a"/></g>`;
    gFx.appendChild(g);
    const fuse = g.querySelector('.fuse'), TH = reduced() ? 0 : 560;
    tween(TH, u => {
      const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - lift * Math.sin(Math.PI * u);
      g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(u * 540).toFixed(0)})`);
      fuse.setAttribute('r', (2.6 + Math.random() * 2.4).toFixed(1));
    }, () => {
      g.remove();
      gFx.insertAdjacentHTML('beforeend', `<g class="boom"><circle class="core" cx="${x1}" cy="${y1}" r="${40 * ps}"/><circle class="ring" cx="${x1}" cy="${y1}" r="${44 * ps}"/></g>`);
      const sparks = Array.from({ length: 10 }, (_, i) => {
        const c = document.createElementNS(NS, 'circle'), a = i / 10 * Math.PI * 2 + R(-0.2, 0.2);
        c.setAttribute('r', (3 * ps).toFixed(1)); c.setAttribute('fill', i % 2 ? '#ffd45a' : '#ff7a2a'); c.setAttribute('class', 'spark2');
        gFx.appendChild(c); return { c, a, d: R(34, 62) * ps };
      });
      tween(reduced() ? 0 : 420, u => sparks.forEach(sp => { sp.c.setAttribute('cx', (x1 + Math.cos(sp.a) * sp.d * u).toFixed(1)); sp.c.setAttribute('cy', (y1 + Math.sin(sp.a) * sp.d * u).toFixed(1)); sp.c.setAttribute('opacity', (1 - u).toFixed(2)); }),
        () => { sparks.forEach(sp => sp.c.remove()); const b = gFx.querySelector('.boom'); if (b) b.remove(); });
      if (victimEl) victimEl.classList.add('zap');
      shake();
      setTimeout(cb, reduced() ? 0 : 380);
    });
  }
  // Deux pistolets : deux balles, une par pistolet. Une cible : les deux la visent ; deux cibles : une balle chacune.
  function pistols(x0, y0, targets, victims, cb) {
    const ps = geo.ps, shots = targets.length === 1 ? [targets[0], targets[0]] : targets;
    let landed = 0;
    shots.forEach((t, i) => {
      const side = i === 0 ? -1 : 1, sx = x0 + side * 13 * ps, sy = y0 - 4 * ps;
      setTimeout(() => {
        gFx.insertAdjacentHTML('beforeend', `<circle class="muzzle" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${9 * ps}"/>`);
        const line = document.createElementNS(NS, 'line');
        line.setAttribute('class', 'bullet'); gFx.appendChild(line);
        const tx = PX(t), ty = PY(t);
        tween(reduced() ? 0 : 170, u => {
          const a = Math.max(0, u - 0.3), b = u;
          line.setAttribute('x1', (sx + (tx - sx) * a).toFixed(1)); line.setAttribute('y1', (sy + (ty - sy) * a).toFixed(1));
          line.setAttribute('x2', (sx + (tx - sx) * b).toFixed(1)); line.setAttribute('y2', (sy + (ty - sy) * b).toFixed(1));
        }, () => {
          line.remove();
          gFx.insertAdjacentHTML('beforeend', `<circle class="zapflash w" cx="${tx}" cy="${ty}" r="${22 * ps}"/>`);
          setTimeout(() => { const f = gFx.querySelector('.zapflash'); if (f) f.remove(); }, 520);
          if (victims.get(t)) victims.get(t).classList.add(i >= 1 || shots.length === 2 ? 'fade' : 'zap');
          if (++landed === shots.length) setTimeout(cb, reduced() ? 0 : 160);
        });
        setTimeout(() => { const mz = gFx.querySelector('.muzzle'); if (mz) mz.remove(); }, 260);
      }, reduced() ? 0 : i * 130);
    });
  }

  function animate(m, done) {
    if (v3) { D3.animate(m, G, done); return; }
    const from = m.path[0], src = tokenAtNode(from);
    let finished = false;
    const fin = () => { if (!finished) { finished = true; done(); } };
    const reduce = reduced();
    gP.innerHTML = ''; gH.innerHTML = ''; gT.innerHTML = ''; gTg.innerHTML = '';
    if (m.shot && m.lob) { // dynamite du Joker : il reste en place
      drawPieces(-1, new Set(), new Set());
      const to = m.path[1];
      dynamite(PX(from), PY(from), PX(to), PY(to), els.get(to), fin);
      setTimeout(fin, 1800);
      return;
    }
    if (m.shot && m.twin) { // deux pistolets du Cowboy
      drawPieces(-1, new Set(), new Set());
      const vs = new Map(m.caps.map(c => [c, els.get(c)]));
      pistols(PX(from), PY(from), m.path.slice(1), vs, fin);
      setTimeout(fin, 1800);
      return;
    }
    if (m.shot) { // tir : le tireur reste en place, un trait part vers la cible
      drawPieces(-1, new Set(), new Set());
      const to = m.path[1];
      gTg.innerHTML = `<line class="shot" x1="${PX(from)}" y1="${PY(from)}" x2="${PX(to)}" y2="${PY(to)}"/>`;
      setTimeout(() => { if (els.get(to)) els.get(to).classList.add('fade'); }, reduce ? 0 : 200);
      setTimeout(fin, reduce ? 0 : 520);
      return;
    }
    drawPieces(from, new Set(), new Set());
    const mover = pieceEl(from, src.t, src.pid, '');
    gP.appendChild(mover);
    const type = src.t.type, queen = isQueen(type) && src.t.hasSpecialAbilities, joker = type === 'joker';
    const SEG = reduce ? 0 : 240, STRIKE = reduce ? 0 : 320, SWORD = reduce ? 0 : 560;
    const pts = m.path.map(n => [PX(n), PY(n)]);
    const at = (x, y, r = 0) => mover.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${geo.ps})`);
    // Déplacement d'un point à un autre ; le Joker zigzague, gauche puis droite, au lieu de marcher droit.
    function glide(x0, y0, x1, y1, zig, cb) {
      const dx = x1 - x0, dy = y1 - y0, dist = Math.hypot(dx, dy) || 1, nx = -dy / dist, ny = dx / dist;
      const waves = zig ? Math.max(1, Math.round(dist / (geo.sx * 0.5))) : 0, amp = 13 * geo.ps;
      tween(zig && !reduce ? SEG * 1.5 : SEG, u => {
        const e = ease(u), off = zig ? amp * Math.sin(2 * Math.PI * waves * u) : 0, tilt = zig ? 13 * Math.cos(2 * Math.PI * waves * u) * Math.sin(Math.PI * u) : 0;
        at(x0 + dx * e + nx * off, y0 + dy * e + ny * off, tilt);
      }, cb);
    }
    let k = 0;
    const extra = (queen ? STRIKE : joker ? SWORD + SEG : 0) * m.caps.length;
    setTimeout(fin, (pts.length - 1) * (SEG * 1.5 + 120) + 700 + extra);
    function seg() {
      if (k >= pts.length - 1) { fin(); return; }
      const [x0, y0] = pts[k], [x1, y1] = pts[k + 1], cap = m.caps[k], victim = cap !== undefined ? els.get(cap) : null;
      const next = () => { k++; setTimeout(seg, SEG ? 70 : 0); };
      if (queen && cap !== undefined) { // la foudre frappe d'abord, puis la reine passe
        strike(type, x0, y0, PX(cap), PY(cap), victim);
        setTimeout(() => glide(x0, y0, x1, y1, false, next), STRIKE);
      } else if (joker && cap !== undefined) { // zigzag jusqu'en face de la victime, coup d'épée, puis on passe
        const vx = PX(cap), vy = PY(cap), sx = x0 + (vx - x0) * 0.6, sy = y0 + (vy - y0) * 0.6;
        glide(x0, y0, sx, sy, true, () => sword(sx, sy, vx, vy, victim, () => glide(sx, sy, x1, y1, true, next)));
      } else {
        glide(x0, y0, x1, y1, joker, () => { if (victim) victim.classList.add('fade'); next(); });
      }
    }
    at(pts[0][0], pts[0][1]);
    seg();
  }

  // Retour arrière du Grand Maître : flèches de rembobinage sur les côtés de l'écran
  let rwT = 0;
  function rewindFx() {
    const e = $('#rwFx'); if (!e) return;
    e.classList.remove('on'); void e.offsetWidth; e.classList.add('on');
    clearTimeout(rwT); rwT = setTimeout(() => e.classList.remove('on'), reduced() ? 1300 : 1400);
  }
  function play(m) {
    busy = true; sel = null; legal = [];
    const before = { state: G, keys: keys.slice(), last };
    render();
    if (m.rewind) { rewindFx(); flash(`${SIDES[G.turn].label} : retour arrière !`); }
    animate(m, () => {
      if (!(team() || clockOn)) hist.push(before);
      const pid = G.turn, was = G.players[pid].tokens.find(t => t.id === m.tokenId);
      noteMove(G, m);
      G = applyMove(G, m);
      const now = G.players[pid].tokens.find(t => t.id === m.tokenId);
      keys.push(positionKey(G));
      last = m.path; busy = false;
      afterState(); render();
      if (G.skins && was && now && !was.isPromoted && now.isPromoted) { // Arène : la dame prend l'apparence de la reine du camp
        const qt = G.queens[pid];
        if (v3) D3.promote(now.position, qt); else promoFx(now.position, qt);
        flash(`${SIDES[pid].label} : promotion, dame !`);
      } else if (was && now && !isQueen(was.type) && isQueen(now.type)) { // Spécial : arrivé au bout, devient la reine du camp
        if (v3) D3.promote(now.position, now.type); else promoFx(now.position, now.type);
        flash(`${SIDES[pid].label} : promotion, ${CATALOG_BY_TYPE[now.type].name} !`);
      }
      if (over) showOver();
    });
  }

  function onNode(n) {
    if (!humanTurn()) return;
    const here = tokenAtNode(n);
    const own = !!here && legal.some(m => m.path[0] === n);
    const mineTok = !!here && here.pid === G.turn; // en équipe, toute l'équipe Orange est humaine : on n'arrive ici que pendant son tour
    if (!sel) {
      if (own) { sel = [n]; render(); if (legal.some(m => m.rewind && m.path[0] === n)) flash('Menacé ! Touche la case d’où il vient : retour arrière'); }
      else if (mineTok && team()) {
        const seat = here.t.seat;
        if (G.moved.includes(seat)) flash(seat === 0 ? 'Tu as déjà joué ce tour' : `${seatName(human, seat)} a déjà joué ce tour`);
        else flash(legalMoves(G, G.turn, seat).some(m => m.caps.length) ? 'Prise obligatoire : joue un autre jeton de ce plateau' : 'Ce jeton est bloqué');
      }
      else if (mineTok) flash(legal[0].caps.length ? 'Tu dois prendre avec un autre jeton' : 'Ce jeton est bloqué');
      return;
    }
    const cands = legal.filter(m => matches(m, sel));
    if (cands.some(m => m.path[sel.length] === n)) {
      sel.push(n);
      const full = legal.find(m => m.path.length === sel.length && matches(m, sel));
      if (full) play(full); else render();
    } else if (sel.length === 1) {
      sel = own && n !== sel[0] ? [n] : null;
      render();
    } else flash('Continue ta prise');
  }

  function undo() {
    if (busy || !hist.length) return;
    let s;
    do { s = hist.pop(); } while (opponent === 'ai' && s.state.turn !== human && hist.length);
    G = s.state; keys = s.keys; last = s.last; sel = null; over = null; winKey = '';
    waiting = null; played = played.filter(p => p.s.window < G.window);
    $('#overlay').hidden = true;
    afterState(); render();
  }

  function setLabels() {
    const t = boards > 1;
    const ai = otherPlayer(human);
    if (t) { $(UI[human].sub).textContent = `${boards} joueurs`; $(UI[ai].sub).textContent = `${boards} ordis`; }
    else if (opponent === 'ai') { $(UI[human].sub).textContent = 'Toi'; $(UI[ai].sub).textContent = 'Ordi'; }
    else { $(UI.player2.sub).textContent = 'Joueur 2'; $(UI.player1.sub).textContent = 'Joueur 1'; }
    $('#lvlWrap').hidden = opponent !== 'ai';
  }

  // Vue 3D / 2D : la 3D est la vue par défaut quand l'appareil sait faire du WebGL ; le choix est mémorisé.
  function setView(on, save = true) {
    v3 = !!on && !!D3 && D3.isReady();
    if (save) userView = v3;
    document.body.classList.toggle('v3', v3);
    if (D3 && D3.isReady()) D3.setActive(v3);
    $('#bView').textContent = v3 ? 'Vue 2D' : 'Vue 3D';
    $('#bSnd').hidden = !v3;
    if (save) try { localStorage.setItem('dames-vue', v3 ? '3d' : '2d'); } catch (e) { /* mémoire indisponible : sans importance */ }
    if (G) { buildBoard(); render(); }
  }
  let pref = '3d';
  try { pref = localStorage.getItem('dames-vue') || '3d'; } catch (e) { /* idem */ }
  userView = pref !== '2d';
  const can3d = !!D3 && D3.supported() && D3.init($('#stage3d'), { onNode: n => onNode(n), safe: $('#stage3d').parentElement });
  $('#bView').addEventListener('click', () => setView(!v3));
  // réglages propres à la 3D : son, qualité graphique
  const showSnd = () => { $('#bSnd').textContent = D3.isMuted() ? 'Son : non' : 'Son : oui'; };
  $('#bSnd').addEventListener('click', () => { D3.setMuted(!D3.isMuted()); showSnd(); });
  if (can3d) { showSnd(); D3.setQuality('high'); } // qualité haute en permanence
  // menu en tiroir : il se déroule depuis le bas et laisse tout l'écran au jeu
  { const menu = $('#menu'), scrim = $('#scrim'), btn = $('#menuBtn');
    const setMenu = o => { menu.classList.toggle('open', o); scrim.classList.toggle('on', o); btn.setAttribute('aria-expanded', String(o)); };
    window.__closeMenu = () => setMenu(false);
    btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    scrim.addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
    for (const id of ['#bNew', '#bUndo', '#bRules', '#bRoles', '#bTeam', '#bView']) $(id).addEventListener('click', () => setMenu(false)); }
  $('#bNew').addEventListener('click', newGame);
  $('#bUndo').addEventListener('click', undo);
  $('#ovAgain').addEventListener('click', newGame);
  $('#ovClose').addEventListener('click', () => { $('#overlay').hidden = true; });
  $('#bRules').addEventListener('click', () => { $('#rules').hidden = false; });
  $('#bRoles').addEventListener('click', showRoles);
  $('#bTeam').addEventListener('click', showCrew);
  $('#tmClose').addEventListener('click', () => { $('#team').hidden = true; crewSet = true; crewSave(); });
  $('#tmGo').addEventListener('click', () => { $('#team').hidden = true; crewSet = true; crewSave(); newGame(); });
  $('#tmPlain').addEventListener('click', () => { $('#team').hidden = true; crewSet = false; crewSave(); newGame(); });
  $('#roClose').addEventListener('click', () => { $('#roles').hidden = true; });
  $('#rlClose').addEventListener('click', () => { $('#rules').hidden = true; });
  $('#selFmt').addEventListener('change', newGame);
  $('#selClock').addEventListener('change', newGame);
  $('#selBack').addEventListener('change', newGame);
  $('#selTheme').addEventListener('change', newGame);
  $('#selQ2').addEventListener('change', newGame);
  $('#selMode').addEventListener('change', e => { opponent = e.target.value; newGame(); });
  $('#selLvl').addEventListener('change', e => { level = e.target.value; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { $('#rules').hidden = true; $('#roles').hidden = true; $('#team').hidden = true; $('#overlay').hidden = true; } });

  // Pour les tests de navigateur : accès à l'état courant.
  window.__dames = { play: m => play(m), v3: () => v3, setView, state: () => G, legal: () => legal, over: () => over, wt: () => wt,
    set: st => { G = st; keys = [positionKey(G)]; sel = null; last = null; busy = false; over = null; winKey = ''; afterState(); render(); } };

  // Crochets pour l'écran d'accueil (home.js) : lancer une partie, mettre la 3D en pause derrière l'accueil
  window.__game = {
    start(o) {
      rule = o.rule; $('#selRule').value = rule;
      $('#selFmt').value = String(o.fmt || 1);
      opponent = o.mode || 'ai'; $('#selMode').value = opponent;
      level = o.level || level; $('#selLvl').value = level; seen3 = ''; // depuis l'accueil : le décor en entier
      if (o.theme) $('#selTheme').value = o.theme;
      if (o.view && can3d) { userView = o.view !== '2d'; try { localStorage.setItem('dames-vue', userView ? '3d' : '2d'); } catch (e) { /* ignoré */ } }
      newGame();
    },
    pause() { if (D3 && D3.isReady()) D3.setActive(false); },
    resume() { if (D3 && D3.isReady()) D3.setActive(v3); },
    rule: () => rule,
    roles: kind => showRoles(kind),
    crew: r => { if (r) rule = r; showCrew(); }
  };

  setInterval(tick, TICK);
  if (can3d && pref !== '2d') { v3 = true; document.body.classList.add('v3'); D3.setActive(true); $('#bView').textContent = 'Vue 2D'; $('#bSnd').hidden = false; }
  newGame();
})();
