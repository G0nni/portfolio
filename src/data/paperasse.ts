// Les feuilles de la « Collection Paperasse », dans l'atelier.
// Pour en ajouter une : une entrée ici. Chaque ligne de `texte` passe à la ligne.

export interface Feuille {
  nom: string;
  lien: string;
  fond: string; // couleur du papier
  angle: number; // en degrés, pour qu'elle soit un peu de travers
  chiffre?: string; // en gros, avant le texte
  texte: string[];
  tampon?: boolean; // le tampon rouge en bas à droite
}

export const feuilles: Feuille[] = [
  {
    nom: 'Réunion-mètre',
    lien: 'https://g0nni.github.io/collection-paperasse/reunion-metre/',
    fond: '#f4efe4',
    angle: -2,
    chiffre: '247,80 €',
    texte: ['dont zéro décision prise'],
  },
  {
    nom: 'Juré Craché',
    lien: 'https://g0nni.github.io/collection-paperasse/jure-crache/',
    fond: '#dce4d8',
    angle: 1.5,
    texte: ['Kevin arrivera en retard samedi. Enjeu : un kebab.'],
    tampon: true,
  },
  {
    nom: 'Le SAV de ta vie',
    lien: 'https://g0nni.github.io/collection-paperasse/sav-de-ta-vie/',
    fond: '#f3e9d6',
    angle: -1,
    texte: ['Support niveau 1 : toi.', 'Support niveau 2 : toi, mais fatigué.'],
  },
];

export const collection = 'https://g0nni.github.io/collection-paperasse/';
