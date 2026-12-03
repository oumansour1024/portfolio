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
