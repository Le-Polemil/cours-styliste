# Notes de l'enseignant

## Préférences
- Français, tutoiement.
- 1-2 h/semaine : une leçon = ~15-20 min + un exercice réel sur sa propre garde-robe.
- Gratuit uniquement (livres payants mentionnés seulement comme option).
- Hypothèse à confirmer : les sources en anglais sont acceptables (les meilleures sources gratuites sont anglophones ; aucune communauté francophone fiable trouvée).

- Évite le retoucheur, achète beaucoup sur Vinted (cf. learning-records/0002) : privilégier « acheter juste » à « faire retoucher ». Garder la notion de retouchable pour le futur conseil client.

## Points de départ déclarés (cf. learning-records/0001)
Bloque sur : associer les pièces, couleurs, coupes/tailles. Style à définir mais pas cité comme blocage principal.

## Parcours
Le programme fait foi : `course-data.js` (rendu par `course.html`). Colorimétrie saisonnière / morphologie : à aborder avec un regard critique (cf. RESOURCES).

## Répétition espacée
Chaque nouvelle leçon commence par 2-3 blocs `quiz` de rappel sur les leçons précédentes.

## Composants (pages de reference/ uniquement)
- `assets/reference.css` : complément de `assets/course.css` pour les fiches (tableaux, pastilles, boutons, impression).
- `assets/audit.js` : audit de vêtements configurable (points de contrôle + règle retouchable/non) → verdict. Réutilisable pour les pantalons.
- `assets/measure-compare.js` : comparateur étalon vs annonce (mesures à plat, tolérances configurables) → verdict. Réutilisable pour les pantalons.
- `assets/copy.js` : bouton « Copier » (message type au vendeur).

## Tolérances du comparateur
Aucune source fiable ne donne de tolérance chiffrée (Derek Guy : « starting point », pas de chiffres). Les seuils (épaules ±1 cm, poitrine/longueur/manche ±2 cm) sont un point de départ assumé, à recalibrer avec les retours d'achats réels de l'apprenant.

## Passage au modèle /learn (2026-12-01 → 02)
- Programme : `course-data.js` (7 unités, 46 leçons de socle).
- Leçons au format du modèle : `lessons/1.1.1.js` (fit des hauts) et `lessons/1.3.1.js` (mesures à plat). Les premières versions HTML sont dans `archive/`.
- Le modèle n'accepte ni HTML ni composant interactif dans une leçon : l'audit et le comparateur vivent dans `reference/outils-fit.html` (composants `assets/audit.js`, `assets/measure-compare.js`, `assets/copy.js`, sur les variables de `assets/course.css`).
- Fiches et outils de `reference/` : `assets/course.css` (modèle, ne jamais modifier) + `assets/reference.css` (tableaux, pastilles, boutons).
- Le cercle chromatique `assets/img/cercle-chromatique-ryb.svg` du test 2-placement a été dessiné, pas sourcé : à remplacer par une image sous licence (Wikimedia Commons) au prochain test, avec l'accord de l'apprenant pour le téléchargement.
