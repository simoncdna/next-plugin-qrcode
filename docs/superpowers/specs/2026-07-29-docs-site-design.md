# Design — Site vitrine & documentation de next-plugin-qrcode

Date : 2026-07-29
Statut : validé section par section en brainstorming, en attente de relecture finale

## Objectif

Un site vitrine + documentation publique pour le package npm `next-plugin-qrcode`,
afin de donner de la visibilité au plugin et de documenter son API (`withQRCode`,
options `port`/`path`, support webpack & Turbopack).

## Décisions validées

| Sujet | Décision |
| --- | --- |
| Objectif | Site vitrine + docs publique |
| Stack | Next.js App Router from scratch (pas de framework de docs) |
| Emplacement | Nouveau package `packages/docs` dans le monorepo pnpm |
| Structure | Landing + espace `/docs` avec sidebar (option B) |
| Typographie | Geist Sans + Geist Mono (option A, DA de marie-portfolio) |
| Couleurs | Light = blanc/noir de marie-portfolio, dark = void/crème de portfoliov3 |
| Contenu | Landing, docs (install/usage/options), demo interactive, changelog |
| Déploiement | Vercel, root directory `packages/docs` |
| Workflow | Worktree `.worktrees/docs-site`, branche `feat/docs-site` basée sur `main` |

## Architecture & stack

- Next.js (App Router, dernière stable) + TypeScript, dans `packages/docs`
- Tailwind CSS v4 — tokens CSS dans `globals.css` exposés via `@theme inline`
  (même approche que les deux portfolios)
- MDX via `@next/mdx` pour les pages docs
- Fonts : Geist Sans + Geist Mono via `next/font/google`
- Coloration syntaxique des blocs de code : Shiki, thèmes clair/sombre assortis
- Script racine ajouté au monorepo : `"docs": "pnpm --filter docs dev"`

### Routes

```
/                    → landing vitrine (hero, pitch, install une ligne, liens docs/GitHub/npm)
/docs/installation   → installation
/docs/usage          → usage de withQRCode
/docs/options        → options port/path + exemples
/docs/demo           → demo interactive
/docs/changelog      → changelog
```

- Layout `/docs` : sidebar fixe à gauche (5 entrées), contenu MDX à droite
  (largeur max ~720px), nav top commune : logo texte, liens docs / GitHub / npm,
  toggle light/dark.
- Les liens GitHub pointent vers `github.com/simoncdna/next-plugin-qrcode`
  (compte renommé).
- Footer minimal commun à toutes les pages : mention MIT License, liens
  github/npm — le lien `npm` disparaissant du `Nav` en mobile (`<sm`), le
  footer reste le seul endroit qui le garde atteignable sur petit écran.

## Design system

### Tokens

| Token | Light (marie-portfolio) | Dark (portfoliov3) |
| --- | --- | --- |
| `--background` | `#ffffff` | `#0c0c0e` (void) |
| `--foreground` | `#171717` | `#faf6f1` (crème) |
| `--muted` | `#171717` à ~62 % (`rgba(23,23,23,0.62)`, WCAG AA) | `#7c7d86` (silver-muted) |
| `--rule` (hairlines) | `#dedede` | `#26272c` (steel) |
| `--surface` (code, cartes) | `#fafafa` | `#101013` (ink-2) |

### Thème light/dark

- Défaut : préférence système (`prefers-color-scheme`)
- Toggle dans la nav → pose `data-theme` sur `<html>`, persiste en `localStorage`
- Petit script inline anti-flash dans le layout ; pas de dépendance `next-themes`

### Langage visuel

- Hairlines 1px comme seul séparateur ; pas d'ombres ; radius ≤ 4px
- Labels : Geist Mono, uppercase, letterspacing large, ~11px
- Titres : Geist 600, letterspacing négatif ; texte : Geist 400
- Beaucoup de blanc, contenu docs max ~720px
- Blocs de code : fond `--surface`, hairline, Geist Mono

## Demo interactive (`/docs/demo`)

Une fenêtre de terminal factice qui reproduit ce que le plugin affiche au
démarrage du dev server.

- Deux champs : `port` et `path` ; le QR ASCII se régénère en direct (debounce)
- Génération côté client avec la lib `qrcode` (sortie texte en blocs unicode,
  équivalent visuel de `qrcode-terminal` utilisé par le plugin)
- URL encodée : `http://192.168.1.42:<port><path>` — IP locale d'exemple,
  clairement libellée comme telle (le navigateur ne connaît pas l'IP LAN du visiteur)
- Port invalide (hors 1–65535) → le terminal affiche le message d'erreur que le
  plugin afficherait réellement (documente aussi ce comportement)
- Le terminal reste sombre en light et dark : c'est un objet, pas une surface du site

## Changelog (`/docs/changelog`)

- Source unique : `packages/next-plugin-qrcode/CHANGELOG.md`, lu au build
  (`fs.readFile` relatif au monorepo) et rendu en HTML
- Aucune duplication de contenu ; fichier introuvable → échec du build
  (jamais de page vide en prod)

## Gestion d'erreurs

- Page 404 stylée dans la DA
- Demo : validation douce du port, message d'erreur fidèle au plugin
- Changelog : build qui casse plutôt qu'une page vide

## Tests

- Vitest sur la logique de la demo : construction d'URL (`port`/`path` →
  `http://ip:port/path`), validation du port, normalisation du path
  (avec/sans `/` initial)
- `pnpm --filter docs build` comme vérification globale (typecheck + MDX +
  lecture du changelog) avant chaque PR
- Pas de e2e : coût > valeur pour un site de docs

## Workflow

- Worktree : `.worktrees/docs-site` (ignoré par git), branche `feat/docs-site`
  basée sur `main` — le support Turbopack (PR #3) et le renommage GitHub (PR #4)
  y sont déjà mergés
- Le site fera l'objet de sa propre PR vers `main`
- Déploiement Vercel : projet pointé sur le repo, root directory `packages/docs`

## Recherche (⌘K)

- Palette de commande (`cmdk`), ouverte par `⌘K` / `Ctrl K` ou un bouton dans
  le `Nav` — le raccourci n'intercepte pas la frappe quand le focus est déjà
  dans un champ de la page (ex. les inputs `port`/`path` de la demo)
- Portée volontairement restreinte : titres de page + titres de section
  (`##`/`###`), pas de recherche plein texte
- Index construit au build à partir des fichiers réels (pages MDX,
  `CHANGELOG.md`) plutôt que maintenu à la main, pour ne pas driver ; les
  ancres utilisent `github-slugger` (même lib que `rehype-slug`) pour rester
  cohérentes avec les ids réellement injectés dans le HTML
- Le changelog grossissant sans fin, seules les sous-sections des 3 versions
  les plus récentes sont indexées (l'entrée de page "Changelog" reste, elle,
  toujours présente)

## Hors scope

- Recherche plein texte dans la palette (index limite aux titres et
  sections ; extension envisagee mais reportee)

- Recherche plein texte dans les docs, versioning des docs, i18n
- E2e / tests visuels
- Contenu marketing au-delà de la landing (blog, etc.)
