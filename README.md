# MuscuPlanner

Carnet de musculation installable sur téléphone : séances et routines, programmes sur plusieurs semaines, 149 exercices animés en 3D, minuteur de repos avec bips et vibration, effort par série et progression automatique, carte des muscles, outils de salle (disques, 1RM), autres sports (foot…), nutrition adaptative, préparations sportives (Hyrox, reprise du football, coureur, ski).

**Application : https://cusindavid-dot.github.io/muscuplanner/**

## Installer sur le téléphone

- **iPhone (Safari)** : ouvre le lien, bouton Partager, puis **Sur l'écran d'accueil**.
- **Android (Chrome)** : ouvre le lien, menu ⋮, puis **Installer l'application** (ou « Ajouter à l'écran d'accueil »).

L'application s'ouvre alors en plein écran, avec son icône, et **fonctionne hors connexion** (pratique à la salle).

## Tes données

Elles sont enregistrées **dans le téléphone**, nulle part ailleurs. Pense à les sauvegarder de temps en temps : **Profil → Mes données → Télécharger une sauvegarde**. Le même écran permet d'importer une sauvegarde, ou les données copiées depuis la version de MuscuPlanner dans Claude.

Supprimer l'application ou effacer les données du navigateur efface aussi tes données : exporte-les avant.

## Coach et estimation des repas

Désactivés par défaut. Pour les activer, suis [proxy/README.md](proxy/README.md) (relais Cloudflare gratuit + clé API Anthropic).

## Publication

GitHub Pages publie le dossier `docs/` de la branche `main` : chaque modification republie l'application en une minute environ. Le code de l'application est dans `docs/` (un seul fichier `index.html`, sans dépendance).

**Première fois uniquement** : dans le dépôt, **Settings → Pages → Build and deployment → Source : Deploy from a branch**, branche **main**, dossier **/docs**, puis **Save**.

## Différences avec la version dans Claude

| | Dans Claude | Application installée |
|---|---|---|
| Données | Synchronisées sur ton compte Claude | Dans le téléphone (export / import) |
| Coach, estimation des repas | Inclus | Avec le relais (facultatif) |
| Mode binôme | Inclus | Non disponible |
| Écran allumé pendant la séance | Non | Oui |
| Hors connexion | Non | Oui |
