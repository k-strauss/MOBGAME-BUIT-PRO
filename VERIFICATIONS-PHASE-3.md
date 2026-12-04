# Vérifications — Phase 3 : éditeur de scènes

## Fonctions implémentées
- Canvas 2D de scène avec taille logique 720 × 1280.
- Ajout de rectangles, cercles et objets texte.
- Sélection d'un objet au toucher ou à la souris.
- Sélection depuis la hiérarchie.
- Déplacement direct sur la scène.
- Redimensionnement par la poignée en bas à droite de l'objet sélectionné.
- Grille visuelle activable/désactivable.
- Zoom d'interface par boutons.
- Hiérarchie mise à jour lors de l'ajout et de la suppression.
- Inspecteur : nom, position X/Y, largeur, hauteur, rotation, couleur, contenu texte, visibilité et verrouillage.
- Sauvegarde des modifications dans le projet IndexedDB après un court délai et via le bouton Enregistrer.
- Suppression de l'objet sélectionné.

## Vérifications statiques effectuées
- Syntaxe JavaScript : vérifiée avec le parseur JavaScript.
- Identifiants HTML utilisés par JavaScript : références vérifiées lors de l'intégration.
- Présence du Canvas, de la hiérarchie et de l'inspecteur : vérifiée.
- Pas de bibliothèque externe ajoutée.

## Tests manuels encore nécessaires
Sur Android et sur ordinateur :
1. Ouvrir un projet existant ou en créer un.
2. Ajouter un rectangle, un cercle et un texte.
3. Sélectionner les objets en touchant directement la scène.
4. Déplacer chaque objet.
5. Agrandir/réduire un objet avec sa poignée en bas à droite.
6. Sélectionner un objet depuis la hiérarchie.
7. Modifier son nom, sa position, sa taille, sa rotation et sa couleur dans l'inspecteur.
8. Masquer/verrouiller un objet, puis le rendre visible/déverrouiller.
9. Supprimer un objet.
10. Enregistrer, revenir à l'accueil et rouvrir le projet pour vérifier la persistance.

## Limites
- Le zoom actuel agrandit/réduit la vue de l'éditeur ; il ne modifie pas les coordonnées du projet.
- Le redimensionnement utilise une poignée diagonale en bas à droite.
- Les objets sont des formes simples dessinées sur Canvas 2D ; les images importées, les sprites et les composants ne sont pas encore disponibles.
- La rotation peut être modifiée par champ numérique dans l'inspecteur, mais aucun gizmo de rotation n'est fourni.
- Pas encore de sélection multiple, copier/coller, annuler/rétablir, groupes ou scènes multiples éditables.
- Aucun test réel sur appareil Android/iOS n'a été exécuté depuis cet environnement.
- Le runtime de jeu, la physique, MOBScript et le moteur de rendu de jeu restent des phases ultérieures.

## Conclusion
La base de l'éditeur de scènes 2D est ajoutée au dépôt. La validation fonctionnelle complète reste conditionnée aux essais manuels sur les navigateurs cibles.
