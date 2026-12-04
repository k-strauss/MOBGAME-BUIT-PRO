# ARCHITECTURE TECHNIQUE — MOBGAME-BUIT PRO

## 1. Principes
- Séparer l'éditeur, le moteur d'exécution et les projets créés par les utilisateurs.
- Garder le noyau indépendant de l'interface.
- Définir des interfaces entre modules pour pouvoir remplacer ou améliorer un module sans réécrire tout le moteur.
- Prévoir le tactile dès la première version.
- Versionner le format de projet et prévoir des migrations.

## 2. Couches logicielles

### Application web
Responsable de l'accueil, des menus, des panneaux, de l'accessibilité, des paramètres et des notifications.

### Éditeur
Responsable de la hiérarchie, de la sélection, de l'inspecteur, des outils de scène, des timelines, des panneaux de scripts et de la console.

### Runtime
Responsable de l'exécution d'une scène : boucle principale, événements, composants, scripts et états de jeu.

### Services du moteur
- SceneManager
- Entity/Node System
- Component System
- Renderer2D
- Physics2D
- AnimationSystem
- AudioSystem
- InputSystem
- ResourceManager
- UI Runtime
- ParticleSystem
- ScriptRuntime
- Exporter

### Stockage
IndexedDB pour les projets locaux et les ressources. Export de secours sous forme d'archive. Synchronisation distante uniquement dans une phase ultérieure.

## 3. Arborescence cible

~~~text
MOBGAME-BUIT-PRO/
  index.html
  README.md
  docs/
    PLAN-DE-DEVELOPPEMENT.md
    ARCHITECTURE.md
    LANGAGE-MOBSCRIPT.md
    FONCTIONNALITES-A-Z.md
    PHASES-DE-DEVELOPPEMENT.md
  src/
    app/
    editor/
    runtime/
    core/
    rendering/
    physics/
    animation/
    audio/
    input/
    scripting/
    resources/
    storage/
    export/
    ui/
  tests/
    unit/
    integration/
    projects/
  examples/
    empty-project/
  assets/
  tools/
~~~

Cette arborescence est une cible. Les dossiers seront créés au moment où les modules correspondants commenceront.

## 4. Format de projet
Un projet contient un manifeste versionné, des scènes, des scripts, des ressources et des paramètres. Les scènes sont sérialisées dans un format JSON documenté. Les ressources lourdes restent sous forme de fichiers binaires. Les références utilisent des identifiants stables, pas seulement des noms de fichiers.

## 5. Boucle d'exécution
- Collecter les entrées.
- Mettre à jour les événements.
- Avancer la simulation physique à pas fixe.
- Mettre à jour les animations et composants.
- Préparer le rendu.
- Afficher la scène.
- Mesurer les performances.

Le rendu ne doit pas dépendre directement du nombre de mises à jour physiques.

## 6. MOBScript
Pipeline prévu :
1. Lexer : transforme le texte en tokens.
2. Parser : vérifie la grammaire et construit un arbre syntaxique.
3. Validation : vérifie types, noms, composants et appels autorisés.
4. Représentation intermédiaire : prépare l'exécution.
5. Interpréteur : exécute avec quotas et API limitée.
6. Débogueur : suit les lignes, erreurs et événements.

## 7. Sécurité
Les projets importés et leurs scripts sont non fiables. MOBScript n'a pas accès libre au système. Les appels sont limités aux API documentées du moteur. Les opérations longues doivent pouvoir être interrompues. Les futures fonctions cloud devront utiliser une authentification sûre et des permissions minimales.

## 8. Graphismes
Démarrer avec Canvas 2D pour obtenir une base largement compatible. Concevoir une interface Renderer pour pouvoir ajouter WebGL2 et WebGPU ensuite. Le support WebGPU dépend du navigateur et de l'appareil ; il ne doit pas être obligatoire au lancement.

## 9. Compatibilité
Le moteur doit détecter les capacités disponibles et adapter les fonctions. Tester les navigateurs mobiles modernes, les tailles d'écran, la mémoire et le comportement tactile. Prévoir des messages explicites lorsqu'une fonction n'est pas prise en charge.

## 10. Règle de qualité
Un module n'est validé qu'après tests unitaires, tests d'intégration, vérification sur navigateur et test sur appareils réels adaptés.


## 11. Implémentation de la phase 2
- Base IndexedDB `mobgame-pro-projects`, magasin `projects`, clé `id`.
- Format de projet JSON versionné avec `format`, `formatVersion`, `scenes`, `assets` et `settings`.
- Sauvegarde locale par projet ; export/import JSON de secours.
- Les données restent dans le navigateur et sur l'appareil utilisé. Elles ne sont pas synchronisées entre appareils.


## Implémentation de la phase 3 — éditeur de scènes
- Canvas 2D HTML avec dimensions logiques 720 × 1280.
- Objets sérialisables : identifiant, type, nom, position, dimensions, rotation, couleur, visibilité et verrouillage.
- Types initiaux : rectangle, ellipse et texte.
- Sélection tactile/souris, déplacement et redimensionnement par poignée.
- Hiérarchie et inspecteur synchronisés avec la scène.
- Modifications persistées dans IndexedDB.
- Cette couche est un éditeur de scène ; elle n'est pas encore le runtime de jeu.


## 12. Éditeur de scènes — phase 3
- Chaque scène possède un identifiant, un nom et une liste d'objets.
- La propriété `activeSceneId` du projet mémorise la scène actuellement éditée.
- Les objets sont sérialisés dans les scènes du projet IndexedDB.
- L'historique local de l'éditeur conserve jusqu'à 60 états pour annuler/rétablir.
- Les interactions sur le canvas utilisent Pointer Events pour la souris et le tactile.
- Les modifications sont enregistrées automatiquement après un court délai.
- Le canvas de l'éditeur n'est pas encore le rendu d'exécution du jeu.
