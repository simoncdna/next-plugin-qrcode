"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ENTRIES = [
	{ href: "/docs/installation", label: "Installation" },
	{ href: "/docs/usage", label: "Usage" },
	{ href: "/docs/options", label: "Options" },
	{ href: "/docs/demo", label: "Demo" },
	{ href: "/docs/changelog", label: "Changelog" },
];

export function Sidebar() {
	const pathname = usePathname();

	return (
		<nav aria-label="Docs" className="flex gap-1 max-md:overflow-x-auto md:flex-col">
			{ENTRIES.map(({ href, label }) => {
				const active = pathname === href;
				return (
					<Link
						key={href}
						href={href}
						aria-current={active ? "page" : undefined}
						className={`whitespace-nowrap rounded px-3 py-1.5 text-sm transition-colors ${
							active ? "bg-surface text-foreground" : "text-muted hover:text-foreground"
						}`}
					>
						{label}
					</Link>
				);
			})}
		</nav>
	);
}
