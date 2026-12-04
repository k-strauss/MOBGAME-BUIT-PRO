# MOBGAME-BUIT PRO — Plan complet de développement

**Propriétaire :** k-strauss  
**Dépôt :** https://github.com/k-strauss/MOBGAME-BUIT-PRO

> Feuille de route de référence. Les neuf étapes seront réalisées dans l'ordre. Une étape ne sera déclarée terminée qu'après vérification et validation.

## 1. Vision du projet

Créer un éditeur et un moteur de jeux 2D utilisables sur téléphone, dans un navigateur, sans installation et sans bibliothèque externe.

- Technologies du cœur : HTML, CSS et JavaScript natifs.
- Rendu 2D avec Canvas 2D.
- Interface française, conçue d'abord pour les petits écrans en portrait.
- Mode Zéro Code et langage MOBSCRIPT.
- Sauvegarde locale lorsque le navigateur l'autorise.
- Cible de 60 FPS avec qualité adaptative ; les performances dépendent du téléphone et de la complexité du jeu.
- Comptes, publication en ligne, partage hébergé et classements mondiaux nécessitent un backend sécurisé.
- Ne jamais demander ni enregistrer de mot de passe, jeton GitHub ou clé secrète dans le code.

## 2. Architecture cible

### Cœur du moteur
- Boucle de jeu avec requestAnimationFrame et gestion du temps delta.
- Rendu Canvas 2D.
- Système de scènes et de nœuds.
- Physique 2D, collisions et événements.
- Entrées tactiles et clavier.
- Ressources images, sons et polices.
- Audio via Web Audio API.
- Sauvegarde/chargement et gestion des erreurs.

### Éditeur visuel
- Interface mobile portrait.
- Trois zones : liste des objets, aperçu du jeu, propriétés.
- Panneaux repliables ou onglets pour rester utilisables sur petit écran.
- Barre supérieure avec nom du projet.
- Boutons PLAY et STOP accessibles.
- Ajout, sélection, duplication et suppression d'objets.

### Système de nœuds
Chaque nœud aura un identifiant, un nom, un type, un parent, des enfants, une position X/Y, une taille, une visibilité, un ordre d'affichage et des propriétés propres à son type.

Types prévus : Joueur, Ennemi, Sol, Plateforme, Pièce, Décor, Texte, Bouton, Caméra, Projectile, Particule et Audio.

### Organisation cible des fichiers
- index.html : point d'entrée de l'application.
- src/engine/ : boucle, rendu, scènes, nœuds, physique, entrées et audio.
- src/editor/ : interface, hiérarchie, inspecteur et aperçu.
- src/mobscript/ : analyseur et exécution de MOBSCRIPT.
- src/game/ : projet de démonstration.
- assets/ : ressources locales.
- README.md : présentation et utilisation.
- PLAN-DE-DEVELOPPEMENT.md : feuille de route.

**Règle de départ :** l'étape 1 sera livrée dans un seul index.html complet et autonome, comme demandé. La séparation en fichiers pourra être introduite plus tard sans perdre la possibilité de publier une version autonome.

---

# 3. Les neuf étapes

## ÉTAPE 1 — Éditeur de base

**Objectif :** première application mobile visible et testable, avec un personnage qui saute.

Interface :
- En-tête MOBGAME-BUIT PRO.
- Liste initiale : Joueur, Sol et bouton + Pièce.
- Canvas de référence 360 × 400, adapté à l'écran.
- Panneau de propriétés.
- Boutons PLAY et STOP.
- Mise en page portrait et commandes tactiles suffisamment grandes.

Objets et propriétés :
- Joueur dessiné avec un visage et des yeux.
- Sol dessiné dans le canvas.
- Pièce ajoutable et sélectionnable.
- Propriétés du joueur : couleur, taille, vitesse et position X.
- Les changements dans l'inspecteur sont visibles immédiatement.

Simulation :
- Gravité.
- Saut au toucher dans la zone de jeu.
- Collision simple avec le sol.
- PLAY démarre la simulation.
- STOP arrête la simulation et remet l'aperçu dans un état cohérent.

**Validation :** affichage sur Android, sélection des objets, propriétés fonctionnelles, gravité, saut, collision avec le sol, PLAY et STOP sans erreur bloquante.

**Livrable :** index.html complet et autonome.

## ÉTAPE 2 — Contrôles mobiles

- Boutons tactiles gauche, droite et SAUT.
- Joystick virtuel.
- Joystick pouvant apparaître à l'endroit où le doigt commence le geste.
- Multi-touch : déplacement et saut simultanés.
- Gestion de pointerdown, pointermove, pointerup et pointercancel.
- Boutons déplaçables et redimensionnables dans un mode de configuration.
- Prévention des défilements involontaires pendant le jeu.

**Validation :** le joueur court et saute avec deux doigts ; aucun contrôle ne reste bloqué après avoir levé le doigt ; les commandes restent utilisables sur petit écran.

## ÉTAPE 3 — Physique complète

- Collisions avec sol, murs et plateformes.
- Plateformes fixes, mobiles et qui tombent.
- Double saut configurable.
- Rebonds.
- Pentes avec contact stable.
- Glissade.
- Paramètres de gravité, accélération, vitesse et force de saut.
- Détection fiable des collisions, y compris à vitesse élevée autant que possible.

**Validation :** pas de traversée des plateformes dans les tests normaux ; plateformes mobiles fonctionnelles ; double saut respecté ; collisions stables sur différentes tailles d'écran.

## ÉTAPE 4 — Jeu complet

- Trois cœurs au départ.
- Dégâts et invincibilité temporaire d'une seconde.
- Mort, respawn et Game Over.
- Score et pièces à ramasser.
- Dix pièces dans le kit de démonstration.
- Ennemis qui patrouillent.
- Détection des contacts entre joueur, ennemis et pièces.
- Écran de victoire.
- Sons de saut, collecte, dégât et victoire.
- HUD : cœurs, score, pièces et temps.

**Validation :** une pièce ne peut être collectée qu'une fois ; dégâts et invincibilité fonctionnent ; le joueur peut perdre, gagner et recommencer ; le son peut être coupé.

## ÉTAPE 5 — Scènes et niveaux

- Scènes : Menu, Niveau 1, Niveau 2 et préparation du Boss.
- Au moins trois niveaux jouables.
- Passage d'une scène à une autre.
- Chargement et déchargement propres des objets.
- Format de projet prévu pour accueillir jusqu'à 100 niveaux, sans promettre des performances illimitées.
- Sauvegarde locale du meilleur score.
- Écran de sélection des niveaux et progression.

**Validation :** transitions sans duplication d'objets ; meilleur score conservé après rechargement si le stockage local est disponible ; chaque niveau possède un départ et une condition de fin.

## ÉTAPE 6 — MOBSCRIPT V1

Créer un langage lisible en français simplifié, sans demander aux utilisateurs d'écrire du JavaScript.

Cinq commandes initiales :
1. créer : créer un nœud.
2. bouger : déplacer un nœud.
3. quand touche : réagir à un contact.
4. jouer_son : jouer un son.
5. changer_scène : changer de scène.

Exemples indicatifs :
- créer pièce
- bouger joueur de 10
- quand joueur touche pièce -> score + 1
- jouer_son "saut"
- changer_scène "Niveau 2"

Sécurité et qualité :
- Analyseur limité à la grammaire MOBSCRIPT.
- Pas d'exécution de JavaScript arbitraire avec eval.
- Messages d'erreur en français avec numéro de ligne.
- Documentation et exemples intégrés.
- Mode visuel disponible sans écrire de code.

**Validation :** les cinq commandes fonctionnent ; les erreurs sont expliquées ; MOBSCRIPT ne peut pas accéder librement au navigateur ou aux données privées.

## ÉTAPE 7 — Effets et musique

- Particules : explosion, poussière, étincelles et confettis.
- Flash rouge en cas de dégât.
- Fondu de transition.
- Caméra qui suit le joueur avec douceur.
- Limites de caméra, zoom et tremblement.
- Décors à parallaxe.
- Ciel, nuages, cycle jour/nuit, pluie et neige.
- Musique de fond en boucle.
- Volume et bouton mute.
- Sons via Web Audio API et ressources autorisées.

**Validation :** effets désactivables ou réduits sur les téléphones modestes ; audio démarré après interaction si le navigateur l'exige ; caméra limitée au niveau.

## ÉTAPE 8 — Export et partage

- Sauvegarde automatique avec localStorage.
- Gestion des erreurs de quota et avertissement si le stockage est indisponible.
- Export d'un jeu en un fichier HTML autonome lorsque ses ressources peuvent être intégrées.
- Import d'images depuis la galerie.
- Aperçu des images importées.
- Export et réimport d'une sauvegarde de projet.
- Préparation du partage par lien.
- Classement en ligne après mise en place d'un service serveur.

Limites à expliquer :
- Un lien partageable nécessite un hébergement et un emplacement de stockage.
- Un classement mondial nécessite une API et une base de données.
- Un fichier HTML autonome peut devenir volumineux si beaucoup de ressources sont intégrées.
- Le navigateur peut limiter le stockage local et l'accès aux fichiers.

**Validation :** un projet exporté peut être réimporté ; le HTML exporté s'ouvre dans un navigateur compatible ; les images sont conservées si le format le permet.

## ÉTAPE 9 — Version finale PRO

- Menu principal MOBGAME-BUIT PRO.
- Gestion des projets : créer, ouvrir, renommer, dupliquer, supprimer et exporter.
- Kit de démarrage : joueur, niveau, ennemi et dix pièces.
- Boss final avec barre de vie et trois attaques distinctes.
- Optimisations : boucle de rendu efficace, limitation des effets, qualité adaptative et réduction des allocations.
- Tests sur Chrome Android, Samsung Internet et Safari iOS lorsque disponibles.
- README complet avec présentation, démarrage, captures et limites connues.
- Préparation de la publication web.
- Architecture préparée pour un futur export APK, sans prétendre qu'un APK natif est déjà généré.

### Comptes et publication
Les comptes gratuits, la synchronisation entre appareils, la publication hébergée et les classements nécessitent un backend ou un fournisseur de service. Ils seront ajoutés avec une architecture sécurisée : authentification spécialisée, aucun mot de passe stocké en clair, règles d'accès côté serveur, validation des données et protection contre les abus. Le moteur local doit rester utilisable sans compte.

**Validation finale :** kit de démarrage fonctionnel, fonctions essentielles testées, erreurs bloquantes corrigées, documentation honnête et application publiée pour téléphone.

---

## 4. Contrôle global des fonctionnalités A à Z

| Lettre | Domaine | Étape principale |
|---|---|---:|
| A | Animations image par image, marche, saut, attaque, mort, vitesse | Extensions après le socle |
| B | Boutons tactiles, multi-touch, déplacement et taille | 2 |
| C | Caméra, suivi, zoom, limites, shake | 7 |
| D | Décors, parallaxe, météo, jour/nuit | 7 |
| E | Éditeur visuel, objets, aperçu, propriétés | 1 à 3 |
| F | Sauvegarde, import d'images, export | 8 |
| G | Gravité, saut, collisions, plateformes, pentes | 1 à 3 |
| H | HUD, menus, pause, Game Over, victoire | 4 à 9 |
| I | IA ennemis et boss à trois attaques | 4 et 9 |
| J | Joystick virtuel et visée | 2 |
| K | Kit de démarrage prêt à jouer | 4 puis 9 |
| L | Langage MOBSCRIPT et événements | 6 |
| M | Musique, effets sonores et volume | 4 et 7 |
| N | Nœuds avec relations parent/enfant | 1 puis extensions |
| O | Optimisation mobile et qualité adaptative | Toutes, finalisée en 9 |
| P | Particules, explosions, poussière et transitions | 7 |
| Q | Adaptation téléphone/tablette et résolution | Toutes |
| R | Partage, publication et classements en ligne | 8 et 9 |
| S | Scènes, niveaux et transitions | 5 |
| T | Projectiles, tirs, poursuite et munitions | Extensions après le socle |
| U | Comptes, projets et publication | 9 avec backend |
| V | Vie, dégâts, invincibilité, mort et respawn | 4 |
| W | Navigateur et mode hors-ligne | 8 et 9 |
| X | Export HTML, lien et préparation APK | 8 et 9 |
| Y | Personnalisation du personnage et images | Extensions après le socle |
| Z | Mode Zéro Code, mode MOBSCRIPT et création de projets | 1, 6 et 9 |

Les éléments indiqués comme extensions ne sont pas oubliés : ils seront planifiés après validation du socle correspondant, sans sauter les neuf grandes étapes.

## 5. Méthode de travail pour chaque étape

1. Examiner l'état actuel du dépôt.
2. Lire les fichiers concernés avant de les modifier.
3. Développer une version complète et cohérente.
4. Vérifier la syntaxe et les interactions importantes.
5. Tester les cas normaux et les erreurs possibles.
6. Mettre à jour le dépôt avec un commit explicite.
7. Indiquer ce qui fonctionne, ce qui a été testé et ce qui reste à faire.
8. Attendre la validation de Kayron avant de commencer l'étape suivante.

## 6. État initial du projet

- [x] Dépôt GitHub identifié : k-strauss/MOBGAME-BUIT-PRO.
- [x] README initial présent.
- [x] Vision générale et architecture définies.
- [x] Feuille de route des neuf étapes rédigée.
- [x] Étape 1 : première version de l'éditeur créée dans index.html ; tests navigateur à effectuer.
- [x] Étape 2 : première version des contrôles mobiles ajoutée dans index.html ; tests tactiles à effectuer.
- [x] Étape 3 : première version de la physique avancée ajoutée dans index.html ; tests de gameplay à effectuer.
- [ ] Étapes 4 à 9 : à réaliser dans l'ordre.

**État :** les premières versions des étapes 1 à 3 sont enregistrées dans index.html. Les validations sur navigateur et téléphone restent à effectuer ; les étapes 4 à 9 ne sont pas commencées.
