"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOCS_ENTRIES } from "@/lib/docs-nav";

export function Sidebar() {
	const pathname = usePathname();

	return (
		<nav
			aria-label="Docs"
			className="flex gap-1 max-md:-mx-6 max-md:overflow-x-auto max-md:scroll-px-6 max-md:px-6 md:flex-col"
		>
			{DOCS_ENTRIES.map(({ href, label }) => {
				const active = pathname === href;
				return (
					<Link
						key={href}
						href={href}
						aria-current={active ? "page" : undefined}
						className={`whitespace-nowrap py-1.5 text-sm transition-colors max-md:px-3 ${
							active ? "font-medium text-accent" : "text-muted hover:text-foreground"
						}`}
					>
						{label}
					</Link>
				);
			})}
		</nav>
	);
}
