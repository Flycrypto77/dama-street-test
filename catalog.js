/* Dama Street : catalogue des pions. Données seulement, aucune règle ici (les règles sont dans engine.js).
   status : 'implemented' = pouvoir écrit dans le moteur ; 'planned' = à écrire ; 'to-define' = règle à trancher d'abord.
   Les matières sont neutres : la couleur d'équipe (Bleu / Orange) est appliquée au rendu.
   Prix, rareté et images finales : à définir après les tests d'équilibre. */
const CATALOG = [
  { type: 'soldier', series: 1, name: 'Soldat rebelle', power: 'Base', status: 'implemented',
    summary: 'Le pion de base : avance d’un point, ou va de côté, et prend par saut.',
    label: 'Soldat', hint: 'pion de base : un pas, prise par saut',
    look: { silhouette: 'fantassin trapu, chapeau à large bord, bandana, arme courte', material: 'acier brossé gris-bleu', awake: 'même silhouette, flammes d’énergie et insigne éveillé' } },
  { type: 'knight', series: 1, name: 'Cavalier mécanique', power: 'Bond', status: 'to-define',
    summary: 'Bond en L par-dessus les obstacles, capture à l’arrivée.',
    note: 'Le « L » n’existe pas sur un plateau de lignes : à redéfinir (ex. deux pas sur une ligne puis un pas sur une autre).',
    look: { silhouette: 'buste de cheval mécanique profilé vers l’avant, sur socle', material: 'alliage cuivré doré', awake: 'même buste, ailes géométriques déployées, halo d’énergie' } },
  { type: 'joker', series: 1, name: 'Joker', power: 'Dynamite', status: 'implemented',
    summary: 'Pion souriant qui avance en zigzag et prend à l’épée de pirate. Il lance aussi une dynamite sur un jeton adverse à 2 points, par-dessus ce qui est entre les deux : le jeton disparaît.',
    label: 'Joker', hint: 'lance une dynamite sur un adverse à 2 points, par-dessus les jetons entre les deux (cible cerclée en rouge)',
    note: 'Définition proposée, à confirmer : portée exactement 2 sur une ligne, le Joker ne bouge pas. Le vol de rôle est abandonné.',
    look: { silhouette: 'buste de bouffon, col pointu, bonnet à grelots', material: 'métal satiné argent gris', awake: 'même buste, tourbillon d’énergie, ornements actifs' } },
  { type: 'white_queen', series: 1, name: 'Reine blanche', power: 'Protection', status: 'implemented',
    summary: 'Née d’une promotion. Glisse dans toutes les directions ; les alliés collés à elle ne peuvent pas être pris.',
    label: 'R. blanche', hint: 'glisse dans toutes les directions ; les alliés collés à elle ne peuvent pas être pris (elle, si)',
    note: 'Choisie avant la partie, elle apparaît quand un jeton arrive au bout du damier. Protection contre toute prise (saut, tir, assassin) tant que l’allié est sur un point voisin.',
    look: { silhouette: 'pièce élancée, fuselée, facettes géométriques, couronne fine', material: 'céramique ou métal blanc nacré et argent', awake: 'couronne rayonnante, anneau de lumière blanche' } },
  { type: 'black_queen', series: 1, name: 'Reine noire', power: 'Vol et foudre', status: 'implemented',
    summary: 'Née d’une promotion. Vole dans toutes les directions et prend de loin, comme une dame ; chaque prise est un coup de foudre.',
    label: 'R. noire', hint: 'vole dans toutes les directions et prend un adverse de loin sur une ligne dégagée (foudre)',
    note: 'Choisie avant la partie, elle apparaît quand un jeton arrive au bout du damier.',
    look: { silhouette: 'pièce haute, anguleuse, pointes acérées, couronne crénelée', material: 'obsidienne noire mate', awake: 'pointes amplifiées, aura violette sombre' } },
  { type: 'core', series: 1, name: 'Noyau stratège', power: 'Promotion à distance', status: 'planned',
    summary: 'Peut promouvoir un allié à distance.',
    note: 'Préciser la portée et si le pouvoir sert une seule fois.',
    look: { silhouette: 'palet circulaire bas gravé d’une rose des vents et d’engrenages', material: 'bronze vieilli et acier', awake: 'noyau central surélevé, anneau orbital, lueur d’énergie' } },

  { type: 'sniper', series: 2, name: 'Sniper', power: 'Tir de précision', status: 'implemented',
    summary: 'Capture un jeton adverse à 2 ou 3 points sur une ligne dégagée, sans bouger.',
    label: 'Sniper', hint: 'tire sur un adverse à 2 ou 3 points, sans bouger (cible cerclée en rouge)',
    look: { silhouette: 'jeton bleu foncé avec viseur laser', material: 'métal sombre', awake: 'le viseur se déploie en un long canon lumineux' } },
  { type: 'temporal_mage', series: 2, name: 'Mage temporel', power: 'Manipulation temporelle', status: 'to-define',
    summary: 'Effet borné sur le temps.',
    note: 'Pas de tour supplémentaire (trop fort). Options : annuler le dernier déplacement d’un point, ou déplacer d’un point un allié adjacent.',
    look: { silhouette: 'jeton translucide avec sablier en suspension', material: 'verre', awake: 'le sablier explose en poussière d’étoiles' } },
  { type: 'sentinel_tank', series: 2, name: 'Tank sentinelle', power: 'Mur de fer', status: 'to-define',
    summary: 'Bloque les ennemis adjacents ; difficile à capturer.',
    note: 'Règle au tour par tour à trancher : ignore la première capture subie, ou ne peut être pris qu’après avoir été exposé au tour précédent.',
    look: { silhouette: 'jeton large et bas, forteresse miniature', material: 'alliage gris-bleu', awake: 'boucliers d’énergie hexagonaux tout autour' } },
  { type: 'phantom_assassin', series: 2, name: 'Assassin fantôme', power: 'Marche ombrale', status: 'implemented',
    summary: 'Passe par-dessus les jetons adverses et capture un jeton adverse jusqu’à 2 points ; bloqué par ses alliés.',
    label: 'Assassin', hint: 'traverse les adverses, prend jusqu’à 2 points',
    note: 'Définition choisie : traverse les adversaires seulement, pas les alliés. À confirmer.',
    look: { silhouette: 'tireur au chapeau de paille et au bandana, gros fusil, sur socle', material: 'acier bleuté patiné', awake: 'flammes bleues, couronne sur le chapeau, armure runique' } },
  { type: 'druid', series: 2, name: 'Druide évolutif', power: 'Métamorphose', status: 'planned',
    summary: 'Gagne le pouvoir du jeton qu’il vient de capturer.',
    note: 'À écrire en dernier, une fois les autres pouvoirs stables.',
    look: { silhouette: 'jeton en forme de graine ou de chrysalide', material: 'bois et résine', awake: 'émerge en créature sylvestre cornue' } },
  { type: 'berserker', series: 2, name: 'Berserker', power: 'Frénésie', status: 'to-define',
    summary: 'Enchaîne obligatoirement les prises.',
    note: 'Fait doublon avec la règle de base : à redéfinir.',
    look: { silhouette: 'visage hurlant, deux haches croisées', material: 'métal rouge orangé', awake: 'aura de rage rouge sang' } },

  { type: 'lasso', series: 3, name: 'Cowboy', power: 'Deux pistolets', status: 'implemented',
    summary: 'Tire de ses deux pistolets sur un ou deux jetons adverses collés à lui, sans bouger.',
    label: 'Cowboy', hint: 'tire sur un ou deux adverses collés à lui, sans bouger (touche une cible, puis la seconde)',
    note: 'Définition proposée, à confirmer : jetons voisins sur une ligne ; s’il y en a plusieurs, on choisit la paire. Le lasso est abandonné.',
    look: { silhouette: 'cow-boy masqué, long manteau, lasso en bandoulière, couteau et pistolet, sur socle', material: 'bronze sombre et acier', awake: 'halo chaud (version provisoire, à remplacer par un rendu dédié)' } },

  // Récompense du grade Grand Maître : jamais en vente, il se débloque à 5 500 points de grade.
  { type: 'grand_maitre', series: 4, name: 'Grand Maître', power: 'Retour arrière', status: 'implemented', reward: 'grand_maitre',
    summary: 'Quand il est menacé, il remonte le temps : il revient sur la case d’où il vient, jusqu’à 2 fois par partie.',
    label: 'G. Maître', hint: 'menacé ? il revient sur sa case précédente (2 fois par partie, case libre obligatoire)',
    note: 'Récompense du grade Grand Maître (5 500 points), jamais vendu en boutique. Il faut qu’un adversaire puisse le prendre au prochain coup, et que sa case précédente soit libre.',
    look: { silhouette: 'maître de rue, long manteau noir et or, casquette, médaille au col, horloge de sable au dos', material: 'acier noir et or', awake: 'halo doré, aiguilles d’horloge qui tournent à l’envers' } },

  // Récompense du grade Maître : un personnage « style », sans pouvoir.
  { type: 'skater', series: 4, name: 'Skateur', power: 'Aucun (style)', status: 'implemented', reward: 'maitre',
    summary: 'Un look de rue sans pouvoir : il se déplace et prend comme le pion de base.',
    label: 'Skateur', hint: 'pion de base : un pas, prise par saut (look de rue)',
    note: 'Récompense du grade Maître (3 600 points), jamais vendu en boutique.',
    look: { silhouette: 'skateur en sweat à capuche et bonnet, skate sous le bras', material: 'tissu vert sauge et acier', awake: 'halo vert, roues lumineuses' } },

  // Récompense du grade Légendaire : le personnage exclusif.
  { type: 'basketteur', series: 4, name: 'Basketteur n°1', power: 'Tir à 3 points', status: 'implemented', reward: 'legendaire',
    summary: 'Le basketteur au maillot n°1 : il tire un ballon sur un adversaire à exactement 3 points sur une ligne, par-dessus ce qui se trouve entre les deux.',
    label: 'Basketteur', hint: 'tire à 3 points sur un adverse à exactement 3 points, par-dessus les jetons entre les deux (cible cerclée en rouge)',
    note: 'Récompense du grade Légendaire (8 000 points), exclusive : jamais vendu en boutique.',
    look: { silhouette: 'basketteur en maillot n°1, bandeau, ballon orange sous le bras', material: 'maillot du camp, chaussures dorées', awake: 'halo doré, ballon enflammé' } }
];

// Images des pions (rendus fournis). card = grande image pour la fiche et la boutique, med = médaillon carré pour le plateau.
// base = pion endormi, awake = pion éveillé. Le Sniper est un rendu 3D réalisé ici (provisoire, à remplacer par un rendu dédié).
for (const type of ['black_queen', 'white_queen', 'joker', 'phantom_assassin', 'knight', 'lasso', 'sniper', 'grand_maitre', 'skater', 'basketteur']) {
  const entry = CATALOG.find(p => p.type === type);
  entry.art = {};
  for (const kind of ['card', 'med']) entry.art[kind] = { base: `art/${type}-base-${kind}.webp`, awake: `art/${type}-awake-${kind}.webp` };
}

const CATALOG_BY_TYPE = Object.fromEntries(CATALOG.map(p => [p.type, p]));

if (typeof module !== 'undefined') module.exports = { CATALOG, CATALOG_BY_TYPE };
