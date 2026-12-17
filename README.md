# Maths Quest — L’Académie des Nombres

Jeu de mathématiques pour les élèves, avec sept niveaux mêlant calcul, fractions, géométrie, statistiques, probabilités et algèbre.

🎮 [Jouer à Maths Quest](https://offsidealex.github.io/Maths-Quest/)

## Version publique 0.3.89

Les niveaux 1 à 7 sont jouables. Le dirigeable rejoint le Port des Marées. Après les cinq ateliers du port, le héros embarque au phare pour le Sanctuaire des Marées. Chaque épreuve comporte dix questions ; huit bonnes réponses permettent de poursuivre. Les niveaux se débloquent dans l’ordre de progression. Les raccourcis de changement de niveau réservés au développement sont retirés.

La connexion utilise le compte Activités mentales. La classe UE est disponible dans la liste des classes. Le mode invité permet également de jouer.

## Aide aux épreuves

Chaque épreuve propose un bouton **📜 Aide** à côté de « Commencer le défi ». Il ouvre un rappel de cours animé : la règle, puis un exemple résolu diapo par diapo. L’élève avance lui-même (flèches, points, glisser du doigt ou clavier) et l’aide reste facultative : le chrono ne démarre qu’avec « Commencer le défi ».

Les 39 rappels (niveaux 1 à 7) sont dans `aide-cours.js`. Le test `development/test-aide-cours.cjs` vérifie que chaque épreuve du jeu a son rappel.

## Niveaux

1. Les bases de l’Académie
2. La Cour des Savoirs
3. L’Observatoire royal
4. La Forge des Nombres
5. La Cité des Nuages
6. Le Port des Marées
7. Le Sanctuaire des Marées — fraction d’un nombre, multiplication de fractions, aires, angles et enchaînements de relatifs

## Publication

La branche `main` contient la version publique et déclenche la publication sur GitHub Pages. Une seule version est diffusée aux élèves.

Projet associé : [Activités mentales](https://github.com/Offsidealex/Activites_mentales).
