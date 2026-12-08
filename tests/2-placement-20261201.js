window.TEST = {
  "id": "2-placement-20261201",
  "title": "Où en es-tu sur « Les couleurs » ?",
  "intro": "Dix minutes pour repérer ce que tu sais déjà sur les couleurs : on n'enseignera que le reste. « Je ne sais pas » est une bonne réponse quand c'est vrai.",
  "items": [
    {
      "type": "categorize", "lesson": "2.1.1",
      "question": "Range chaque couleur : neutre qui sert de base à une garde-robe homme, ou couleur d'accent ?",
      "categories": [
        { "name": "Neutre de base", "items": ["Bleu marine", "Gris clair", "Blanc cassé", "Marron chocolat", "Beige"] },
        { "name": "Couleur d'accent", "items": ["Rouge vif", "Jaune moutarde", "Orange", "Vert pomme"] }
      ],
      "explain": "La base d'une garde-robe homme : les gris et blancs, les marrons et beiges, les bleus (marine surtout). Les couleurs vives servent d'accents."
    },
    {
      "type": "truefalse", "lesson": "2.1.1",
      "question": "Vrai ou faux ?",
      "statements": [
        { "text": "Le noir uni est le neutre le plus polyvalent d'une garde-robe homme.", "answer": false },
        { "text": "Le bleu marine joue le rôle d'un neutre, même s'il a une teinte visible.", "answer": true },
        { "text": "Le marron n'est pas sur le cercle chromatique : il naît d'un mélange de couleurs.", "answer": true }
      ],
      "explain": "Le Gentleman's Gazette juge le gris et le blanc bien plus polyvalents que le noir uni. Le marine fait le travail d'un neutre ; le marron vient d'un mélange."
    },
    {
      "type": "choice", "lesson": "2.1.2",
      "question": "Pantalon gris, chemise blanche, veste marine. Tu veux ajouter de la couleur. Le plus sûr ?",
      "options": ["Une seule petite pièce colorée", "Trois pièces vives, trois couleurs", "Toute la tenue en vif"],
      "answer": 0,
      "explain": "Les neutres servent de toile de fond : une seule pièce colorée ressort et reste facile à porter. Plusieurs couleurs vives se disputent l'attention."
    },
    {
      "type": "choice", "lesson": "2.1.2",
      "question": "Tu veux que ta couleur d'accent attire le regard vers ton visage. Où la places-tu ?",
      "options": ["Chemise ou écharpe, près du visage", "Chaussettes, loin du visage, en bas", "Ceinture, au milieu du corps, discrète"],
      "answer": 0,
      "explain": "La couleur dirige le regard des autres. Un accent près du visage (col, écharpe, pochette) y ramène l'attention."
    },
    {
      "type": "order", "lesson": "2.2.1",
      "question": "Range ces couleurs de la plus claire à la plus foncée (leur « valeur »).",
      "items": ["Blanc cassé", "Beige", "Gris moyen", "Bleu marine"],
      "explain": "La valeur, c'est le degré de clair ou de foncé d'une couleur, indépendamment de sa teinte. C'est elle qui fait le contraste d'une tenue."
    },
    {
      "type": "choice", "lesson": "2.2.1",
      "question": "Peau claire, cheveux très foncés : un fort contraste naturel. Quelle tenue s'y accorde le mieux ?",
      "options": ["Chemise blanche, veste marine foncée", "Chemise beige, veste camel claire", "Chemise grise, veste grise moyenne"],
      "answer": 0,
      "explain": "On accorde le contraste de la tenue au contraste entre peau et cheveux : fort contraste naturel, tenue contrastée (clair contre foncé)."
    },
    {
      "type": "hotspot", "lesson": "2.2.2",
      "question": "Sur ce cercle chromatique, touche la couleur complémentaire du bleu : celle qui contraste le plus avec lui.",
      "image": "assets/img/cercle-chromatique-ryb.svg",
      "alt": "Cercle chromatique à 12 couleurs, du jaune en haut, puis orange, rouge, violet, bleu et vert dans le sens des aiguilles d'une montre.",
      "zone": { "x": 69.5, "y": 26.9, "w": 15, "h": 15 },
      "explain": "Les complémentaires sont face à face sur le cercle : bleu et orange, rouge et vert, jaune et violet. C'est le contraste de couleur le plus fort possible."
    },
    {
      "type": "cloze", "lesson": "2.2.2",
      "question": "Complète.",
      "text": "Deux couleurs face à face sur le cercle chromatique sont dites [[]]. Une tenue faite de plusieurs nuances d'une même couleur (marine, bleu moyen, bleu ciel) est un [[]].",
      "blanks": [
        ["complémentaires", "complementaires", "complémentaire"],
        ["camaïeu", "camaieu", "camaïeux", "ton sur ton", "monochrome"]
      ],
      "explain": "Complémentaires : face à face, contraste maximal. Camaïeu : une seule teinte, plus claire ou plus foncée, l'harmonie la plus facile à réussir."
    },
    {
      "type": "truefalse", "lesson": "2.3.1",
      "question": "Vrai ou faux, sur la colorimétrie « par saisons » ?",
      "statements": [
        { "text": "Carole Jackson, qui a popularisé les quatre saisons, les qualifiait elle-même d'« artifice commode ».", "answer": true },
        { "text": "Une étude de 2007 a relevé des incohérences entre les palettes de plusieurs systèmes de colorimétrie.", "answer": true },
        { "text": "Les quatre saisons reposent sur des mesures scientifiques validées.", "answer": false }
      ],
      "explain": "Les saisons viennent d'Itten et de Carole Jackson (1980), qui parlait elle-même d'« artifice commode ». Aucune validation scientifique des quatre saisons."
    },
    {
      "type": "choice", "lesson": "2.3.1",
      "question": "Parmi ces idées de colorimétrie, laquelle est la mieux étayée par les études récentes ?",
      "options": ["Le sous-ton chaud ou froid", "Les douze saisons très détaillées", "Les quatre saisons très strictes"],
      "answer": 0,
      "explain": "Des études récentes trouvent que l'opposition chaud/froid décrit mieux les couleurs qui vont à quelqu'un que les quatre saisons, jugées arbitraires."
    },
    {
      "type": "choice", "lesson": "2.3.2",
      "question": "Tu construis la palette de ta garde-robe capsule. Quelle structure choisis-tu ?",
      "options": ["Base de neutres, un ou deux accents", "Base de couleurs vives, sans aucun neutre", "Une couleur différente pour chacune des pièces"],
      "answer": 0,
      "explain": "Une base de neutres qui s'associent tous entre eux, plus un ou deux accents : c'est ce qui rend une capsule polyvalente."
    },
    {
      "type": "multi", "lesson": "2.3.2",
      "question": "Coche les méthodes qui aident vraiment à choisir des couleurs qui te vont.",
      "options": ["Reprendre la couleur de tes yeux", "Caler le contraste sur le tien", "Suivre les couleurs à la mode", "Porter uniquement ta saison de colorimétrie"],
      "answers": [0, 1],
      "explain": "Deux méthodes simples : faire écho à une de tes couleurs naturelles (yeux, cheveux, peau) et accorder le contraste de la tenue au tien."
    }
  ]
};
