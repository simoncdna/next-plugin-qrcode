import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
	return (
		<main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start justify-center gap-6 px-6 py-24">
			<p className="mono-label">404</p>
			<h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
			<Link href="/" className="mono-label link-wipe text-foreground">
				Back home
				<span aria-hidden="true" className="link-wipe-arrow">
					→
				</span>
			</Link>
		</main>
	);
}
