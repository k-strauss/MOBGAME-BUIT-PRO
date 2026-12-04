# Vérifications — Phase 1

## Fichiers
- `index.html` : structure de l'application.
- `styles.css` : interface responsive.
- `app.js` : navigation, panneaux, thèmes et interactions de base.

## Vérifications statiques réalisées
- Syntaxe JavaScript vérifiée avec le moteur JavaScript : OK.
- Fichiers CSS et JavaScript référencés depuis `index.html`.
- Navigation desktop et navigation mobile présentes.
- Points de rupture téléphone/tablette/ordinateur présents.
- Styles portrait/paysage et zones de sécurité mobile prévus.
- Bouton Play volontairement désactivé : le runtime n'existe pas encore.
- Les panneaux vides sont des espaces réservés, pas des outils de création déjà fonctionnels.

## Tests non réalisés
- Test sur téléphone Android physique.
- Test sur iPhone/iPad.
- Test sur plusieurs navigateurs mobiles.
- Vérification du comportement du plein écran selon les navigateurs.
- Mesure de performances sur appareils modestes.

## Comment tester
1. Ouvrir https://k-strauss.github.io/MOBGAME-BUIT-PRO/ après publication GitHub Pages.
2. Tester en portrait puis en paysage.
3. Utiliser les onglets Scène, Objets, Inspecteur, Ressources et Console.
4. Ouvrir le menu, changer le thème puis réinitialiser l'affichage.
5. Vérifier que la page reste utilisable quand le clavier virtuel apparaît sur un appareil mobile.

## Résultat honnête
Le socle d'interface a été créé et sa syntaxe JavaScript a été vérifiée. Cela ne remplace pas un test réel sur appareil. La phase 1 ne fournit pas encore le moteur 2D, la sauvegarde de projets, la hiérarchie fonctionnelle ni l'exécution des jeux.
