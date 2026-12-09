# Relais vers Claude (facultatif)

Sans ce relais, MuscuPlanner fonctionne entièrement, sauf le **coach** et l'**estimation des repas** (description ou photo), qui ont besoin de Claude.

La clé API ne doit **jamais** être mise dans le dépôt : le dépôt est public, n'importe qui pourrait l'utiliser à tes frais. Le relais garde la clé côté serveur.

## Mise en place (environ 10 minutes, gratuit côté Cloudflare)

1. Crée une clé API sur [console.anthropic.com](https://console.anthropic.com) et **fixe une limite de dépenses mensuelle** (par exemple 5 €) dans les réglages de facturation.
2. Crée un compte gratuit sur [Cloudflare](https://dash.cloudflare.com), puis **Workers & Pages → Créer → Worker**.
3. Remplace le code du Worker par le contenu de `worker.js`, puis **Déployer**.
4. Dans **Paramètres → Variables** du Worker :
   - `ANTHROPIC_API_KEY` : ta clé (type **Secret**) ;
   - `ALLOWED_ORIGIN` : `https://cusindavid-dot.github.io` ;
   - `MODEL` (facultatif) : `claude-haiku-5-5` (rapide et économique) ou `claude-sonnet-5-5` (plus fin).
5. Copie l'adresse du Worker (ex. `https://muscuplanner-coach.ton-nom.workers.dev`) dans `docs/config.js` :
   ```js
   window.SERIE_CONFIG = { api: 'https://muscuplanner-coach.ton-nom.workers.dev' };
   ```
6. Enregistre (commit) : l'application se republie toute seule, le coach apparaît.

## Coût

Chaque question au coach ou estimation de repas consomme quelques centimes au plus. Le relais n'accepte que les requêtes venant de ton site, mais ce contrôle n'est pas infaillible : la limite de dépenses de l'étape 1 est ta vraie protection.
