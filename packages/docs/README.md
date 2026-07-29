# docs

Marketing + documentation site for [`next-plugin-qrcode`](../next-plugin-qrcode),
built with Next.js (App Router), Tailwind CSS v4 and MDX.

## Develop

```bash
pnpm install
pnpm docs          # from the repo root (alias for: pnpm --filter docs dev)
```

Tests (demo logic) and production build:

```bash
pnpm --filter docs test:run
pnpm --filter docs build
```

## Content

- Landing: `src/app/page.tsx`
- Docs pages: `src/app/docs/*/page.mdx` (installation, usage, options) and
  `page.tsx` (demo, changelog)
- The changelog page renders `packages/next-plugin-qrcode/CHANGELOG.md` at build
  time. The read throws on purpose if the file is missing, so the build fails
  rather than shipping an empty page.
- The ⌘K search index is built at build time from the MDX headings and the
  changelog. New sections appear in it automatically.

## Deploy (Vercel)

Two project settings are required when importing the repo:

1. **Root Directory** = `packages/docs`
2. **Include source files outside of the Root Directory in the Build Step** =
   enabled. The changelog page and the search index read
   `packages/next-plugin-qrcode/CHANGELOG.md`, which lives outside the root
   directory; without this setting the build fails with `ENOENT`.

After the first deploy, update `metadataBase` in `src/app/layout.tsx` if the
production URL differs from `https://next-plugin-qrcode.vercel.app`.

Caveat for later: if an Ignored Build Step (or `turbo-ignore`) scoped to
`packages/docs` is ever added, a CHANGELOG-only commit would skip the deploy and
the published changelog would silently freeze.
