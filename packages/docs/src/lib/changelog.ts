import path from "node:path";

// Shared by the changelog page (src/app/docs/changelog/page.tsx) and the
// build-time search index (src/lib/search-index.ts) so both read the exact
// same file — the relative path assumes cwd is the docs package directory,
// which holds for `pnpm --filter docs build` and for Vercel with Root
// Directory = packages/docs.
export const CHANGELOG_PATH = path.join(process.cwd(), "..", "next-plugin-qrcode", "CHANGELOG.md");
