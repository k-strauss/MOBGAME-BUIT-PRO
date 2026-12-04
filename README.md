# MOBGAME-BUIT-PRO

MOBGAME-BUIT PRO est un projet d'éditeur et de moteur de jeux 2D pensé pour les téléphones et le navigateur.

## Démarrage

Ouvre **[index.html](./index.html)** dans un navigateur compatible pour découvrir la première version de l'éditeur.

## État du projet

- [x] Plan complet des neuf étapes : [PLAN-DE-DEVELOPPEMENT.md](./PLAN-DE-DEVELOPPEMENT.md)
- [x] Première version de l'éditeur (étape 1) créée dans `index.html`
- [ ] Tests sur différents navigateurs et téléphones
- [x] Première version des contrôles mobiles (étape 2) créée dans `index.html` ; tests tactiles à effectuer
- [x] Première version de la physique avancée (étape 3) créée dans `index.html` ; tests de jeu à effectuer
- [ ] Étapes 4 à 9

## Étape 1 — Éditeur de base

La première version comprend :
- une interface adaptée aux écrans mobiles ;
- une liste d'objets avec Joueur, Sol et ajout de Pièce ;
- un aperçu Canvas 360 × 400 ;
- un inspecteur pour la couleur, la taille, la vitesse et la position X du joueur ;
- une simulation avec gravité, sol et saut tactile ;
- les commandes PLAY et STOP.

Les tests réels dans les navigateurs mobiles restent à effectuer. Cette version est un premier socle de développement, pas encore le moteur complet.

## Technologies

HTML, CSS et JavaScript natifs. Aucune bibliothèque externe.

## Étape 2 — Contrôles mobiles

La deuxième version ajoute :
- les boutons tactiles gauche et droite ;
- un bouton SAUT ;
- un joystick virtuel avec déplacement du pouce ;
- la prise en charge du multi-touch pour avancer et sauter en même temps ;
- la gestion du relâchement et de l'annulation du toucher pour éviter les commandes bloquées.

La validation sur un vrai téléphone reste à effectuer. L'étape 2 est développée, mais pas encore déclarée validée.

## Étape 3 — Physique avancée

La troisième version ajoute :
- les collisions avec les bords de la zone de jeu, le sol et le dessus/côtés des plateformes ;
- le double saut (deux sauts avant de retoucher une surface) ;
- des plateformes fixes, mobiles, tombantes et rebondissantes ;
- une pente de démonstration suivie par les pieds du personnage ;
- l'ajout et la configuration de plateformes dans l'inspecteur (position, largeur et comportement).

La syntaxe JavaScript a été vérifiée. Les essais de gameplay sur navigateur et téléphone restent nécessaires : l'étape 3 est développée, mais pas encore validée.
