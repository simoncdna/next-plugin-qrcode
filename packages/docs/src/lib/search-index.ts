import fs from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import { CHANGELOG_PATH } from "./changelog";

export type SearchEntry = {
	/** The result row label. */
	title: string;
	/** "/docs/options" or "/docs/options#example-with-a-custom-path". */
	href: string;
	/** Owning page, e.g. "Options" — used as the result group heading. */
	page: string;
	kind: "page" | "section";
};

// Relative to the docs package directory, which holds for `pnpm --filter docs
// build` and for Vercel with Root Directory = packages/docs (see CHANGELOG_PATH
// in ./changelog for the same assumption).
const DOCS_APP_DIR = path.join(process.cwd(), "src", "app", "docs");

const MDX_PAGES = ["installation", "usage", "options"] as const;

// A changelog grows without bound; only the 3 most recent versions get their
// subsections indexed so the palette doesn't accumulate ancient entries.
const MAX_INDEXED_CHANGELOG_VERSIONS = 3;

type Heading = { level: number; text: string };

/**
 * Extracts ATX (`#`) headings from raw markdown, ignoring anything inside
 * fenced code blocks — the MDX pages contain bash/ts fences, and a line like
 * `# your Next.js config` inside a comment must not become a heading.
 */
function extractHeadings(markdown: string): Heading[] {
	const headings: Heading[] = [];
	let inFence = false;

	for (const rawLine of markdown.split("\n")) {
		const line = rawLine.trim();

		if (/^(`{3,}|~{3,})/.test(line)) {
			inFence = !inFence;
			continue;
		}
		if (inFence) continue;

		const match = line.match(/^(#{1,6})\s+(.+)$/);
		if (match) {
			headings.push({ level: match[1].length, text: stripInlineMarkdown(match[2].trim()) });
		}
	}

	return headings;
}

/** Strips inline markdown so heading text reads cleanly as a search result label. */
function stripInlineMarkdown(text: string): string {
	return text
		.replace(/`([^`]*)`/g, "$1")
		.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
		.replace(/(\*\*|__)(.*?)\1/g, "$2")
		.replace(/(\*|_)(.*?)\1/g, "$2")
		.trim();
}

/**
 * Builds the page + section entries for one of the MDX doc pages. Anchors
 * must match rehype-slug exactly (same github-slugger package, one fresh
 * instance per page, headings fed in document order) or links land at the
 * page top instead of the section.
 */
function getMdxPageEntries(slug: (typeof MDX_PAGES)[number]): SearchEntry[] {
	const filePath = path.join(DOCS_APP_DIR, slug, "page.mdx");
	const markdown = fs.readFileSync(filePath, "utf8");
	const headings = extractHeadings(markdown);
	const slugger = new GithubSlugger();
	const href = `/docs/${slug}`;

	const entries: SearchEntry[] = [];
	let pageTitle: string = slug;

	for (const heading of headings) {
		const id = slugger.slug(heading.text);

		if (heading.level === 1) {
			pageTitle = heading.text;
			entries.push({ title: pageTitle, href, page: pageTitle, kind: "page" });
		} else if (heading.level === 2 || heading.level === 3) {
			entries.push({ title: heading.text, href: `${href}#${id}`, page: pageTitle, kind: "section" });
		}
	}

	return entries;
}

/**
 * Builds the changelog entries: the page entry is always present; `##`
 * version headings and `###` subsection headings are indexed for only the
 * `MAX_INDEXED_CHANGELOG_VERSIONS` most recent versions (the changelog lists
 * newest first). Every heading is still fed through the slugger in document
 * order — including the ones we don't keep — so dedupe suffixes (e.g. a
 * second "Features" becoming "features-1") line up with what rehype-slug
 * actually produced.
 */
function getChangelogEntries(): SearchEntry[] {
	const markdown = fs.readFileSync(CHANGELOG_PATH, "utf8");
	const headings = extractHeadings(markdown);
	const slugger = new GithubSlugger();
	const href = "/docs/changelog";

	const entries: SearchEntry[] = [{ title: "Changelog", href, page: "Changelog", kind: "page" }];
	let versionCount = 0;
	let withinIndexedVersion = false;
	// e.g. "0.2.0", from a version heading like "0.2.0 (2026-07-28)".
	let currentVersion = "";

	for (const heading of headings) {
		const id = slugger.slug(heading.text);

		if (heading.level === 1) {
			continue; // the "Changelog" h1, already covered by the page entry above
		}

		if (heading.level === 2) {
			versionCount += 1;
			withinIndexedVersion = versionCount <= MAX_INDEXED_CHANGELOG_VERSIONS;
			currentVersion = heading.text.split(" ")[0];
		}

		if ((heading.level === 2 || heading.level === 3) && withinIndexedVersion) {
			// Subsection names repeat across versions ("Features" in 0.2.0 AND
			// 0.1.0), so the version is part of the label; two identical rows
			// would be ambiguous to the user and collide in cmdk's value space.
			const title = heading.level === 3 ? `${heading.text} · ${currentVersion}` : heading.text;
			entries.push({ title, href: `${href}#${id}`, page: "Changelog", kind: "section" });
		}
	}

	return entries;
}

/**
 * Build-time search index: page titles + section headings only (no full-text
 * search). Server-only (reads from the filesystem) — call it from a server
 * component and pass the result down to the client search palette.
 */
export function getSearchIndex(): SearchEntry[] {
	return [
		{ title: "Home", href: "/", page: "Home", kind: "page" },
		...MDX_PAGES.flatMap(getMdxPageEntries),
		{ title: "Demo", href: "/docs/demo", page: "Demo", kind: "page" },
		...getChangelogEntries(),
	];
}
