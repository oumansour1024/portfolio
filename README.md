# Portfolio · Abdellatif Oumansour

Portfolio bilingue consacré aux projets en data engineering, génie logiciel et intelligence artificielle. La page française est servie à la racine et la page anglaise sous `en/`.

## Démarrer

Utiliser Node.js 24, la version utilisée par GitHub Actions. Sous Windows PowerShell, employer `npm.cmd` si l’exécution de `npm.ps1` est désactivée.

```sh
npm ci --ignore-scripts
npm run build
npm run preview
```

Ouvrir `http://127.0.0.1:4173/`. Le site publié est le contenu statique de `dist/`.

### Changer la palette

Dans `data/profile.json`, choisir `"palette": "orange"` ou `"palette": "blue"`, puis relancer `npm run build` et actualiser la page. La palette s’applique aux deux langues. Le bouton clair/sombre fonctionne avec chaque palette.

```sh
npx playwright install chromium
npm run lint
npm test
```

Pour reproduire une mesure mobile, lancer `npm run preview` puis exécuter `npx lighthouse http://127.0.0.1:4173/ --chrome-flags=--headless` dans un second terminal. Définir `CHROME_PATH` si Chrome n’est pas détecté automatiquement.

- [Audit initial et résultats](docs/AUDIT.md)
- [Architecture et mise à jour du contenu](docs/ARCHITECTURE.md)
- [Déploiement, domaine et HTTPS](docs/DEPLOYMENT.md)
