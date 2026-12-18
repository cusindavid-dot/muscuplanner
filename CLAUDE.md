# MuscuPlanner — consignes pour Claude

Deux personnes font évoluer cette application, chacune dans ses propres conversations avec Claude.

## À chaque modification de l'application
1. Repartir de la dernière version : `git pull`, et comparer avec la version en ligne de l'artefact (read_file) avant de modifier.
2. **Ajouter une entrée en tête du tableau `NEWS`** dans `docs/index.html` (section « quoi de neuf ») :
   `{v:'aaaa-mm-jj' + lettre, d:'jj mois', t:'titre court', p:['phrase 1','phrase 2']}`.
   `v` doit être plus grand que l'entrée précédente : c'est ce qui déclenche le message « Nouveau » chez l'autre personne à l'ouverture de l'application.
3. Incrémenter le cache de `docs/sw.js` (`muscuplanner-vN`).
4. Pousser sur `main`, puis mettre à jour l'artefact : `docs/index.html` sans l'en-tête PWA (theme-color, meta apple/mobile, manifest, icônes, config.js, enregistrement du service worker, `viewport-fit=cover`).
5. Mettre à jour la fiche du projet (claude/prototype-v1.md).
