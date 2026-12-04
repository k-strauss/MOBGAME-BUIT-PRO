# MOBScript — langage de programmation de MOBGAME

## 1. But
MOBScript est le langage propre à MOBGAME-BUIT PRO. Il doit être facile à apprendre, lisible, cohérent et assez puissant pour programmer les comportements d'un jeu.

La syntaxe ci-dessous est une proposition de conception. Elle devra être figée dans une spécification avant de coder le parseur.

## 2. Exemple

~~~mobscript
objet Joueur

quand demarrage:
    vie = 3
    vitesse = 180

quand touche(Piece):
    score = score + 1
    detruire(Piece)

action sauter:
    si peut_sauter:
        appliquer_impulsion(0, -420)
        peut_sauter = faux
~~~

## 3. Types
- nombre ;
- texte ;
- booleen : vrai/faux ;
- vecteur2 ;
- couleur ;
- liste ;
- référence d'objet ;
- valeur absente/nulle.

## 4. Déclarations
- variable ;
- constante ;
- objet ;
- action/fonction ;
- événement.

## 5. Contrôle
- si / sinon ;
- répéter un nombre défini de fois ;
- pour chaque élément ;
- tant que, avec limite de sécurité obligatoire ;
- retour de fonction.

## 6. Événements
- demarrage ;
- mise_a_jour ;
- touche_appuyee ;
- touche_relachee ;
- clic ;
- touche(objet) ;
- entre_dans_zone ;
- sort_de_zone ;
- minuterie ;
- animation_terminee ;
- scene_chargee.

## 7. API moteur envisagée
- deplacer(objet, x, y) ;
- tourner(objet, angle) ;
- jouer_animation(nom) ;
- jouer_son(nom) ;
- changer_scene(nom) ;
- detruire(objet) ;
- creer(prefab) ;
- attendre(duree) ;
- afficher_message(texte).

Les noms et paramètres seront normalisés dans la spécification finale.

## 8. Outils
- coloration syntaxique ;
- autocomplétion ;
- aide contextuelle ;
- recherche des symboles ;
- erreurs avec numéro de ligne ;
- points d'arrêt ;
- exécution pas à pas ;
- aperçu des variables ;
- exemples intégrés.

## 9. Compatibilité avec le mode visuel
Les blocs visuels doivent produire les mêmes opérations internes que MOBScript. Les deux modes ne doivent pas avoir des règles différentes.

## 10. Sécurité et limites
- exécution contrôlée par le runtime ;
- budget d'opérations par frame ;
- interruption des scripts bloqués ;
- API autorisée uniquement ;
- aucune évaluation arbitraire de JavaScript ;
- accès aux ressources par identifiants contrôlés ;
- avertissement avant d'exécuter un projet importé.

## 11. Étapes
1. Grammaire minimale.
2. Lexer et parseur.
3. Variables et expressions.
4. Conditions et fonctions.
5. Événements et API de scène.
6. Éditeur et débogueur.
7. Documentation et exemples.
8. Version stable avec compatibilité de versions.
