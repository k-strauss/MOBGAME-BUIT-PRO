# MOBGAME-BUIT PRO
## Le moteur de création de jeux vidéo pensé pour le mobile

MOBGAME-BUIT PRO est un projet de moteur de création de jeux vidéo utilisable directement dans un navigateur mobile. L'objectif est de donner aux créateurs les outils pour concevoir leurs propres jeux, sans devoir installer un logiciel lourd.

**Phases 1 et 2 créées. Phase 3 : éditeur de scènes 2D de base ajouté (Canvas, formes, sélection, déplacement, inspecteur et sauvegarde locale). Le moteur d'exécution reste à développer.**

## Vision
Créer un environnement de développement de jeux avec :
- un éditeur visuel de scènes ;
- une hiérarchie d'objets et un inspecteur ;
- un moteur 2D complet, puis un moteur 3D progressif ;
- un langage de programmation original, MOBScript ;
- un système de ressources, d'animations, de physique, d'audio et d'interface ;
- un aperçu jouable directement dans le navigateur ;
- la sauvegarde, l'importation et l'exportation des projets.

## Utilisation prévue
- Téléphone Android et iPhone, en mode portrait ou paysage.
- Tablette et ordinateur.
- Navigateur moderne, avec installation PWA facultative pour un accès plus pratique.
- Fonctionnement local autant que possible ; connexion nécessaire pour les fonctions en ligne.

## Documents du projet
1. [Plan complet de A à Z](PLAN-DE-DEVELOPPEMENT.md)
2. [Architecture technique](ARCHITECTURE.md)
3. [Langage MOBScript](LANGAGE-MOBSCRIPT.md)
4. [Fonctionnalités de A à Z](FONCTIONNALITES-A-Z.md)
5. [Phases et étapes de développement](PHASES-DE-DEVELOPPEMENT.md)

## Principes non négociables
- Le produit est un **moteur/éditeur**, pas un jeu prédéfini.
- L'interface doit être utilisable au doigt sur un petit écran.
- Les projets doivent appartenir à leur créateur et être exportables.
- Aucun abonnement ne doit être nécessaire pour ouvrir et modifier un projet local.
- Les fonctions avancées seront ajoutées progressivement et testées sur de vrais appareils.
- Ne jamais annoncer une compatibilité ou une performance qui n'a pas été vérifiée.

## État actuel
- [x] Ancien prototype de jeu retiré de la page d'accueil.
- [x] Nouvelle vision et documentation de conception préparées.
- [x] Socle de l'interface de l'éditeur (phase 1).
- [x] Gestionnaire de projets et sauvegarde locale (phase 2).
- [x] Éditeur de scènes 2D de base (phase 3).
- [ ] Tests réels sur appareils mobiles.
- [x] Gestionnaire de projets et stockage local IndexedDB (phase 2).
- [ ] Tests sur appareils réels et récupération après fermeture à valider.
- [ ] Éditeur de scènes fonctionnel (phase 3).
- [x] Éditeur de scènes 2D de base (phase 3, tests réels à compléter).\n- [ ] Cœur du moteur 2D et exécution des jeux.
- [ ] MOBScript V1.
- [ ] Outils avancés et module 3D.

## Important
MOBGAME-BUIT PRO est un projet ambitieux développé progressivement. Les objectifs décrivent la direction souhaitée, pas des fonctions déjà disponibles.
