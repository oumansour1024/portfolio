# Audit initial

Périmètre : les six fichiers suivis sur `main` à la révision `5ef3aa2`, le workflow Pages, les références locales et externes et les noms des fichiers présents dans l’historique.

| Priorité | Constat initial | Correctif prévu |
| --- | --- | --- |
| P0 | Le HTML initial omet le nom, les compétences, les projets et le parcours, injectés en JavaScript. | Générer du HTML complet en français et en anglais. |
| P0 | Le menu mobile est inaccessible sans script. Le libellé ARIA peut rester périmé après fermeture et Échap ne ferme pas le menu. | Ajouter une divulgation native en complément des interactions clavier et gérer le focus. |
| P0 | Le workflow publie tout le dossier sans validation. | Valider le rendu et publier uniquement l’artefact du site. |
| P1 | Les traductions emploient `innerHTML`, certains libellés restent en anglais et la langue n’est pas persistée. | Séparer les dictionnaires JSON et utiliser des routes localisées durables. |
| P1 | Les polices Google sont demandées deux fois. Les badges sollicitent plusieurs CDN. Le code de création des icônes SVG est dupliqué. | Supprimer les dépendances réseau initiales et simplifier le rendu. |
| P1 | Le thème orange est imposé, le bleu est inactif et certains fonds sont blancs en dur. Des ornements à largeur fixe peuvent déborder à 320 px. | Créer des jetons de couleurs, revoir la grille et tester les deux thèmes. |
| P1 | Canonical, Open Graph, Twitter Cards, favicon, sitemap et JSON-LD absents. | Générer les URL depuis un seul paramètre Pages. |
| P2 | Les projets ne sont pas filtrables et le site affiche des consignes internes de rédaction. | Documenter les projets attestés et ajouter des filtres accessibles. |

Le dépôt fournit trois projets et trois entrées de formation. Aucun CV, média projet, élément d’expérience professionnelle ou justificatif de certification n’est suivi. Les quatre autres projets du brief ne sont pas décrits. Aucun secret relevé dans les fichiers suivis à la révision auditée. Un fichier `.env` historique a été identifié par son nom.

Contrôler d’abord l’accessibilité et la publication, puis le contenu, la traduction et le référencement, puis les performances mesurées. La disponibilité HTTPS des liens externes se distingue de la vérification des chemins et ancres internes.

## Vérifications après refonte

- Le profil GitHub public a répondu HTTP 200. Le dépôt historiquement lié à SD-KECH a répondu HTTP 404 et le lien a été retiré de sa fiche. LinkedIn a refusé la requête automatisée avec HTTP 999, donc la disponibilité du profil n’a pas pu être confirmée.
- Les valeurs des paramètres assignés dans les versions historiques du fichier `.env` correspondent à des couleurs hexadécimales.
- Le schéma de navigation, le menu mobile au clavier, les filtres, la copie de l’e-mail, les préférences, le rendu sans JavaScript et les liens internes sont testés avec Chromium. Les deux langues sont contrôlées à 320, 375, 768, 1024, 1440 et 1920 px.
- Les URL canoniques et le sitemap ont été vérifiés pour un site Pages à la racine, un site de projet en sous-répertoire et un domaine personnalisé simulé.

### Lighthouse

Mesures locales Lighthouse 13.7.0 avec Chromium, sur les pages générées pour le chemin de projet. Les profils mobile et ordinateur utilisent leurs réglages Lighthouse par défaut. Ces scores de laboratoire ne mesurent pas les visites réelles.

| Page | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| FR mobile | 85 | 100 | 100 | 100 | 1,20 s | 586 ms | 0 |
| EN mobile | 75 | 100 | 100 | 100 | 1,44 s | 1 219 ms | 0,001 |
| FR ordinateur | 98 | 100 | 100 | 100 | 0,57 s | 0 ms | 0 |
| EN ordinateur | 100 | 100 | 100 | 100 | 0,44 s | 0 ms | 0 |

Le temps total de blocage est le principal écart à l’objectif de performance 95 sur mobile. Les traces attribuent la majorité du travail mesuré à la mise en page et aux tâches internes du navigateur. Les rapports JSON de l’exécution locale se trouvent dans `.lighthouse/`.
