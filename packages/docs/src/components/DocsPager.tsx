"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOCS_ENTRIES } from "@/lib/docs-nav";

const CHEVRON = {
	width: 20,
	height: 20,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.5,
	strokeLinecap: "round" as const,
	strokeLinejoin: "round" as const,
	"aria-hidden": true,
};

export function DocsPager() {
	const pathname = usePathname();
	const index = DOCS_ENTRIES.findIndex((entry) => entry.href === pathname);
	if (index === -1) return null;

	const previous = DOCS_ENTRIES[index - 1];
	const next = DOCS_ENTRIES[index + 1];
	if (!previous && !next) return null;

	return (
		<nav
			aria-label="Docs pages"
			className="mt-16 flex items-start justify-between gap-6 border-t border-rule pt-10"
		>
			{/* The label sits above the title and shares its left edge, so the
			    chevron hangs outside the text column on both sides. */}
			{previous ? (
				<Link href={previous.href} className="flex items-center gap-2">
					<svg {...CHEVRON}>
						<path d="m15 18-6-6 6-6" />
					</svg>
					<span className="flex flex-col items-end">
						<span className="text-sm text-muted">Previous</span>
						<span className="font-semibold">{previous.label}</span>
					</span>
				</Link>
			) : (
				// Holds the next link against the right edge on the first page.
				<span />
			)}

			{next ? (
				<Link href={next.href} className="flex items-center gap-2">
					<span className="flex flex-col">
						<span className="text-sm text-muted">Next</span>
						<span className="font-semibold">{next.label}</span>
					</span>
					<svg {...CHEVRON}>
						<path d="m9 18 6-6-6-6" />
					</svg>
				</Link>
			) : (
				<span />
			)}
		</nav>
	);
}
