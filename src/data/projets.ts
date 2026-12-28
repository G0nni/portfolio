// Les sites faits pour d'autres, dans « Fait pour les autres ».
// Pour en ajouter un : une image dans src/assets, puis une entrée ici.
// Les projets vont par deux ; s'il en reste un seul à la fin, il prend toute la largeur.

import type { ImageMetadata } from 'astro';
import soso from '../assets/soso.jpg';
import eva from '../assets/eva.jpg';
import clement from '../assets/clement.jpg';
import dylan from '../assets/dylan.jpg';

export interface Projet {
  nom: string;
  texte: string;
  lien: string; // l'adresse complète ; le lien affiche l'adresse sans https://
  image: ImageMetadata;
  alt: string;
}

export const projets: Projet[] = [
  {
    nom: 'Soso Dedeck',
    texte: 'Illustratrice, et une amie. Son portfolio, avec ses albums et sa page de commissions.',
    lien: 'https://soso-dedeck.fr',
    image: soso,
    alt: "Page d'accueil de soso-dedeck.fr",
  },
  {
    nom: 'Eva Cros',
    texte: 'Relation client et événementiel, et ma sœur. Son parcours, ses projets et son CV au même endroit.',
    lien: 'https://eva-cros.fr',
    image: eva,
    alt: "Page d'accueil de eva-cros.fr",
  },
  {
    nom: 'Clément Métois',
    texte: 'Ingénieur DevOps, et un ami. Son CV en ligne, monté comme un dossier confidentiel.',
    lien: 'https://cv.nilux.app',
    image: clement,
    alt: "Page d'accueil de cv.nilux.app",
  },
  {
    nom: 'Dylan Lefebvre',
    texte: 'Administrateur systèmes et réseaux, et un ami. Son CV en fiche de personnage de jeu de rôle.',
    lien: 'https://g0nni.github.io/dylan-lefebvre-portfolio',
    image: dylan,
    alt: "Page d'accueil du portfolio de Dylan Lefebvre",
  },
];
