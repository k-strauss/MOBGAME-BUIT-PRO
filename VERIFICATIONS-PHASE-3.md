# Vérifications — Phase 3 : éditeur de scènes 2D

## Fonctions implémentées
- Canvas de scène 2D de 720 × 1280.
- Ajout de rectangles, cercles et textes.
- Sélection sur le canvas et dans la hiérarchie.
- Déplacement et redimensionnement par souris ou tactile.
- Inspecteur : nom, position X/Y, largeur, hauteur, rotation, couleur, contenu texte, visibilité et verrouillage.
- Création et changement entre plusieurs scènes.
- Duplication et suppression d'objets.
- Grille visuelle et zoom.
- Annuler/rétablir avec boutons.
- Sauvegarde automatique des modifications dans IndexedDB.

## Vérifications statiques effectuées
- Syntaxe JavaScript : OK.
- Références des sélecteurs JavaScript vers les identifiants HTML : aucune référence manquante.
- Contrôles de scène, boutons d'historique et duplication présents.
- Pointer Events et capture du pointeur présents.
- IndexedDB et sauvegarde différée présents.
- Aucune dépendance externe ajoutée.

## Limites
- Le runtime de jeu n'existe pas encore : Play reste désactivé.
- Le canvas représente l'éditeur, pas encore le rendu final du jeu exporté.
- La sélection multiple, le gizmo de rotation, copier/coller et l'aimantation configurable ne sont pas inclus.
- Les tests physiques sur Android, iOS et ordinateur restent à effectuer.

## Tests manuels à effectuer sur Android
1. Créer ou ouvrir un projet.
2. Ajouter un rectangle, un cercle et un texte.
3. Déplacer un objet avec le doigt et le redimensionner par sa poignée en bas à droite.
4. Modifier les propriétés dans l'inspecteur.
5. Ouvrir Hiérarchie sur mobile et sélectionner un objet.
6. Créer une deuxième scène, passer de l'une à l'autre et vérifier que chaque scène conserve ses objets.
7. Dupliquer puis supprimer un objet.
8. Utiliser Annuler et Rétablir.
9. Revenir à l'accueil, rouvrir le projet et vérifier la persistance des scènes et objets.
10. Exporter une sauvegarde JSON puis la réimporter.

## Conclusion
Le socle de l'éditeur de scènes est implémenté et les vérifications statiques passent. La phase ne doit pas être déclarée entièrement validée avant les essais manuels sur les appareils cibles.
