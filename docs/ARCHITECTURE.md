# Architecture

Le site est généré par `scripts/build.mjs` à partir de `templates/index.html`, des fichiers sous `data/` et des dictionnaires `locales/fr.json` et `locales/en.json`. Le générateur échappe les textes, alimente le gabarit et produit deux pages indexables. Une clé absente en anglais utilise la version française. Les changements de langue chargent la route correspondante et conservent l’ancre de la section. Les préférences de langue et de thème sont stockées localement dans le navigateur.

| Emplacement | Contenu |
| --- | --- |
| `data/profile.json` | Identité, liens professionnels, adresse de contact et chemin optionnel du CV. |
| `data/projects.json` | Identifiants, catégories, technologies et URL vérifiées des projets. |
| `data/skills.json` et `data/education.json` | Technologies attestées par les sources du portfolio et ordre de la formation. |
| `locales/` | Textes, fiches projet, entrées de formation, métadonnées et libellés d’accessibilité. |
| `css/` | Jetons de couleur et de thème, styles et mises en page responsive. |
| `js/` | Préférences, navigation, filtres et copie de l’adresse. |
| `dist/` | Pages, fichiers SEO et ressources publiques générés. |
| `tests/` | Scénarios Chromium et vérification des chemins internes. |

Pour ajouter un projet, renseigner l’identifiant, les catégories et les technologies dans `data/projects.json`, puis compléter le même identifiant dans les deux dictionnaires. Les liens `repository` et `demo` sont facultatifs. Renseigner `status` et `contribution` pour chaque langue lorsque ces informations sont confirmées.

Pour remplacer la bannière d’un projet par une image, placer le fichier sous `data/images/` ou `images/projects/` et ajouter son chemin dans le champ `image` de `data/projects.json`. Seules les images référencées sont copiées dans le site. Relancer `npm run build`. L’image remplit la bannière de 190 px. Si elle apporte une information, renseigner `imageAlt` pour ce projet dans `locales/fr.json` et `locales/en.json`. Sans champ `image`, la carte affiche son visuel d’origine.

Pour activer « Voir la démo » sur une carte, renseigner `gallery` avec les chemins des captures dans leur ordre de lecture. Les légendes `galleryCaptions` suivent le même ordre dans les deux fichiers de traduction. Le lien ouvre la première capture lorsque JavaScript est désactivé.

Définir `cv` dans `data/profile.json` avec une URL HTTPS de consultation ou le chemin d’un PDF sous `documents/`. Une URL produit un lien « Consulter le CV ». Un chemin local produit un bouton de téléchargement et inclut le PDF sélectionné dans le site. Utiliser `null` pour masquer le bouton. Les expériences et certifications pourront être ajoutées dès que leurs intitulés, périodes et justificatifs sont disponibles.
