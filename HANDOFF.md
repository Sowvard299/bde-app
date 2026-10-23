# Passation : site du BDE IAE Paris Sorbonne (bdeiaeparis.com)

À lire par la prochaine session Claude Code. Mis à jour le 23/10/2026.

## Le projet
- Site React 19 + Vite + Tailwind v4, dans `app/`. Il est servi par un Worker Cloudflare (`bde-app`) : `app/worker/index.js` gère le routage, le rendu côté serveur (`rendu.js`), `llms.js`, le sitemap et les balises SEO.
- **Données**
  - Événements et partenaires : Supabase. La clé anon est dans `app/.env`, qui n'est pas suivi par git. Ne jamais utiliser la clé service_role.
  - Images : bucket R2 `bde-media`.
- **Déploiement**
  - Production : un push sur `main` déclenche Workers Builds.
  - Version de test : `npx wrangler versions upload --preview-alias <nom>` (dans `app/`) → `https://<nom>-bde-app.nathanlefol00.workers.dev`.
- **Vérifications** : lint avec `npx oxlint src worker`, build avec `npx vite build`, aperçu local avec le serveur de dev « vite-dev » sur le port 5173.

## Règles de l'utilisateur
- Tout en français. Toute modification visible passe d'abord par une version de test ; on ne met en production qu'après « mets en prod ».
- **SQL Supabase** : l'utilisateur le lance lui-même dans le SQL Editor.
  - Le coller directement dans le chat (les liens vers des fichiers ne s'ouvrent pas chez lui).
  - ASCII uniquement : accents via `chr(N)`, apostrophes doublées.
  - Tout nouvel événement ou partenaire inclut sa version anglaise : `title_en`, `description_en`, `benefit_en`.
- Le dépôt GitHub est public : ne jamais commiter de clé ni `.env`.
- Ne jamais publier la commission de la convention Flam's.
- Reels vidéo : les infos sont dans le visuel, pas en légende ; laisser le temps de lecture ; environ 25 s maximum.

## Fonctionnalités en place
- **Version anglaise** (bouton FR/EN, en production)
  - Textes dans le code : `tr('fr','en')` depuis `src/lib/langue.js`.
  - Champs de la base : `champ(ligne,'title')` lit `title_en`, avec repli sur le français.
  - Traductions des bars : `src/data/bars-paris.en.json`.
  - Balises SEO : toujours en français (`enFrancais`).
- **Bars** : la rubrique est désactivée par `BARS_ACTIF = false` (`src/lib/fonctionnalites.js`), mais le code est conservé. Pour la réactiver, repasser à `true` et rétablir la section Bars de `public/llms.txt`.
- **Articles** (`/articles`) :
  - Contenu dans `src/data/articles.js` : français et anglais, mise en forme RichText (`#` intertitre, `-` puce, `[texte](url)` lien).
  - Deux articles : VSS et pré-rentrée.
  - **À faire** : article « Fresque de l'environnement ». L'utilisateur doit fournir le lien ou le texte de la publication LinkedIn (LinkedIn demande une connexion).
- **Section « À l'IAE »** (page Événements) :
  - Données dans `src/data/conferences.json`.
  - Tâche programmée `conferences-iae-mensuel`, le 1er du mois à 10h. Elle prépare une branche et une version de test, et attend « publie ».
  - Si le compte change, la recréer depuis `C:\Users\fifla\.claude\scheduled-tasks\conferences-iae-mensuel\SKILL.md`.
- **Cours Google Analytics** : `cours-ga/simuler-trafic.mjs` envoie des visites via le Measurement Protocol, uniquement vers une propriété GA4 de test. La vraie propriété est G-QCSSBRK0S9, à ne pas utiliser.
- **Mesure d'audience** : GA4 chargé après consentement (bandeau CNIL). Notifications push : OneSignal, envoi manuel depuis onesignal.com.

## État au moment de la passation
- `main` = production, avec la version anglaise.
- La branche **`articles`** contient le retrait des bars, les articles, la section « À l'IAE » et le script GA. Version de test : https://articles-bde-app.nathanlefol00.workers.dev. **En attente de validation** par l'utilisateur, puis à fusionner dans `main` et pousser.
- Questions jamais tranchées :
  - lancer `scripts/indexnow.mjs` (il envoie environ 245 URL à api.indexnow.org, demander l'accord avant) ;
  - offre étudiante réelle du PSG ;
  - passer le dépôt GitHub en privé ;
  - retirer `Charte BDE.pdf` du suivi git ;
  - référent VSS du BDE à ajouter à l'article ;
  - retirer du JSON français des bars les notes de travail personnelles (ids 168 et 192).
- Fichiers SQL non suivis à la racine (`add_*.sql`, `fix_jass_logo.sql`) : tous déjà exécutés par l'utilisateur.
