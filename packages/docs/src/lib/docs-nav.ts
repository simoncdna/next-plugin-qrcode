export type DocsEntry = { href: string; label: string };

/**
 * The docs reading order. Single source for the sidebar and the previous/next
 * pager, so a page can never appear in one and not the other.
 */
export const DOCS_ENTRIES: DocsEntry[] = [
	{ href: "/docs/installation", label: "Installation" },
	{ href: "/docs/usage", label: "Usage" },
	{ href: "/docs/options", label: "Options" },
	{ href: "/docs/demo", label: "Demo" },
	{ href: "/docs/changelog", label: "Changelog" },
];
