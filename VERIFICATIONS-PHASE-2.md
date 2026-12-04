# Vérifications — Phase 2 : gestionnaire de projets

## Fonctions ajoutées
- Accueil « Mes projets ».
- Création d'un projet vide avec scène principale vide.
- Liste triée par date de modification.
- Ouverture, renommage, duplication et suppression.
- Stockage local IndexedDB dans la base `mobgame-pro-projects`.
- Enregistrement manuel du projet ouvert.
- Export de tous les projets dans un fichier JSON de sauvegarde.
- Import d'une sauvegarde JSON avec vérification du format.
- Format de projet versionné (`MOBGAME-PROJECT`, version 1).
- Interface responsive et actions utilisables au toucher.

## Vérifications statiques effectuées
- Syntaxe JavaScript : OK.
- Références aux fichiers CSS/JS dans le HTML : présentes.
- Présence de la base IndexedDB et des opérations CRUD : vérifiée dans le code.
- Aucune bibliothèque externe ajoutée.
- Déploiement GitHub Pages : déclenché après les commits de la phase 2.

## Limites importantes
- Les projets créés contiennent pour le moment une scène vide.
- L'éditeur ne modifie pas encore les objets ou les scènes : cela arrive en phase 3.
- Le bouton Enregistrer persiste le projet ouvert, mais l'autosauvegarde des modifications de scène devra être reliée à l'éditeur en phase 3.
- Les sauvegardes sont des fichiers JSON, pas des archives ZIP.
- Les projets sont stockés uniquement dans le navigateur et l'appareil utilisés. Effacer les données du navigateur peut les supprimer.
- L'importation ajoute des copies sous de nouveaux identifiants ; elle ne remplace pas un projet existant.
- Aucun test physique Android/iPhone n'a été réalisé depuis cet environnement.

## Test manuel à effectuer sur Android
1. Ouvrir MOBGAME PRO.
2. Créer un projet nommé « Test ».
3. Vérifier qu'il apparaît dans la liste.
4. Ouvrir l'accueil, puis rouvrir le projet.
5. Le renommer, le dupliquer puis supprimer la copie.
6. Exporter la sauvegarde JSON.
7. Importer le fichier exporté et vérifier qu'une copie apparaît.
8. Fermer puis rouvrir le navigateur et vérifier que les projets sont toujours listés.

## Conclusion
La base du gestionnaire de projets et le stockage local sont implémentés. La validation complète nécessite encore les tests manuels ci-dessus sur le navigateur mobile cible. La phase 2 ne constitue pas encore un éditeur de scènes ni un moteur de jeu.
