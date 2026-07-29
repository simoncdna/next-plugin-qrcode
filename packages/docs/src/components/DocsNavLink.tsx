"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * The one nav link with a current state, so it needs the pathname and therefore
 * the client. Kept apart from Nav so the header itself stays a server component.
 */
export function DocsNavLink() {
	const pathname = usePathname();
	const active = pathname.startsWith("/docs");

	return (
		<Link
			href="/docs/installation"
			aria-current={active ? "page" : undefined}
			className={`mono-label hidden p-2 -m-2 transition-colors sm:block ${
				active ? "text-accent" : "hover:text-foreground"
			}`}
		>
			docs
		</Link>
	);
}
