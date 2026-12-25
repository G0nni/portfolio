// Les quêtes du livre « Les JRPG ». L'avancement est gardé ici, le temps de la visite :
// rien n'est enregistré, un rechargement de la page repart de zéro.
//
// Pour valider une quête depuis n'importe quel morceau de la page :
//   import { valider } from '../scripts/quetes';
//   valider('serie');

export const quetes = [
  { id: 'livres', nom: 'Ouvrir les quatre livres' },
  { id: 'dessin', nom: 'Laisser un dessin' },
  { id: 'serie', nom: 'Compléter une série' },
  { id: 'recrue', nom: 'Recruter un coéquipier' },
] as const;

export type Quete = (typeof quetes)[number]['id'];

const faites = new Set<Quete>();

// Une quête validée le reste. Le livre des JRPG écoute l'événement « quete » pour se mettre à jour.
export function valider(id: Quete) {
  if (faites.has(id)) return;
  faites.add(id);
  document.dispatchEvent(new CustomEvent('quete', { detail: id }));
}

export const estFaite = (id: Quete) => faites.has(id);
export const toutesFaites = () => faites.size === quetes.length;
