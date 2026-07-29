"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOCS_ENTRIES } from "@/lib/docs-nav";

const CHEVRON = {
	width: 18,
	height: 18,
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
			className="mt-16 flex items-start justify-between gap-6 border-t border-rule pt-8"
		>
			{previous ? (
				<Link href={previous.href} className="group flex flex-col gap-1">
					<span className="text-sm text-muted">Previous</span>
					<span className="flex items-center gap-2 font-medium transition-colors group-hover:text-accent">
						<svg {...CHEVRON} className="transition-transform group-hover:-translate-x-1">
							<path d="m15 18-6-6 6-6" />
						</svg>
						{previous.label}
					</span>
				</Link>
			) : (
				// Holds the right-hand link against the right edge on the first page.
				<span />
			)}

			{next ? (
				<Link href={next.href} className="group flex flex-col items-end gap-1 text-right">
					<span className="text-sm text-muted">Next</span>
					<span className="flex items-center gap-2 font-medium transition-colors group-hover:text-accent">
						{next.label}
						<svg {...CHEVRON} className="transition-transform group-hover:translate-x-1">
							<path d="m9 18 6-6-6-6" />
						</svg>
					</span>
				</Link>
			) : (
				<span />
			)}
		</nav>
	);
}
