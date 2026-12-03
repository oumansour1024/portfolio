# Déploiement sur GitHub Pages

Dans les paramètres du dépôt, ouvrir **Pages** et choisir **GitHub Actions** comme source. Le workflow valide le code et exécute Chromium sur les pull requests vers `main`. Un push sur `main` ou un lancement manuel depuis `main` publie `dist/` après validation.

La sortie `base_url` de `actions/configure-pages` est transmise à `PORTFOLIO_SITE_URL`. Elle pilote les URL canoniques, les alternatives FR/EN, les cartes sociales, le profil JSON-LD, le sitemap et les liens de récupération de la page 404. Les chemins ordinaires sont relatifs. La même construction fonctionne à la racine d’un domaine et sous un chemin de projet.

Pour reproduire la construction d’un site de projet sous PowerShell, définir la variable avant le build et la garder pour la prévisualisation et les tests.

```powershell
$env:PORTFOLIO_SITE_URL = 'https://oumansour1024.github.io/portfolio/'
npm.cmd run build
npm.cmd run preview
```

Les URL absolues des métadonnées sont omises en prévisualisation lorsque la variable n’est pas définie. Sur un site publié sous un chemin de projet, le sitemap est à `/portfolio/sitemap.xml`. Le fichier `robots.txt` reconnu par les robots doit être servi à la racine de l’origine. Si cette racine appartient à un autre site Pages, inscrire l’URL du sitemap dans le fichier robots de l’origine ou soumettre directement le sitemap à la Search Console.

## Domaine personnalisé

1. Vérifier le domaine dans les paramètres Pages du compte GitHub, puis le saisir dans **Settings → Pages → Custom domain** pour le dépôt.
2. Pour un sous-domaine, utiliser un enregistrement DNS `CNAME` vers `oumansour1024.github.io`, sans chemin. Pour un domaine racine, configurer un `ALIAS` ou `ANAME` vers l’hôte Pages, ou utiliser les enregistrements IP publiés par GitHub.
3. Vérifier la propagation DNS et activer **Enforce HTTPS** dans les paramètres Pages lorsque le certificat est disponible. Relancer le workflow pour régénérer les URL avec le domaine configuré.

[Documentation GitHub sur le domaine personnalisé et HTTPS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
