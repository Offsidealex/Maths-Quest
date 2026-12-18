# Maths Quest — L’Académie des Nombres

Jeu de mathématiques pour les élèves, avec dix niveaux mêlant calcul, fractions, géométrie, statistiques, probabilités et algèbre.

🎮 [Jouer à Maths Quest](https://offsidealex.github.io/Maths-Quest/)

## Version publique 0.3.91

Les niveaux 1 à 10 sont jouables. Le dirigeable rejoint le Port des Marées. Après les cinq ateliers du port, le héros embarque au phare pour le Sanctuaire des Marées. Chaque épreuve comporte dix questions. Huit bonnes réponses permettent de poursuivre. Les niveaux se débloquent dans l’ordre de progression. Les raccourcis de changement de niveau réservés au développement sont retirés.

Depuis la page d’accueil, la connexion au compte Activités mentales synchronise les résultats des 54 ateliers. Les essais directs et le mode invité restent locaux. La classe UE est disponible dans la liste des classes. Le mode invité permet également de jouer.

## Aide aux épreuves

Chaque épreuve propose un bouton **📜 Aide** à côté de « Commencer le défi ». Il ouvre un rappel de cours animé : la règle, puis un exemple résolu diapo par diapo. L’élève avance lui-même (flèches, points, glisser du doigt ou clavier) et l’aide reste facultative : le chrono ne démarre qu’avec « Commencer le défi ».

Les rappels sont dans `aide-cours.js`, `niveau8/aide-cours.js` et `niveau9/aide-cours.js`. Les tests du dossier `development` vérifient les ateliers et leur synchronisation.

## Niveaux

1. Les bases de l’Académie
2. La Cour des Savoirs
3. L’Observatoire royal
4. La Forge des Nombres
5. La Cité des Nuages
6. Le Port des Marées
7. Le Sanctuaire des Marées — fraction d’un nombre, multiplication de fractions, aires, angles et enchaînements de relatifs
8. La Vallée du Givre
9. Les Jardins suspendus
10. La Cité des Horloges

## Publication

La branche `main` contient la version publique et déclenche la publication sur GitHub Pages. Une seule version est diffusée aux élèves.

Projet associé : [Activités mentales](https://github.com/Offsidealex/Activites_mentales).
