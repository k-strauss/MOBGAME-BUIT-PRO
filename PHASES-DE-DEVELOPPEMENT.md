# PHASES DE DÉVELOPPEMENT — MOBGAME-BUIT PRO

Chaque phase doit être terminée et testée avant de passer à la suivante. Les étapes peuvent être découpées en sous-étapes si un module est trop important.

## Phase 0 — Conception
- [x] Nouvelle vision du produit.
- [x] Objectifs 2D d'abord, 3D ensuite.
- [x] Architecture cible.
- [x] Langage MOBScript défini au niveau conceptuel.
- [x] Liste A à Z.
- [ ] Spécification détaillée du format de projet.

## Phase 1 — Socle web mobile — INTERFACE CRÉÉE
- [x] Structure de l'application web (`index.html`, `styles.css`, `app.js`).
- [x] Interface responsive portrait/paysage.
- [x] Adaptation téléphone, tablette et ordinateur.
- [x] Navigation mobile en bas de l'écran.
- [x] Panneaux mobiles rétractables : scène, hiérarchie, inspecteur, ressources et console.
- [x] Menu, thème clair/sombre et affichage adaptatif.
- [x] Prise en charge des interactions tactiles via les contrôles natifs du navigateur.
- [x] Vérification statique des liens de fichiers et de la syntaxe JavaScript.
- [ ] Tests réels sur plusieurs téléphones et navigateurs.

**Note :** la phase 1 construit le cadre de l'éditeur. Les outils de création, le moteur 2D et l'exécution Play ne sont pas encore implémentés.

## Phase 2 — Accueil et projets — BASE CRÉÉE
- [x] Accueil et liste des projets.
- [x] Création de projets vides.
- [x] Ouverture, renommage, duplication et suppression.
- [x] Stockage local IndexedDB.
- [x] Enregistrement des opérations de création, renommage, duplication, import et suppression dans IndexedDB.
- [x] Bouton d'enregistrement manuel du projet ouvert.
- [x] Export de tous les projets et import de sauvegarde JSON.
- [x] Version du format de projet et validation des imports.
- [x] Autosauvegarde des modifications de scènes connectée en phase 3.
- [ ] Récupération après fermeture brutale à tester sur appareils réels.
- [ ] Migration automatique entre versions à développer lorsqu'un changement de format sera nécessaire.

**Limite à la fin de la phase 2 :** les projets étaient créés avec une scène vide. La phase 3 ajoute maintenant l'édition de scènes et d'objets. La sauvegarde JSON reste un format de secours, pas une archive ZIP.

## Phase 3 — Éditeur de scènes 2D — BASE IMPLÉMENTÉE
- [x] Canvas 2D de scène (720 × 1280).
- [x] Ajout de rectangles, cercles et objets texte.
- [x] Sélection souris/tactile et hiérarchie synchronisée.
- [x] Déplacement et redimensionnement par interaction directe.
- [x] Inspecteur : nom, position, dimensions, rotation, couleur, texte, visibilité et verrouillage.
- [x] Création et changement entre plusieurs scènes.
- [x] Duplication et suppression d'objets.
- [x] Grille visuelle et zoom.
- [x] Annuler/rétablir avec boutons.
- [x] Sauvegarde automatique des modifications dans IndexedDB.
- [ ] Tests réels sur Android, tablette et plusieurs navigateurs.
- [ ] Sélection multiple, gizmo de rotation, copier/coller et aimantation configurable à développer.

**Limite :** cette phase fournit les outils d'édition et le stockage des scènes. Elle ne contient pas encore le runtime de jeu, la physique ni l'exécution Play.

## Phase 4 — Noyau runtime
- Objets et composants.
- Boucle d'exécution.
- Événements.
- Sérialisation des scènes.
- Prévisualisation Play/Pause/Stop.

## Phase 5 — Rendu 2D
- Sprites et formes.
- Texte et couches.
- Caméra 2D.
- Importation d'images.
- Tilemaps.
- Optimisation de base.

## Phase 6 — Physique 2D
- Corps et collisions.
- Gravité et contacts.
- Déclencheurs.
- Raycasts.
- Outils de visualisation.
- Tests de stabilité.

## Phase 7 — Animation
- Timeline.
- Images clés.
- Animation sprite.
- Courbes.
- Événements d'animation.

## Phase 8 — MOBScript V1
- Spécification grammaticale.
- Lexer, parseur et validation.
- Variables et expressions.
- Conditions et fonctions.
- API du moteur.
- Interpréteur sécurisé.
- Éditeur et débogueur.

## Phase 9 — Mode visuel sans code
- Blocs d'événements.
- Conditions.
- Actions.
- Variables.
- Compatibilité avec MOBScript.

## Phase 10 — Outils de jeu
- UI runtime.
- Contrôles tactiles.
- Audio.
- Particules.
- Ressources et préfabriqués.

## Phase 11 — Export web
- Export autonome.
- Vérification des ressources.
- Paramètres de résolution.
- Test hors éditeur.
- Documentation de publication.

## Phase 12 — Stabilisation 2D
- Tests automatiques.
- Tests sur plusieurs téléphones.
- Optimisation.
- Accessibilité.
- Documentation et tutoriels.
- Première version 2D stable.

## Phase 13 — Services en ligne facultatifs
- Comptes.
- Synchronisation.
- Partage.
- Collaboration et permissions.
- Sécurité et sauvegardes.

## Phase 14 — Outils IA facultatifs
- Assistant de documentation.
- Aide au débogage.
- Génération de scripts avec validation.
- Transparence des limites et coûts.

## Phase 15 — Moteur 3D
- Rendu 3D.
- Maillages et primitives.
- Transformations et caméra.
- Matériaux et textures.
- Lumières.
- Import de modèles.
- Animation et physique.
- Optimisation mobile.

## Phase 16 — Export mobile natif
- Étude et intégration d'une chaîne Android.
- Signature et configuration.
- Tests d'installation.
- Étude iOS selon ses contraintes.
- Guide de publication.

## État de validation au 4 décembre 2026
- Phase 1 : code créé et vérifications statiques effectuées.
- Tests physiques sur Android/iPhone : non effectués depuis cet environnement.
- Phase 2 : gestionnaire et stockage IndexedDB créés ; tests réels et récupération après fermeture à compléter.
- Phase 3 : éditeur de scènes 2D de base implémenté ; tests sur appareils réels à effectuer.
- Phase 4 et suivantes : non commencées.

## Phase 17 — Version stable
- Audit sécurité.
- Audit performances.
- Tests de récupération de projets.
- Documentation complète.
- Exemples facultatifs.
- Journal des versions et maintenance.

## Règles de validation
Une étape n'est pas terminée parce que le code a été écrit. Elle doit :
1. fonctionner dans le navigateur cible ;
2. être utilisable au toucher ;
3. conserver les projets correctement ;
4. avoir des tests adaptés ;
5. être documentée ;
6. ne pas casser les étapes précédentes.


## Phase 3 — Éditeur de scènes 2D — BASE IMPLÉMENTÉE
- [x] Canvas 2D de 720 × 1280.
- [x] Ajout de rectangles, cercles et objets texte.
- [x] Sélection à la souris ou au toucher et sélection depuis la hiérarchie.
- [x] Déplacement direct et redimensionnement par poignée en bas à droite.
- [x] Grille activable/désactivable et zoom de vue.
- [x] Hiérarchie dynamique et inspecteur synchronisés.
- [x] Modification du nom, position, dimensions, rotation, couleur, texte, visibilité et verrouillage.
- [x] Suppression d'objet et sauvegarde des changements dans IndexedDB.
- [ ] Tests tactiles Android et multi-navigateurs à effectuer.
- [ ] Sélection multiple, rotation par gizmo, copier/coller, annuler/rétablir et plusieurs scènes restent à développer.

Limite : les formes sont dessinées sur le canvas de l'éditeur. Le moteur d'exécution, la physique et le rendu de jeu ne sont pas inclus.
