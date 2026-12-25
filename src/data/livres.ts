// Les quatre livres de l'étagère. Pour changer une phrase ou une taille, c'est ici.
// Les couleurs de la page quand un livre est ouvert sont dans src/styles/refonte.css.

export interface Livre {
  id: string;
  titre: string;
  phrase: string; // remplace la phrase d'accueil quand le livre est ouvert
  couleur: string; // couleur du dos
  largeur: number; // part de la largeur de l'étagère
  hauteur: number; // en % de la hauteur de l'étagère
  icone: string; // tracé SVG, dans un cadre de 26 x 24
}

// La phrase du haut de page quand aucun livre n'est ouvert.
export const accueil =
  "Je fais des sites et des applis, près de Tarbes ou à distance. En ce moment, surtout Tomelier.";

export const livres: Livre[] = [
  {
    id: 'web',
    titre: 'Le web',
    phrase: "Voilà ce qu'il y a sous cette page. Tu peux descendre, c'est ouvert jusqu'en bas.",
    couleur: '#a8324b',
    largeur: 88,
    hauteur: 86,
    icone: 'M9 6 3 12l6 6M17 6l6 6-6 6',
  },
  {
    id: 'romans',
    titre: 'Les romans',
    phrase: "Je lis des romans et des mangas. J'ai commencé Tomelier pour ranger les miens.",
    couleur: '#26785f',
    largeur: 106,
    hauteur: 100,
    icone: 'M13 6C10 4 6 4 3 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1zM13 6v14',
  },
  {
    id: 'jrpg',
    titre: 'Les JRPG',
    phrase: "Parle-moi de n'importe quel JRPG de 80 heures.",
    couleur: '#7450aa',
    largeur: 78,
    hauteur: 78,
    icone: 'M10 4h6v5h5v6h-5v5h-6v-5H5V9h5z',
  },
  {
    id: 'dessin',
    titre: 'Le dessin',
    phrase: 'Je dessine autant que je code.',
    couleur: '#a3501a',
    largeur: 94,
    hauteur: 92,
    icone: 'M4 21l2-6L18 3l4 4L10 19zM15 6l4 4',
  },
];
