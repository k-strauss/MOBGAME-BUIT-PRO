# PHASES DE DÉVELOPPEMENT — MOBGAME-BUIT PRO

Chaque phase doit être terminée et testée avant de passer à la suivante. Les étapes peuvent être découpées en sous-étapes si un module est trop important.

## Phase 0 — Conception
- [x] Nouvelle vision du produit.
- [x] Objectifs 2D d'abord, 3D ensuite.
- [x] Architecture cible.
- [x] Langage MOBScript défini au niveau conceptuel.
- [x] Liste A à Z.
- [ ] Spécification détaillée du format de projet.

## Phase 1 — Socle web mobile
- Structure du projet.
- Interface responsive portrait/paysage.
- Navigation et panneaux rétractables.
- Gestion tactile et clavier.
- Thèmes et paramètres.
- Tests sur mobile.

## Phase 2 — Accueil et projets
- Création et ouverture de projets.
- Modèle vide.
- Sauvegarde IndexedDB.
- Autosave et récupération.
- Import/export d'archive.
- Migration de versions.

## Phase 3 — Éditeur de scènes
- Vue de scène.
- Hiérarchie.
- Sélection et transformation.
- Inspecteur.
- Annuler/rétablir.
- Plusieurs scènes.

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
