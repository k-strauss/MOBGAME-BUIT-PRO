# PLAN COMPLET — MOBGAME-BUIT PRO
## Concevoir un moteur de création de jeux vidéo dans un navigateur mobile

**Statut : phases 1 et 2 créées ; phase 3 : éditeur de scènes 2D de base implémenté, tests réels à compléter. Le moteur d'exécution reste à développer.**

---

# 1. Vision générale

MOBGAME-BUIT PRO ne doit pas être un jeu déjà fabriqué. C'est un logiciel permettant à chaque utilisateur de créer ses propres jeux vidéo.

L'utilisateur ouvre le site sur son téléphone, crée un projet, ajoute des scènes et des objets, importe ses images et sons, définit les comportements avec MOBScript ou les outils visuels, teste le résultat puis exporte son jeu.

L'ambition est de reprendre les grands principes d'Unity et de Godot, en les adaptant à une interface web mobile. Il ne s'agit pas de copier leurs marques, interfaces ou codes.

## Objectifs
- Éditeur utilisable au doigt sur Android, iPhone, tablette et ordinateur.
- Création de jeux 2D en priorité.
- Architecture préparée pour la 3D, qui sera développée après stabilisation de la 2D.
- Langage de programmation propre : MOBScript.
- Système visuel sans code pour les débutants.
- Mode code pour les utilisateurs qui veulent programmer.
- Sauvegarde locale, import/export et publication web.
- Projet structuré, documenté, testable et extensible.

## Limites à reconnaître
Un moteur de niveau Unity est un chantier de longue durée. Les performances dépendent du navigateur, du téléphone, de la taille des scènes et des effets. Le navigateur ne permet pas de produire directement un APK natif universel sans étape supplémentaire. L'export web sera prioritaire ; Android empaqueté et les fonctions 3D avancées viendront plus tard.

---

# 2. Expérience utilisateur et interface

## 2.1 Écran d'accueil
- Créer un projet.
- Ouvrir un projet récent.
- Importer un projet.
- Modèles de départ : vide, plateforme 2D, vue de dessus, jeu narratif, prototype 3D.
- Tutoriels et documentation.
- Paramètres, langue, thème et aide.
- Indication claire des projets locaux et des projets synchronisés.

## 2.2 Éditeur principal
L'interface s'adapte à l'écran :
- Barre supérieure : nom du projet, enregistrer, annuler/rétablir, Play, Pause, Stop, paramètres.
- Zone centrale : vue de scène et aperçu du jeu.
- Panneau Hiérarchie : objets et relations parent/enfant.
- Panneau Inspecteur : propriétés de l'objet sélectionné.
- Navigateur de ressources : images, sons, polices, scènes, scripts et matériaux.
- Console : erreurs, avertissements, logs et recherche.
- Chronologie : animations, événements et séquences.
- Barre mobile rétractable : les panneaux peuvent s'ouvrir en tiroirs pour ne pas étouffer la vue centrale.

## 2.3 Ergonomie mobile
- Portrait et paysage.
- Boutons suffisamment grands pour le toucher.
- Déplacement, zoom et rotation à deux doigts.
- Appui long pour menus contextuels.
- Glisser-déposer avec solution alternative par boutons.
- Clavier mobile pris en compte dans les panneaux de code.
- Sauvegarde automatique avec indication de l'état.
- Mode compact et mode avancé.
- Possibilité de connecter souris, clavier et manette lorsqu'ils sont disponibles.

---

# 3. Système de projets et fichiers

Chaque projet contient :
- paramètres du projet ;
- scènes ;
- objets et composants ;
- scripts MOBScript ;
- ressources importées ;
- animations ;
- sons et musiques ;
- interfaces utilisateur ;
- paramètres d'export ;
- métadonnées et versions.

Fonctions :
- Créer, ouvrir, renommer, dupliquer, fermer et supprimer un projet.
- Sauvegarde automatique et sauvegarde manuelle.
- Annuler/rétablir.
- Historique de versions local.
- Importer/exporter un projet complet en archive.
- Détecter les ressources manquantes.
- Vérifier les liens entre scènes et ressources.
- Autosauvegarde après interruption.
- Stockage local via IndexedDB ; téléchargement d'une archive comme sauvegarde de secours.
- Synchronisation cloud facultative dans une phase future, avec authentification et règles de confidentialité.

Format de projet : fichiers JSON documentés pour les scènes et paramètres, fichiers MOBScript pour les scripts, ressources binaires séparées et manifeste central versionné.

---

# 4. Éditeur de scènes

- Créer plusieurs scènes.
- Ajouter, supprimer, dupliquer et renommer une scène.
- Définir la scène de démarrage.
- Organiser les scènes en dossiers.
- Passer d'une scène à une autre.
- Définir dimensions, orientation, résolution logique et couleur de fond.
- Grille, aimantation, règles et repères.
- Zoom, déplacement et cadrage.
- Sélection simple ou multiple.
- Copier/coller des objets.
- Verrouiller et masquer des objets dans l'éditeur.
- Groupes et objets parent/enfant.
- Prévisualisation de la caméra du jeu.
- Guides et aperçu des limites de l'écran mobile.

---

# 5. Objets, nœuds et composants

Objets de base :
- Objet vide.
- Sprite/image.
- Forme géométrique.
- Texte.
- Caméra.
- Lumière.
- Zone de collision.
- Corps physique.
- Audio.
- Bouton et élément d'interface.
- Tilemap et terrain.
- Particules.
- Objet 3D lorsque le module 3D sera disponible.

Chaque objet possède un transform : position, rotation, échelle, visibilité et ordre d'affichage.

Système de composants :
- Ajouter/retirer un composant.
- Activer/désactiver un composant.
- Plusieurs composants sur un même objet.
- Héritage parent/enfant.
- Préfabriqués : objets réutilisables configurés une fois puis instanciés.
- Variantes de préfabriqués.
- Références entre objets avec vérification des références cassées.

Inspecteur :
- propriétés regroupées ;
- champs numériques et curseurs ;
- couleurs ;
- cases à cocher ;
- listes de choix ;
- réinitialisation d'une propriété ;
- copier/coller de valeurs ;
- affichage des erreurs de configuration.

---

# 6. Moteur de rendu 2D

- Rendu par canvas avec architecture indépendante du système d'édition.
- Sprites, images, formes, texte et couches.
- Ordre de profondeur et tri.
- Caméra 2D, zoom, suivi et limites.
- Parallaxe.
- Transparence et mélange.
- Atlas de sprites et découpage d'images.
- Tilemaps, tuiles et pinceau de terrain.
- Animation image par image.
- Gestion du redimensionnement et des ratios d'écran.
- Culling : ne pas dessiner les éléments invisibles hors écran.
- Mise en cache des ressources.
- Qualité graphique réglable.
- Mesure du temps de rendu et des images par seconde.

Le moteur doit garder une séparation entre l'éditeur et l'exécution du jeu pour éviter que les outils d'édition ralentissent inutilement le jeu lancé.

---

# 7. Physique et collisions 2D

- Corps statiques, dynamiques et cinématiques.
- Gravité réglable.
- Collisions cercle, rectangle et polygone.
- Détection des contacts.
- Friction, restitution et masse.
- Couches et masques de collision.
- Déclencheurs sans collision physique.
- Raycasts et formes de détection.
- Plateformes mobiles.
- Contraintes et articulations dans une version avancée.
- Débogage visuel des formes et contacts.
- Pas de simulation fixe pour une physique stable.
- Outils de test et scènes de validation.

---

# 8. Animation et cinématique

- Éditeur de timeline.
- Images clés.
- Position, rotation, échelle, couleur et transparence.
- Courbes d'interpolation.
- Boucles, ping-pong et lecture unique.
- Animation de sprites.
- Animation d'interface.
- Événements déclenchés sur la timeline.
- Mélange de plusieurs animations dans une version avancée.
- Aperçu et réglage de la vitesse.

---

# 9. MOBScript — langage propre au moteur

MOBScript sera un langage simple à lire, avec des mots-clés français au départ. Il sera interprété par le moteur, avec une grammaire précise, des erreurs compréhensibles et une documentation.

Exemple de syntaxe envisagée :

~~~mobscript
objet Joueur

quand demarrage:
    vie = 3
    vitesse = 180

quand touche(Piece):
    score = score + 1
    detruire(Piece)

quand touche(Sol):
    peut_sauter = vrai

action sauter:
    si peut_sauter:
        appliquer_impulsion(0, -420)
        peut_sauter = faux
~~~

Fonctions du langage :
- variables et constantes ;
- nombres, textes, booléens et listes ;
- conditions si/sinon ;
- boucles limitées et sécurisées ;
- fonctions et paramètres ;
- événements ;
- accès contrôlé aux objets et composants ;
- vecteurs et couleurs ;
- mathématiques ;
- temporisations et tâches ;
- appels aux animations, sons, scènes et interfaces ;
- messages entre objets ;
- débogueur, erreurs avec ligne précise et aide intégrée ;
- éditeur avec coloration, indentation et autocomplétion ;
- documentation et exemples intégrés.

Le langage visuel sans code utilisera les mêmes événements et actions que MOBScript. Les deux modes devront rester compatibles.

Sécurité :
- aucun accès direct arbitraire au système ou aux fichiers du navigateur ;
- limites de temps d'exécution ;
- quotas de mémoire et d'opérations ;
- API du moteur contrôlée ;
- scripts de projet considérés comme du contenu non fiable lorsqu'ils sont importés.

---

# 10. Éditeur visuel sans code

- Créer des règles avec blocs.
- Événements : démarrage, clic, touche, collision, minuterie, changement de scène.
- Conditions et actions.
- Variables visuelles.
- Connexions entre objets.
- Recherche de blocs.
- Passage du visuel à MOBScript lorsque la conversion est possible.
- Affichage des erreurs et des blocs incomplets.

---

# 11. Système d'interface utilisateur des jeux

- Texte, image, bouton, panneau, jauge et curseur.
- Menus, HUD et fenêtres.
- Ancrages et conteneurs adaptatifs.
- Mise en page selon la taille de l'écran.
- Zones tactiles.
- Contrôles virtuels : joystick, boutons, glissement et appui.
- Gestion multitouch.
- Accessibilité : taille du texte, contraste et zones interactives.
- Navigation clavier/manette en complément.

---

# 12. Audio

- Importer sons et musiques.
- Lecture, pause, arrêt et boucle.
- Volume général et par groupe.
- Fondu entrant/sortant.
- Audio spatial dans la phase 3D.
- Déclenchement par MOBScript.
- Gestion des formats compatibles avec les navigateurs.
- Respect des règles du navigateur : l'audio peut nécessiter une première interaction de l'utilisateur.

---

# 13. Particules et effets visuels

- Émetteurs de particules.
- Durée de vie, vitesse, direction, gravité et taille.
- Couleur et transparence au cours du temps.
- Explosion, fumée, pluie, neige, poussière et étincelles.
- Traînées et effets de transition.
- Limites de particules configurables pour les téléphones modestes.
- Outils de prévisualisation.

---

# 14. Ressources et importation

- Importer images depuis l'appareil.
- Importer sons, musiques, polices et fichiers de données.
- Prévisualiser les ressources.
- Renommer, classer, rechercher et supprimer.
- Détecter les formats non pris en charge.
- Convertir/redimensionner des images lorsque nécessaire.
- Atlas de sprites.
- Gestion des doublons et des ressources inutilisées.
- Attribution/licence des ressources et rappel de respecter les droits d'auteur.

---

# 15. IA et outils d'aide — phase ultérieure

- Assistant expliquant les erreurs.
- Génération de fragments MOBScript à valider.
- Aide à la création d'une animation ou d'une logique.
- Suggestions de composants.
- Documentation contextuelle.
- Aucun code généré ne doit être exécuté sans validation.
- Fonctions IA facultatives, avec limites et coûts clairement indiqués.

---

# 16. Module 3D — après la 2D stable

- Vue 3D avec caméra orbitale.
- Transformations 3D : position, rotation, échelle.
- Maillages et primitives.
- Matériaux et textures.
- Caméras perspective et orthographique.
- Lumières et ombres selon capacités.
- Import de modèles dans des formats web compatibles.
- Animation de modèles.
- Terrain et environnement.
- Collisions 3D et corps physiques.
- Audio spatial.
- Particules 3D.
- Outils de navigation et gizmos.
- Optimisation par niveau de détail, culling et budgets GPU.

La 3D sera une étape distincte : elle ne sera pas annoncée comme complète tant que le rendu, l'import, les matériaux, les collisions et les performances n'auront pas été validés sur plusieurs appareils.

---

# 17. Aperçu, débogage et tests

- Lancer, mettre en pause et arrêter le jeu.
- Mode aperçu plein écran.
- Recommencer la scène.
- Inspecter les objets pendant l'exécution.
- Console avec erreurs et avertissements.
- Affichage FPS, temps CPU et mémoire lorsque disponible.
- Visualisation des collisions.
- Simuler différentes tailles d'écran.
- Tests automatiques des fonctions essentielles.
- Tests sur Android réel, iPhone et ordinateur.
- Gestion des erreurs sans perdre le projet.

---

# 18. Exportation et publication

Priorité :
1. Exporter un jeu web autonome.
2. Télécharger le projet complet.
3. Générer un paquet prêt à héberger.
4. Tester le jeu exporté hors de l'éditeur.
5. Publication web avec une procédure documentée.

Évolutions :
- PWA du jeu exporté.
- Partage d'un lien.
- Export Android via une chaîne d'empaquetage dédiée.
- iOS selon les contraintes de signature et de distribution.
- Publication et mises à jour de versions.

L'éditeur web ne pourra pas, à lui seul, contourner les règles de signature Android/iOS. La génération d'applications natives demandera des outils et étapes supplémentaires.

---

# 19. Sauvegarde, synchronisation et comptes

Phase locale :
- IndexedDB ;
- export/import de projet ;
- sauvegarde automatique ;
- récupération après fermeture accidentelle.

Phase en ligne facultative :
- comptes ;
- synchronisation multi-appareils ;
- partage de projets ;
- collaboration ;
- historique distant ;
- permissions et sauvegardes.

Aucun mot de passe ou secret ne doit être stocké en clair dans le dépôt. La sécurité des comptes et des données doit être conçue avant d'activer les services en ligne.

---

# 20. Accessibilité, langues et personnalisation

- Français en premier.
- Architecture prête pour d'autres langues.
- Thème sombre et clair.
- Taille de l'interface réglable.
- Tutoriels intégrés.
- Aide contextuelle.
- Raccourcis clavier sur ordinateur.
- Interface utilisable sans glisser-déposer obligatoire.

---

# 21. Architecture technique visée

- HTML pour la structure.
- CSS responsive pour l'interface.
- JavaScript moderne pour l'application et le moteur.
- Canvas 2D pour le premier moteur de rendu.
- WebGL2 puis WebGPU si disponible pour les fonctions graphiques avancées.
- IndexedDB pour les projets locaux.
- Service Worker/PWA pour le cache et le mode hors ligne de l'éditeur lorsque possible.
- MOBScript avec lexer, parseur, représentation intermédiaire et interpréteur contrôlé.
- Modules séparés : UI, éditeur, scènes, ressources, rendu, physique, audio, animation, scripts, export et tests.
- Aucune dépendance externe obligatoire pour le noyau initial ; toute bibliothèque éventuelle devra être justifiée, licenciée, versionnée et testée.

---

# 22. Optimisation mobile

- Interface compacte et panneaux rétractables.
- Chargement à la demande.
- Limite des textures et des dimensions d'images.
- Culling et cache.
- Réduction automatique des effets selon les performances.
- Simulation à pas fixe pour la physique.
- Rendu indépendant de la fréquence d'écran.
- Mesures réelles sur plusieurs téléphones.
- Prévention des fuites mémoire.
- Sauvegardes non bloquantes.
- Indication claire quand un projet dépasse les capacités de l'appareil.

Objectif de conception : viser une expérience fluide, avec une cible de 60 images/seconde sur des projets légers et des appareils capables. Ce n'est pas une garantie universelle.

---

# 23. Tests et qualité

Chaque module doit avoir :
- tests unitaires ;
- tests d'intégration ;
- scène de démonstration ;
- test tactile ;
- test de sauvegarde/récupération ;
- test d'import/export ;
- vérification des erreurs console ;
- validation sur appareils réels lorsque possible.

Aucun module ne sera déclaré terminé uniquement parce que son code existe.

---

# 24. Plan A à Z — ordre de réalisation

A. Définir la vision, les règles et les formats de projet.  
B. Créer la structure du dépôt et les conventions de code.  
C. Construire l'interface responsive mobile.  
D. Construire l'accueil et le gestionnaire de projets.  
E. Développer la sauvegarde locale et l'import/export de projet.  
F. Construire l'éditeur de scènes et la hiérarchie.  
G. Développer les objets, transforms et composants.  
H. Développer le rendu 2D.  
I. Développer les caméras, couches et tilemaps.  
J. Développer la physique et les collisions 2D.  
K. Développer les animations et timelines.  
L. Concevoir MOBScript : grammaire, parseur et interpréteur.  
M. Développer l'éditeur de code et le débogueur.  
N. Développer le système visuel sans code.  
O. Développer les interfaces et contrôles tactiles.  
P. Développer l'audio et les effets.  
Q. Développer le navigateur de ressources et les importations.  
R. Développer les outils de test et de profilage.  
S. Développer l'export web autonome.  
T. Stabiliser, documenter et tester sur appareils réels.  
U. Ajouter les comptes et la synchronisation facultative.  
V. Ajouter les outils IA facultatifs.  
W. Développer le socle 3D.  
X. Ajouter les fonctions 3D avancées et optimiser.  
Y. Développer les chaînes d'export mobile natif.  
Z. Préparer la version stable, la documentation et les mises à jour.

---

# 25. Critères pour dire que le moteur est réellement utilisable

Un utilisateur doit pouvoir, sans modifier manuellement le code source du moteur :
1. créer un projet vide ;
2. créer et organiser plusieurs scènes ;
3. ajouter des objets et composants ;
4. importer ses propres ressources ;
5. configurer les objets dans l'inspecteur ;
6. programmer un comportement en MOBScript ou avec les blocs ;
7. créer animations, sons et interfaces ;
8. lancer et déboguer son jeu ;
9. sauvegarder, fermer puis rouvrir le projet ;
10. exporter le jeu et le lancer en dehors de l'éditeur.

La 3D et l'export natif auront leurs propres critères de validation.

---

# 26. État de départ

- [x] Ancien prototype de jeu retiré.
- [x] Vision du moteur définie.
- [x] Architecture générale planifiée.
- [x] Langage MOBScript spécifié au niveau conceptuel.
- [x] Fonctionnalités A à Z listées.
- [x] Socle de l'interface web mobile créé (`index.html`, `styles.css`, `app.js`).
- [x] Navigation mobile, panneaux rétractables, thèmes et menu de base.
- [ ] Tests sur appareils réels à effectuer.
- [x] Gestionnaire de projets et sauvegarde locale (phase 2).\n- [x] Éditeur de scènes 2D de base (phase 3) : formes, sélection, déplacement, redimensionnement, hiérarchie, inspecteur et sauvegarde.\n- [ ] Tests réels sur appareils mobiles.\n- [ ] Prochaine étape : phase 4, cœur du moteur 2D.

**Règle de projet : une étape à la fois, fichiers complets, tests avant validation et documentation mise à jour à chaque étape.**
