# Portfolio, Nicolas Cros

Site portfolio de Nicolas Cros (Gonni), développeur web freelance près de Tarbes. Une seule page : un haut de page avec une étagère de livres à ouvrir, Tomelier, les sites faits pour les autres, l'atelier et le contact. Construit avec Astro, Tailwind CSS et TypeScript, sans framework JS.

## Commandes

Toutes les commandes s'exécutent depuis la racine du projet, dans un terminal :

| Commande | Action |
| :--- | :--- |
| `npm install` | Installe les dépendances |
| `npm run dev` | Démarre le serveur de développement sur `localhost:4321` |
| `npm run build` | Génère le site statique dans `./dist/` |
| `npm run preview` | Prévisualise le build localement avant déploiement |

## Où trouver quoi

| Dossier | Contenu |
| :--- | :--- |
| `src/pages/` | L'accueil, les mentions légales et la page 404 |
| `src/components/` | Une section ou un livre par composant (Hero, Web, Romans, Jrpg, Dessin, Tomelier…) |
| `src/data/` | Les textes qui changent souvent : livres, romans, projets, Collection Paperasse |
| `src/scripts/quetes.ts` | Les quêtes du livre JRPG, partagées entre les composants |
| `src/styles/refonte.css` | Les couleurs, qui changent avec le livre ouvert (`<html data-livre="...">`) |
| `src/assets/` | Les images, optimisées au build |
| `src/assets/polices/` | Gabarito et Fraunces, hébergées dans le site, avec leurs licences (SIL OFL 1.1) |
| `public/` | Favicon, image de partage, robots.txt |

Les polices sont déclarées dans `astro.config.mjs`, comme les redirections des anciennes pages (`/projets`, `/a-propos`, `/histoire`, `/contact`) vers l'accueil.

## Mise en ligne

Chaque push sur `master` construit le site et le publie sur GitHub Pages (`.github/workflows/deploy.yml`). Le travail se fait sur une autre branche.
