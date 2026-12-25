// Le narrateur du livre « Les romans ». Pour réécrire ses quatre pages, c'est ici.
// Cette fonction tourne dans le navigateur, au moment où on ouvre le livre.

interface Visite {
  heure: string; // par exemple « 21 h 05 »
  moment: string; // par exemple « vendredi soir »
  telephone: boolean; // vrai si on lit sur un petit écran
}

export function pagesDuNarrateur({ heure, moment, telephone }: Visite): string[] {
  return [
    `Il est ${heure}, ${moment}. Quelqu'un arrive devant une étagère et choisit le livre vert.`,
    `${telephone ? 'Cette personne lit sur son téléphone, le pouce en suspens.' : 'Cette personne lit sur un grand écran, la main sur la souris.'} Elle se demande si le narrateur la voit.`,
    'Le narrateur, lui, lit des romans et des mangas. Il a commencé Tomelier pour ranger les siens.',
    'La suite se passe plus bas. À moins que cette personne ne préfère ouvrir un autre livre.',
  ];
}

// L'heure et le moment de la journée, à partir de l'horloge du visiteur.
export function maintenant(date = new Date()): Pick<Visite, 'heure' | 'moment'> {
  const jour = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'][date.getDay()];
  const h = date.getHours();
  const moment =
    h < 5 ? `${jour}, en pleine nuit` : h < 12 ? `${jour} matin` : h < 18 ? `${jour} après-midi` : `${jour} soir`;
  const heure = `${h} h ${String(date.getMinutes()).padStart(2, '0')}`;
  return { heure, moment };
}
