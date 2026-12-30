/* Dama Street : écran d'accueil. Profil (pseudo, niveau, expérience), pièces, cartes des modes de partie qui défilent,
   options rapides et barre du bas. Tout reste sur le téléphone (localStorage) : aucun serveur pour l'instant.
   Il s'appuie sur les crochets window.__game de app.js. */
(() => {
  'use strict';
  const $ = s => document.querySelector(s), game = window.__game, home = $('#home');
  if (!game || !home) return;

  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
  };
  // Données lues dans le téléphone : on ne leur fait jamais confiance (mémoire vidée à moitié, ancienne version, modification à la main).
  // Chaque valeur est vérifiée et ramenée à une valeur permise, sinon l'accueil pourrait rester bloqué sur un écran vide.
  const clampInt = (v, lo, hi, d) => { const n = Math.round(Number(v)); return typeof v !== 'boolean' && v !== null && v !== '' && Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };
  const plain = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const ids = (k, d) => { const v = store.get(k, d); return Array.isArray(v) ? v.filter(x => typeof x === 'string' && x.length <= 40).slice(0, 300) : d; };
  const rp = plain(store.get('dama-profil', {}));
  const P = {
    name: typeof rp.name === 'string' && rp.name.trim() ? rp.name.slice(0, 14) : 'Invité',
    pts: clampInt(rp.pts, 0, 100000, 0), dm: clampInt(rp.dm, 0, 10000000, 0), last: clampInt(rp.last, 0, 1e15, 0), v: clampInt(rp.v, 0, 99, 0)
  };
  if (P.v < 3) { P.pts = 0; P.dm = 0; } // nouvelle économie : plus de DM gratuits, points de grade à zéro
  if (P.v < 4) { P.v = 4; store.set('dama-boutique', []); store.set('dama-equip', ['xm-sniper']); store.set('dama-profil', P); } // achats d'essai de l'ancienne boutique remis à zéro (ils n'avaient pas coûté de DM)
  const S0 = { mode: 'ai', fmt: '1', level: 'facile', theme: 'cage', back: '1', clock: '0', queen: 'black_queen', card: 0, fete: '1', view: '3d' };
  const S = Object.assign({}, S0), rs = plain(store.get('dama-accueil', {}));
  for (const k of Object.keys(S0)) if (typeof rs[k] === typeof S0[k] && (typeof rs[k] !== 'string' || /^[\w-]{1,24}$/.test(rs[k]))) S[k] = rs[k]; // même type et mots simples seulement
  S.card = clampInt(S.card, 0, 20, 0);
  const saveP = () => store.set('dama-profil', P), saveS = () => store.set('dama-accueil', S);

  /* ---------- Grades : points de 0 à 8 000 ----------
     Les points (P.pts) ne se gagnent qu'en jouant ; les DM (P.dm), eux, ne s'achètent qu'en boutique.
     Une victoire contre l'ordinateur rapporte des points. La défaite n'en retire pas (AI_LOSS), mais le jour où
     il y aura des parties en ligne elles en retireront (ONLINE_LOSS), à tous les grades, Débutant compris. */
  const WIN_PTS = { facile: 10, moyen: 20, fort: 30 }, AI_LOSS = 0, ONLINE_LOSS = -15;
  const GRADES = [
    { n: 'Débutant', at: 0, c: ['#e0a066', '#8a5424'], title: 'Recrue' },
    { n: 'Vétéran', at: 500, c: ['#e6e9ee', '#8d96a3'], title: 'Briscard' },
    { n: 'Élite', at: 1200, c: ['#ffe27a', '#d9981a'], title: 'Stratège' },
    { n: 'Pro', at: 2200, c: ['#8ff0da', '#1f9b86'], title: 'Tacticien' },
    { n: 'Maître', at: 3600, c: ['#a9c8ff', '#3a63d8'], title: 'Maître du trottoir' },
    { n: 'Grand Maître', at: 5500, c: ['#e2b0ff', '#7a2fc4'], title: 'Roi de la rue' },
    { n: 'Légendaire', at: 8000, c: ['#ffb184', '#d3262f'], title: 'Légende de la rue' }
  ];
  // Points d'évolution offerts en bonus quand on atteint un grade (Vétéran, Élite, Pro) : ces grades n'ont pas de personnage.
  const GRADE_BONUS = { 1: 25, 2: 50, 3: 75 };
  const ROMAN = ['I', 'II', 'III'];
  function gradeInfo(p) {
    let g = 0; GRADES.forEach((x, k) => { if (p >= x.at) g = k; });
    const cur = GRADES[g], next = GRADES[g + 1];
    if (!next) return { g, pal: 0, prog: 1, cur, next: null, left: 0 };
    const span = next.at - cur.at, pal = Math.min(2, Math.floor((p - cur.at) / (span / 3)));
    return { g, pal, prog: (p - cur.at) / span, cur, next, left: next.at - p };
  }
  const palStart = (g, k) => { const c = GRADES[g], n = GRADES[g + 1]; return n ? c.at + Math.round((n.at - c.at) * k / 3) : c.at; };
  function rewardText(g, k) {
    const x = GRADES[g];
    if (g === 1 && k === 0) return `Médaille Vétéran + la carte Marché + ${GRADE_BONUS[g]} points bonus`;
    if (k === 0 && GRADE_BONUS[g]) return `Médaille ${x.n} + ${GRADE_BONUS[g]} points bonus`;
    if (g === 4 && k === 0) return 'Médaille Maître + le personnage Skateur (style)';
    if (g === 5 && k === 0) return 'Médaille Grand Maître + le personnage Grand Maître (retour arrière)';
    if (g === 6 && k === 0) return 'Médaille Légendaire + le Basketteur n°1 (exclusif, tir à 3 points)';
    return [`Médaille ${x.n}`, `Titre « ${x.title} »`, `Cadre de profil ${x.n}`][k];
  }
  function star(cx, cy, r) { let d = ''; for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * .45 : r, an = -Math.PI / 2 + k * Math.PI / 5; d += (k ? 'L' : 'M') + (cx + rr * Math.cos(an)).toFixed(1) + ' ' + (cy + rr * Math.sin(an)).toFixed(1); } return d + 'Z'; }
  function medal(g, size = 40, dim = false) {
    const x = GRADES[g]; let mark = '';
    if (g < 3) for (let k = 0; k <= g; k++) mark += `<path d="M15 ${19 + k * 7} L24 ${26 + k * 7} L33 ${19 + k * 7}" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    else if (g === 3) mark = `<path d="${star(24, 25, 9)}" fill="#fff"/>`;
    else if (g === 4) mark = `<path d="${star(17, 27, 6.5)}" fill="#fff"/><path d="${star(31, 27, 6.5)}" fill="#fff"/>`;
    else if (g === 5) mark = `<path d="${star(24, 19, 6)}" fill="#fff"/><path d="${star(16, 30, 6)}" fill="#fff"/><path d="${star(32, 30, 6)}" fill="#fff"/>`;
    else mark = `<path d="${star(24, 25, 12)}" fill="#fff"/><circle cx="24" cy="25" r="15" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 3"/>`;
    return `<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true" style="${dim ? 'filter:grayscale(1) brightness(.5)' : ''}"><defs><linearGradient id="mg${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${x.c[0]}"/><stop offset="1" stop-color="${x.c[1]}"/></linearGradient></defs><path d="M24 2.5 L43 11.5 V28 Q43 40.5 24 46 Q5 40.5 5 28 V11.5 Z" fill="url(#mg${g})" stroke="#fffb" stroke-width="2"/>${mark}</svg>`;
  }
  const dmFmt = n => n.toLocaleString('fr-FR');
  function titleOf() { let t = ''; GRADES.forEach((x, g) => { if (P.pts >= palStart(g, 1)) t = x.title; }); return t; }
  function frameOf() { let f = -1; GRADES.forEach((x, g) => { if (P.pts >= palStart(g, 2)) f = g; }); return f; }
  function paintProfile() {
    const I = gradeInfo(P.pts), fr = frameOf();
    $('#hName').textContent = P.name;
    $('#hAv').textContent = (P.name.trim()[0] || 'I').toUpperCase();
    $('#hAv').style.borderColor = fr >= 0 ? GRADES[fr].c[0] : '';
    $('#hLvl').innerHTML = medal(I.g, 30);
    $('#hXpBar').style.width = Math.round(100 * I.prog) + '%';
    $('#hDm').textContent = dmFmt(P.dm);
  }
  /* appelé par app.js à la fin de chaque partie : renvoie la phrase ajoutée au message de fin */
  window.__reward = ({ gid, winner, human, vsAI, level }) => {
    if (gid === P.last) return '';
    P.last = gid;
    if (!vsAI) return '';                       // 2 joueurs sur le même téléphone : pas de points
    const win = winner && winner === human, before = gradeInfo(P.pts);
    const d = win ? (WIN_PTS[level] || 20) : AI_LOSS;
    P.pts = Math.max(0, P.pts + d);
    let now = gradeInfo(P.pts), bonus = 0;
    for (let g = before.g + 1; g <= now.g; g++) bonus += GRADE_BONUS[g] || 0;
    if (bonus) { P.pts += bonus; now = gradeInfo(P.pts); }
    saveP(); paintProfile();
    let s = d ? `${d > 0 ? '+' : ''}${d} points · ${now.cur.n}${now.next ? ' ' + ROMAN[now.pal] : ''}` : '';
    if (now.g > before.g) s += ` · nouveau grade : ${now.cur.n} !${bonus ? ` +${bonus} points bonus` : ''}`;
    else if (now.g === before.g && now.pal > before.pal) s += ` · palier ${ROMAN[now.pal]} !`;
    return s;
  };

  /* ---------- Neige qui tombe sur l'accueil (réglage « fete » : nom d'origine, gardé pour ne pas perdre le choix des joueurs) ---------- */
  const fx = document.createElement('canvas'); fx.id = 'hSnow'; home.prepend(fx);
  function paintFete() { home.classList.toggle('fete', S.fete !== '0'); saveS(); }
  paintFete();
  let flakes = [], raf = 0, fW = 0, fH = 0, fctx = fx.getContext('2d');
  function sizeFx() { const d = Math.min(2, window.devicePixelRatio || 1); fW = home.clientWidth; fH = home.clientHeight; fx.width = fW * d; fx.height = fH * d; fctx.setTransform(d, 0, 0, d, 0, 0); }
  function snowStep() {
    raf = 0;
    if (home.hidden || S.fete === '0') { fctx.clearRect(0, 0, fW, fH); return; }
    if (!fW) sizeFx();
    if (!flakes.length) for (let i = 0; i < 70; i++) flakes.push({ x: Math.random() * fW, y: Math.random() * fH, r: 1 + Math.random() * 2.6, v: 0.25 + Math.random() * 0.8, p: Math.random() * 6.28 });
    fctx.clearRect(0, 0, fW, fH); fctx.fillStyle = '#fff';
    for (const f of flakes) { f.y += f.v; f.p += 0.015; f.x += Math.sin(f.p) * 0.35; if (f.y > fH + 4) { f.y = -4; f.x = Math.random() * fW; } fctx.globalAlpha = 0.45 + f.r * 0.15; fctx.beginPath(); fctx.arc(f.x, f.y, f.r, 0, 6.28); fctx.fill(); }
    raf = requestAnimationFrame(snowStep);
  }
  const kick = () => { if (!raf && !home.hidden && S.fete !== '0') { sizeFx(); raf = requestAnimationFrame(snowStep); } };
  new MutationObserver(kick).observe(home, { attributes: true, attributeFilter: ['hidden'] });
  window.addEventListener('resize', () => { if (!home.hidden) sizeFx(); });
  kick();

  /* ---------- Les modes (cartes) ---------- */
  const MODES = [
    { id: 'classic', rule: 'classic', name: 'Classique', text: 'Les règles de base : saute, mange et deviens dame.', img: 'art/home-classic.webp' },
    { id: 'arena', rule: 'arena', name: 'Arène', text: 'Mêmes règles, dans une cage, un stade ou la rue. Le public est là !', img: 'art/home-arena.webp', tag: 'Décors' },
    { id: 'lab', rule: 'lab', name: 'Spécial', text: 'Pouvoirs, reines et tirs à distance. Le Joker lance même de la dynamite !', img: 'art/joker-awake-card.webp', tag: 'Pouvoirs' },
    { id: 'noel', rule: 'noel', name: 'Hiver', text: 'Les règles du Classique, avec des bonshommes de neige dans un village enneigé.', img: 'art/home-noel.webp', tag: 'Hiver' },
    { id: 'marche', rule: 'marche', name: 'Marché', text: 'La tomate, la patate et la carotte défient l’aubergine, l’oignon et le brocoli. Règles du Classique.', img: 'art/home-marche.webp', tag: 'Nouveau', at: 500, grade: 'Vétéran' }
  ];
  const shut = m => !!m.at && P.pts < m.at; // carte à débloquer avec les points de grade
  const car = $('#hCar'), dots = $('#hDots');
  car.innerHTML = MODES.map((m, i) => `<article class="hCard${m.lock ? ' lock' : ''}" data-i="${i}" style="--bg:${m.img ? `url(${m.img})` : m.bg}">${m.tag ? `<span class="hTag">${m.tag}</span>` : ''}<h2>${m.name}</h2>${m.at ? '<p class="hNeed"></p>' : ''}<div class="hAct">${m.lock ? '' : '<button class="hOpt" type="button" aria-label="Options de la partie"><svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg></button>'}<button class="hPlay" type="button">${m.lock ? 'Bientôt' : 'Jouer'}</button></div></article>`).join('');
  dots.innerHTML = MODES.map(() => '<i></i>').join('');
  const cards = [...car.children];
  let cur = Math.min(S.card, MODES.length - 1);

  function paintLocks() {
    MODES.forEach((m, i) => { if (!m.at) return; const k = shut(m), c = cards[i]; c.classList.toggle('lock', k); c.querySelector('.hPlay').textContent = k ? '🔒 Bloqué' : 'Jouer'; c.querySelector('.hNeed').textContent = `Grade ${m.grade} : encore ${dmFmt(Math.max(0, m.at - P.pts))} points`; });
  }
  paintLocks();
  function focusCard(i) {
    cur = i; S.card = i;
    cards.forEach((c, k) => c.classList.toggle('on', k === i));
    [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
  }
  function nearest() {
    const mid = car.scrollLeft + car.clientWidth / 2;
    let best = 0, bd = 1e9;
    cards.forEach((c, k) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = k; } });
    return best;
  }
  let scT = 0;
  car.addEventListener('scroll', () => { clearTimeout(scT); scT = setTimeout(() => { const i = nearest(); if (i !== cur) { focusCard(i); saveS(); } }, 60); }, { passive: true });
  const padCar = () => { car.style.paddingInline = Math.max(0, (car.clientWidth - cards[0].offsetWidth) / 2) + 'px'; };
  window.addEventListener('resize', () => { if (!home.hidden) { padCar(); toCard(cur, false); } });
  const toCard = (i, smooth) => { const c = cards[i]; if (c) car.scrollTo({ left: c.offsetLeft - (car.clientWidth - c.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' }); };
  cards.forEach((c, i) => c.addEventListener('click', e => {
    if (shut(MODES[i]) && e.target.closest('.hPlay')) { toast(`Se débloque au grade ${MODES[i].grade} : encore ${dmFmt(MODES[i].at - P.pts)} points à gagner`); return; }
    if (e.target.closest('.hPlay')) { play(MODES[i]); return; }
    if (e.target.closest('.hOpt')) { openPrep(i); return; }
    if (i !== cur) { toCard(i, true); focusCard(i); saveS(); }
  }));

  /* ---------- Options rapides sous les cartes ---------- */
  const seg = (label, key, opts, off) => `<div class="hRow"><span>${label}</span><div class="hSeg">${opts.map(([v, t]) => `<button type="button" class="seg" data-k="${key}" data-v="${v}" aria-pressed="${String(S[key]) === v}"${off ? ' disabled' : ''}>${t}</button>`).join('')}</div></div>`;
  const LEVEL_TEXT = { facile: 'Pour découvrir : le bot laisse passer beaucoup de choses.', moyen: 'Partie équilibrée : le bot fait attention, mais il se trompe parfois.', fort: 'Il retient ta façon de jouer et ses erreurs. Il monte d’un cran chaque fois que tu le bats, et le perdant commence la partie suivante.' };
  const fortRank = () => { const b = plain(store.get('dama-ia', {})), r = plain(b.rank)[S.fmt]; return r >= 1 && r <= 10 ? r : 3; };
  let prepI = 0;
  function paintPrep() {
    const m = MODES[prepI], two = S.fmt === '2';
    let t = seg('Format', 'fmt', [['1', '1 contre 1'], ['2', '2 contre 2']]);
    t += seg('Contre', 'mode', [['ai', 'Ordinateur'], ['2p', '2 joueurs']], two);
    if (two) t += '<p class="hDsub">2 contre 2 : toi et un ami sur le même téléphone (un plateau chacun) contre 2 ordinateurs. Tu peux aussi jouer les deux plateaux seul.</p>';
    if (two || S.mode === 'ai') t += seg('Niveau', 'level', [['facile', 'Facile'], ['moyen', 'Moyen'], ['fort', 'Fort']]) + `<p class="hDsub">${LEVEL_TEXT[S.level] || ''}${S.level === 'fort' ? ` Il est au cran ${fortRank()} sur 10.` : ''}</p>`;
    if (m.rule === 'classic') t += seg('Vue', 'view', [['3d', '3D'], ['2d', '2D']]);
    if (m.rule === 'arena' || m.rule === 'lab') t += seg('Décor', 'theme', [['cage', 'Cage'], ['stade', 'Stade'], ['trottoir', 'Street']].concat(m.rule === 'lab' ? [['noel', 'Hiver']] : []));
    const acts = [];
    if (m.rule === 'arena' || m.rule === 'lab') acts.push(['team', 'Équipe']);
    if (m.rule === 'lab') acts.push(['roles', 'Pions']);
    if (acts.length) t += `<div class="hRow"><span>Persos</span><div class="hSeg">${acts.map(([a, n]) => `<button type="button" class="seg" data-act="${a}" aria-pressed="false">${n}</button>`).join('')}</div></div>`;
    $('#hPrepBody').innerHTML = t;
  }
  function openPrep(i) {
    prepI = i; const m = MODES[i];
    $('#hPrepT').textContent = m.name; $('#hPrepD').textContent = m.text;
    paintPrep(); $('#hPrep').hidden = false;
  }
  $('#hPrepGo').addEventListener('click', () => { $('#hPrep').hidden = true; play(MODES[prepI]); });
  $('#hPrepNo').addEventListener('click', () => { $('#hPrep').hidden = true; });
  document.addEventListener('click', e => {
    const b = e.target.closest('.seg'); if (!b || b.disabled) return;
    if (b.dataset.act) { const r = MODES[prepI].rule; $('#hPrep').hidden = true; b.dataset.act === 'team' ? openTeam(r) : openRoles('lab'); return; }
    const k = b.dataset.k, v = b.dataset.v;
    S[k] = v;
    if (k === 'fete') paintFete();
    if (k === 'fmt' && v === '2') S.mode = 'ai';
    saveS();
    if (b.closest('#hPrep')) paintPrep(); else paintSettings();
  });

  /* ---------- Lancer / revenir ---------- */
  function toast(t) { const el = $('#hToast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2600); }
  function play(m) {
    $('#selBack').value = S.back; $('#selClock').value = S.clock; $('#selQ2').value = S.queen;
    game.start({ rule: m.rule, fmt: S.fmt, mode: S.fmt === '2' ? 'ai' : S.mode, level: S.level, theme: m.rule === 'noel' || m.rule === 'marche' ? undefined : (m.rule === 'arena' && S.theme === 'noel' ? 'trottoir' : S.theme), view: m.rule === 'classic' ? S.view : undefined });
    hide();
  }
  function hide() { home.hidden = true; game.resume(); }
  function show() {
    if (window.__closeMenu) window.__closeMenu();
    home.hidden = false; game.pause(); paintProfile(); paintLocks(); focusCard(cur);
    requestAnimationFrame(() => { padCar(); toCard(cur, false); });
  }
  window.__home = { show, hide };
  $('#bHome').addEventListener('click', show);

  /* ---------- Barre du bas ---------- */
  $('#hRules').addEventListener('click', () => { $('#rules').hidden = false; });
  // Équipe : Arène et Spécial. Pions : Spécial et Hiver. Depuis un autre mode, on saute à la bonne carte.
  function openTeam(rule) {
    const i = MODES.findIndex(m => m.rule === rule); if (i >= 0 && i !== cur) { toCard(i, false); focusCard(i); saveS(); }
    game.crew(rule);
    $('#tmGo').hidden = true; // depuis l'accueil, on enregistre juste l'équipe (showCrew remet le bouton à chaque ouverture)
  }
  function openRoles(kind) {
    const i = MODES.findIndex(m => m.rule === 'lab'); if (i >= 0 && i !== cur) { toCard(i, false); focusCard(i); saveS(); }
    game.roles(kind);
  }
  $('#hRoles').addEventListener('click', () => openRoles('lab'));
  $('#hTeam').addEventListener('click', () => openTeam(MODES[cur].rule === 'arena' ? 'arena' : 'lab'));
  /* ---------- Boutique et collection ----------
     SHOP_OPEN = false : la boutique redevient « bientôt » (un seul réglage pour la refermer).
     Les pièces et les achats restent sur le téléphone (localStorage). Les personnages d'hiver équipés
     (clé « dama-equip ») sont ceux qui jouent dans le Village d'hiver ; les autres places sont prises par des bonshommes de neige. */
  const SHOP_OPEN = true;
  const EVENT_END = new Date(2027, 1, 28, 23, 59, 59); // fin de l'événement Hiver (affichage seulement)
  const MV = 'Un pas devant ou de côté, prise par saut.';
  const CAT = [
    { id: 'xm-sniper', set: 'noel', pere: true, name: 'Yéti lance-boules', img: 'art/xm-sniper.webp', price: 0, gift: true, short: 'Boules de neige à 2 ou 3 points', move: MV, power: 'Boule de neige : prend un adversaire à 2 ou 3 points sur une ligne dégagée, sans bouger.' },
    { id: 'xm-lasso', set: 'noel', pere: true, name: 'Pingouin pistolero', img: 'art/xm-lasso.webp', price: 1200, short: 'Deux pistolets de glace', move: MV, power: 'Deux pistolets de glace : tire sur un ou deux adversaires collés à lui, sans bouger.' },
    { id: 'xm-assassin', set: 'noel', pere: true, name: 'Renard furtif', img: 'art/xm-assassin.webp', price: 1200, short: 'Traverse les adversaires', move: MV, power: 'Marche furtive : traverse les adversaires et prend jusqu’à 2 points. Un allié le bloque.' },
    { id: 'xm-elf', set: 'noel', name: 'Les bonshommes de neige', img: 'art/xm-elf.webp', price: 0, base: true, short: 'Pion de base, 3 tenues', move: MV, power: 'Pas de pouvoir : c’est le pion de base, en trois tenues (bonnet, casquette, casque audio).' },
    { id: 'lab-sniper', set: 'lab', name: 'Sniper', img: 'art/sniper-base-card.webp', price: 0, base: true, short: 'Tir de précision', move: MV, power: 'Tir de précision : prend un adversaire à 2 ou 3 points sur une ligne dégagée, sans bouger.' },
    { id: 'lab-phantom_assassin', set: 'lab', name: 'Assassin', img: 'art/phantom_assassin-base-card.webp', price: 0, base: true, short: 'Marche ombrale', move: MV, power: 'Marche ombrale : traverse les adversaires et prend jusqu’à 2 points. Un allié le bloque.' },
    { id: 'lab-joker', set: 'lab', name: 'Joker', img: 'art/joker-base-card.webp', price: 0, base: true, short: 'Dynamite', move: MV, power: 'Dynamite : lancée sur un adversaire à exactement 2 points, par-dessus ce qui se trouve entre les deux.' },
    { id: 'lab-lasso', set: 'lab', name: 'Cowboy', img: 'art/lasso-base-card.webp', price: 0, base: true, short: 'Deux pistolets', move: MV, power: 'Deux pistolets : tire sur un ou deux adversaires collés à lui, sans bouger.' },
    { id: 'lab-black_queen', set: 'lab', name: 'Dame noire', img: 'art/black_queen-base-card.webp', price: 0, base: true, short: 'Coup de foudre', move: 'Née d’une promotion : toutes les directions, sur toute la ligne.', power: 'Vole et prend de loin, comme une dame. Chaque prise est un coup de foudre.' },
    { id: 'lab-grand_maitre', set: 'lab', name: 'Grand Maître', img: 'art/grand_maitre-base-card.webp', price: 0, reward: 5500, grade: 'Grand Maître', short: 'Retour arrière', move: MV, power: 'Retour arrière : quand un adversaire peut le prendre, il revient sur la case d’où il vient (2 fois par partie, case libre obligatoire).' },
    { id: 'lab-skater', set: 'lab', name: 'Skateur', img: 'art/skater-base-card.webp', price: 0, reward: 3600, grade: 'Maître', short: 'Look de rue, sans pouvoir', move: MV, power: 'Aucun pouvoir : un look de rue pour les maîtres du trottoir. Il se déplace et prend comme le pion de base.' },
    { id: 'lab-basketteur', set: 'lab', name: 'Basketteur n°1', img: 'art/basketteur-base-card.webp', price: 0, reward: 8000, grade: 'Légendaire', short: 'Tir à 3 points', move: MV, power: 'Tir à 3 points : touche un adversaire à exactement 3 points sur une ligne, par-dessus ce qui se trouve entre les deux, sans bouger.' },
    { id: 'lab-white_queen', set: 'lab', name: 'Dame blanche', img: 'art/white_queen-base-card.webp', price: 0, base: true, short: 'Protège ses alliés', move: 'Née d’une promotion : toutes les directions, sur toute la ligne.', power: 'Protège : les alliés collés à elle ne peuvent pas être pris.' }
  ];
  const PACK = { id: 'xm-pack', name: 'Pack Hiver', text: 'Pingouin + Renard', price: 2000, was: 2400, img: 'art/home-noel.webp', gives: ['xm-lasso', 'xm-assassin'] };
  // paquets de DM vendus plus tard avec Google Play Billing (pas encore branché : aucun achat réel pour l'instant)
  const DM_PACKS = [
    { dm: 100, eur: 0.99 }, { dm: 550, eur: 4.99, tag: 'Populaire' }, { dm: 1200, eur: 9.99, tag: 'Meilleure valeur' },
    { dm: 10500, eur: 80, tag: 'Pack collectionneur' }, { dm: 14000, eur: 100, tag: 'Pack légendaire' }
  ];
  const eurTxt = v => v.toLocaleString('fr-FR', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €';
  const bonusOf = k => Math.round(100 * ((k.dm / k.eur) / (DM_PACKS[0].dm / DM_PACKS[0].eur) - 1));
  // Application Android installée (et non la version web de test) : pas de boutons de test, et pas de vente de DM tant que Google Play Billing n'est pas branché.
  const IS_APP = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
  const DM_SALE = !IS_APP;   // false : l'onglet DM et le bouton « + » disparaissent. Pour l'application Android : remettre à true une fois Google Play Billing branché
  const TEST_MODE = !IS_APP; // boutons « +2 000 DM » et « +1 000 points » : seulement dans la version web de test, jamais dans l'application
  const byId = id => CAT.find(c => c.id === id);
  const own = new Set(ids('dama-boutique', []));
  const isOwn = c => c.reward ? P.pts >= c.reward : (c.price === 0 || own.has(c.id));
  let equip = new Set(ids('dama-equip', ['xm-sniper']));
  function syncEquip() { equip = new Set([...equip].filter(id => { const c = byId(id); return c && c.pere && isOwn(c); })); store.set('dama-equip', [...equip]); }
  syncEquip();
  let tab = 'noel';

  const mk = (cls, id) => { const d = document.createElement('div'); d.className = cls; d.id = id; d.hidden = true; document.body.appendChild(d); return d; };
  const shop = mk('veil hShopV', 'hShopV'), col = mk('veil hShopV', 'hColV'), det = mk('veil hDetV', 'hDetV');
  const bg = u => `style="background-image:url(${u})"`;
  const coinsTxt = () => P.dm.toLocaleString('fr-FR');
  const DMI = '<i class="hDmB">DM</i>';
  const back = '<button type="button" class="hShBack" data-close aria-label="Retour"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>';
  function countdown() {
    const ms = EVENT_END - Date.now(); if (ms <= 0) return 'Dernière chance';
    const d = Math.floor(ms / 864e5), hh = Math.floor(ms % 864e5 / 36e5), mm = Math.floor(ms % 36e5 / 6e4);
    return `Plus que ${d} j ${hh} h ${mm} min`;
  }
  function state(c) {
    if (c.pere) return isOwn(c) ? (equip.has(c.id) ? 'equipped' : 'owned') : 'sale';
    return c.reward && !isOwn(c) ? 'locked' : 'base';
  }
  function action(c) {
    const s = state(c);
    if (s === 'locked') return `<span class="hOwn">🔒 Grade ${c.grade}</span>`;
    if (s === 'sale') return DM_SALE ? `<button type="button" class="hBuy" data-buy="${c.id}">${DMI}${c.price}</button>` : '<span class="hOwn">Bientôt</span>';
    if (s === 'equipped') return '<span class="hOwn on">✓ Équipé</span>';
    if (s === 'owned') return '<span class="hOwn">Possédé</span>';
    return '<span class="hOwn">Dans ta collection</span>';
  }
  const tag = c => c.gift ? '<i class="hTag gold">Offert</i>' : c.reward ? '<i class="hTag gold">Récompense</i>' : c.base ? '<i class="hTag">De base</i>' : '';
  function paintShop() {
    const noel = CAT.filter(c => c.set === 'noel'), sale = noel.filter(c => c.pere && !isOwn(c));
    const packOn = DM_SALE && sale.length === 2;
    const card = c => `<article class="hShC${isOwn(c) ? ' got' : ''}" data-open="${c.id}"><span class="pic" ${bg(c.img)}>${tag(c)}</span><b>${c.name}</b><span class="sm">${c.short}</span>${action(c)}</article>`;
    let body;
    if (tab === 'noel') body = `<div class="hShBan"><div><b>Événement Hiver</b><span>Le Yéti et sa bande arrivent</span></div><em id="hCount">${countdown()}</em></div>
      ${packOn ? `<article class="hShPack"><span class="pic" ${bg(PACK.img)}><i class="hTag red">-${Math.round(100 * (1 - PACK.price / PACK.was))} %</i></span><div><b>${PACK.name}</b><span class="sm">${PACK.text}</span><span class="sm old">${PACK.was} DM</span><button type="button" class="hBuy" data-buy="xm-pack">${DMI}${PACK.price}</button></div></article>` : ''}
      <div class="hShGrid">${noel.map(card).join('')}</div>`;
    else if (tab === 'dm') body = `<div class="hShBan"><div><b>Recharger des DM</b><span>La monnaie de la boutique</span></div><em>${DMI} ${coinsTxt()}</em></div>
      <div class="hDmList">${DM_PACKS.map((k, n) => `<article class="hDmP"><span class="hDmBig">${DMI}<b>${k.dm.toLocaleString('fr-FR')}</b></span><span class="sm">${k.tag ? `<i class="hTag gold" style="position:static">${k.tag}</i>` : ''} ${bonusOf(k) > 0 ? '+' + bonusOf(k) + ' % de DM en plus' : 'Pour commencer'}</span><button type="button" class="hBuy hMoney" data-money="${n}">${eurTxt(k.eur)}</button></article>`).join('')}</div>
      ${TEST_MODE ? '<button type="button" class="btn" data-test>Mode test : +2 000 DM (à retirer avant la publication)</button><button type="button" class="btn" data-testpts>Mode test : +1 000 points de grade (à retirer avant la publication)</button>' : ''}
      <p class="hNote">Les DM ne se gagnent pas en jouant : ils s'achètent. Ils s'utilisent seulement dans le jeu : ils ne s'échangent pas et ne se transforment pas en argent. Les achats seront disponibles à la publication sur Google Play.</p>`;
    else body = `<div class="hShBan off"><div><b>Prochain événement</b><span>Bientôt</span></div></div><div class="hShGrid">${[0, 1, 2, 3].map(() => '<article class="hShC lock"><span class="pic"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg></span><b>???</b><span class="sm"> </span><span class="hOwn">Verrouillé</span></article>').join('')}</div>`;
    shop.innerHTML = `<div class="hShop"><header>${back}<h2>Boutique</h2><button type="button" class="hColBtn" data-col aria-label="Ma collection"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg></button>${DM_SALE ? `<span class="hShCoins">${DMI}${coinsTxt()}</span>` : ''}</header>
      <nav class="hTabs"><button type="button" data-tab="noel" aria-pressed="${tab === 'noel'}">Hiver</button>${DM_SALE ? `<button type="button" data-tab="dm" aria-pressed="${tab === 'dm'}">DM</button>` : ''}<button type="button" data-tab="soon" aria-pressed="${tab === 'soon'}">Bientôt</button></nav>
      <div class="hShBody">${body}</div></div>`;
  }
  function paintCol() {
    const sec = (title, set) => {
      const list = CAT.filter(c => c.set === set), got = list.filter(isOwn).length;
      return `<section><div class="hColH"><b>${title}</b><span>${got} / ${list.length}</span></div><div class="hColBar"><i style="width:${100 * got / list.length}%"></i></div>
        <div class="hShGrid hCol3">${list.map(c => `<article class="hColC${isOwn(c) ? '' : ' off'}" data-open="${c.id}"><span class="pic" ${bg(c.img)}>${isOwn(c) ? (equip.has(c.id) ? '<i class="hTag gold">Équipé</i>' : '') : '<svg class="pad" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>'}</span><b>${c.name}</b></article>`).join('')}</div></section>`;
    };
    const all = CAT.filter(isOwn).length;
    col.innerHTML = `<div class="hShop"><header>${back}<h2>Ma collection</h2><span class="hShCoins">${all} / ${CAT.length}</span></header>
      <div class="hShBody">${sec('Hiver', 'noel')}${sec('Mode Spécial', 'lab')}<p class="hNote">Touche un personnage pour voir ses déplacements et son pouvoir. Les personnages d’hiver équipés jouent en mode Spécial, décor Village d’hiver.</p></div></div>`;
  }
  function paintDet(id) {
    const c = byId(id); if (!c) return;
    const s = state(c);
    let act = '';
    if (s === 'sale') act = DM_SALE ? `<button type="button" class="btn primary hBuyL" data-buy="${c.id}">${DMI}Acheter · ${c.price}</button>` : '';
    else if (s === 'owned') act = `<button type="button" class="btn primary" data-equip="${c.id}">Équiper pour le Spécial (Hiver)</button>`;
    else if (s === 'equipped') act = `<button type="button" class="btn" data-equip="${c.id}">Retirer de l’équipe</button>`;
    else if (s === 'locked') act = `<p class="hDsub">Se débloque au grade ${c.grade} (${dmFmt(c.reward)} points). Récompense de grade : jamais en vente. Tu as ${dmFmt(P.pts)} points.</p>`;
    else act = `<p class="hDsub">${c.set === 'lab' ? 'Disponible dans le mode Spécial' : 'Toujours dans ton équipe d’hiver (Spécial, décor Village d’hiver)'}</p>`;
    det.innerHTML = `<div class="card hDet" role="dialog" aria-modal="true"><span class="pic big" ${bg(c.img)}>${tag(c)}</span><h2>${c.name}</h2>
      <p class="hDl"><b>Déplacement</b>${c.move}</p><p class="hDl"><b>Pouvoir</b>${c.power}</p>
      ${c.pere && !isOwn(c) ? (DM_SALE ? `<p class="hDsub">Pas encore à toi · ${c.price} DM (tu as ${coinsTxt()} DM)</p>` : '<p class="hDsub">Bientôt disponible.</p>') : ''}
      <div class="row">${act}<button type="button" class="btn" data-close>Fermer</button></div></div>`;
    det.dataset.id = id;
  }
  const repaint = () => { paintShop(); paintCol(); if (!det.hidden) paintDet(det.dataset.id); };
  function openShop() {
    if (!SHOP_OPEN) { toast('La boutique arrive bientôt : décors et personnages à débloquer.'); return; }
    paintShop(); shop.hidden = false;
  }
  function openCol() { paintCol(); col.hidden = false; }
  function openDet(id) { paintDet(id); det.hidden = false; }
  function buy(id) {
    const it = id === 'xm-pack' ? PACK : byId(id);
    if (P.dm < it.price) { toast(`Il te manque ${dmFmt(it.price - P.dm)} DM : recharge dans l'onglet DM.`); return; }
    P.dm -= it.price; saveP(); paintProfile();
    (it.gives || [it.id]).forEach(g => { own.add(g); equip.add(g); });
    store.set('dama-boutique', [...own]); syncEquip(); repaint();
    toast(`${it.name} : acheté et équipé. Retrouve-le dans ta collection.`);
  }
  function toggleEquip(id) { equip.has(id) ? equip.delete(id) : equip.add(id); syncEquip(); repaint(); toast(equip.has(id) ? 'Équipé pour le Spécial (Village d’hiver).' : 'Retiré : un bonhomme de neige prendra sa place.'); }
  [shop, col, det].forEach(v => v.addEventListener('click', e => {
    if (e.target === v || e.target.closest('[data-close]')) { v.hidden = true; return; }
    if (e.target.closest('[data-testpts]')) { P.pts += 1000; saveP(); paintProfile(); repaint(); toast('+1 000 points de grade (mode test) : ' + dmFmt(P.pts)); return; }
    if (e.target.closest('[data-test]')) { P.dm += 2000; saveP(); paintProfile(); repaint(); toast('+2 000 DM (mode test)'); return; }
    if (e.target.closest('[data-money]')) { toast('Les achats en euros arrivent à la publication sur Google Play.'); return; }
    const b = e.target.closest('[data-buy]'); if (b) { buy(b.dataset.buy); return; }
    const q = e.target.closest('[data-equip]'); if (q) { toggleEquip(q.dataset.equip); return; }
    const t = e.target.closest('[data-tab]'); if (t) { tab = t.dataset.tab; paintShop(); return; }
    if (e.target.closest('[data-col]')) { openCol(); return; }
    const o = e.target.closest('[data-open]'); if (o) openDet(o.dataset.open);
  }));
  setInterval(() => { const c = $('#hCount'); if (c && !shop.hidden) c.textContent = countdown(); }, 30000);
  $('#hShop').addEventListener('click', openShop);
  $('#hPlus').addEventListener('click', openShop);
  if (!DM_SALE) { $('#hPlus').hidden = true; const hc = document.querySelector('.hCoins'); if (hc) hc.style.display = 'none'; } // plus de monnaie visible tant qu'on ne peut pas en acheter
  { // bouton « Ma collection » dans le profil
    const row = $('#hPro .row'); const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn'; b.id = 'hColOpen'; b.textContent = 'Ma collection';
    row.insertBefore(b, row.firstChild.nextSibling);
    b.addEventListener('click', () => { $('#hPro').hidden = true; openCol(); });
  }
  /* ---------- Écran des grades ---------- */
  const grd = mk('veil hShopV', 'hGrdV');
  function paintGrades() {
    const I = gradeInfo(P.pts);
    const rows = GRADES.map((x, g) => {
      const reached = P.pts >= x.at, span = GRADES[g + 1] ? `${dmFmt(x.at)} – ${dmFmt(GRADES[g + 1].at - 1)}` : `${dmFmt(x.at)} et plus`;
      const pal = [0, 1, 2].map(k => { const got = P.pts >= palStart(g, k); return `<li class="${got ? 'got' : ''}"><i>${got ? '✓' : ROMAN[k]}</i><span>${rewardText(g, k)}</span><em>${dmFmt(palStart(g, k))}</em></li>`; }).join('');
      return `<section class="hGr${I.g === g ? ' cur' : ''}${reached ? '' : ' off'}"><div class="hGrH">${medal(g, 46, !reached)}<div><b>${x.n}</b><span>${span} points</span></div></div><ul class="hGrL">${pal}</ul></section>`;
    }).join('');
    const t = titleOf();
    grd.innerHTML = `<div class="hShop"><header>${back}<h2>Mes grades</h2></header><div class="hShBody">
      <div class="hGrTop">${medal(I.g, 74)}<div><b>${I.cur.n}${I.next ? ' ' + ROMAN[I.pal] : ''}</b><span>${dmFmt(P.pts)} points${t ? ' · « ' + t + ' »' : ''}</span>
      <i class="hXp big"><u style="width:${Math.round(100 * I.prog)}%"></u></i><span class="sm">${I.next ? `Encore ${dmFmt(I.left)} points pour devenir ${I.next.n}` : 'Grade maximum atteint'}</span></div></div>
      <p class="hNote">Une victoire contre l'ordinateur rapporte 10 points (facile), 20 (moyen) ou 30 (fort). ${DM_SALE ? 'Les récompenses des grades ne sont jamais vendues en boutique, et les DM ne se gagnent pas en jouant.' : 'Les récompenses des grades se gagnent seulement en jouant.'}</p>${rows}</div></div>`;
  }
  grd.addEventListener('click', e => { if (e.target === grd || e.target.closest('[data-close]')) grd.hidden = true; });
  function openGrades() { paintGrades(); grd.hidden = false; }
  { const row = $('#hPro .row'); const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn'; b.textContent = 'Mes grades';
    row.insertBefore(b, row.firstChild.nextSibling);
    b.addEventListener('click', () => { $('#hPro').hidden = true; openGrades(); }); }
  window.__shop = { owned: () => [...own], equipped: () => [...equip], unlocked: type => { const c = CAT.find(x => x.id === 'lab-' + type); return !c || !c.reward || P.pts >= c.reward; } };

  /* ---------- Réglages ---------- */
  function paintSettings() {
    const px = id => { const b = $(id); return b && !b.hidden ? `<button type="button" class="btn hPx" data-px="${id}">${b.textContent}</button>` : ''; };
    $('#hSetBody').innerHTML =
      seg('Neige sur l’accueil', 'fete', [['1', 'Oui'], ['0', 'Non']]) +
      seg('Prise en arrière', 'back', [['1', 'Oui'], ['0', 'Non']]) +
      seg(S.fmt === '2' ? 'Chrono 15 s (1 contre 1)' : 'Chrono 15 s', 'clock', [['0', 'Non'], ['1', 'Oui']], S.fmt === '2') +
      seg('Ta reine (Spécial)', 'queen', [['black_queen', 'Noire, en bas'], ['white_queen', 'Blanche, en haut']]) +
      '<div style="margin-top:10px">' + px('#bSnd') + '</div>';
  }
  $('#hGear').addEventListener('click', () => { paintSettings(); $('#hSet').hidden = false; });
  $('#hSetOk').addEventListener('click', () => { $('#hSet').hidden = true; });
  $('#hSetBody').addEventListener('click', e => {
    const b = e.target.closest('.hPx'); if (!b) return;
    $(b.dataset.px).click();
    setTimeout(() => { b.textContent = $(b.dataset.px).textContent; if (!home.hidden) game.pause(); }, 80);
  });

  /* ---------- Profil ---------- */
  $('#hProf').addEventListener('click', () => {
    const I = gradeInfo(P.pts), t = titleOf();
    $('#hProInfo').textContent = `${I.cur.n}${I.next ? ' ' + ROMAN[I.pal] : ''} · ${dmFmt(P.pts)} points${t ? ' · « ' + t + ' »' : ''}${DM_SALE ? ' · ' + dmFmt(P.dm) + ' DM' : ''}`;
    $('#hPseudo').value = P.name === 'Invité' ? '' : P.name;
    $('#hPro').hidden = false;
  });
  $('#hProOk').addEventListener('click', () => { P.name = ($('#hPseudo').value.trim() || 'Invité').slice(0, 14); saveP(); paintProfile(); $('#hPro').hidden = true; });
  $('#hProNo').addEventListener('click', () => { $('#hPro').hidden = true; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { $('#hSet').hidden = true; $('#hPro').hidden = true; $('#hPrep').hidden = true; } });

  /* ---------- Bouton Retour d'Android (plugin @capacitor/app, s'il est installé) :
     ferme d'abord les fenêtres ouvertes, puis revient à l'accueil, puis quitte depuis l'accueil ---------- */
  const App = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (App && App.addListener) App.addListener('backButton', () => {
    const open = [...document.querySelectorAll('.veil:not([hidden])')];
    if (open.length) { open[open.length - 1].hidden = true; return; }
    if ($('#menu').classList.contains('open') && window.__closeMenu) { window.__closeMenu(); return; }
    if (home.hidden) show(); else if (App.exitApp) App.exitApp();
  });

  /* ---------- Démarrage : l'accueil, sauf si l'adresse finit par #jeu (pour les tests) ---------- */
  if (location.hash === '#jeu') hide(); else show();
})();
