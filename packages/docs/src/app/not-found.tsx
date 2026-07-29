import Link from "next/link";

export default function NotFound() {
	return (
		<main className="mx-auto flex max-w-5xl flex-1 flex-col items-start justify-center gap-6 px-6 py-32">
			<p className="mono-label">404</p>
			<h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
			<Link href="/" className="mono-label border-b border-foreground pb-0.5 text-foreground">
				Back home <span aria-hidden="true">→</span>
			</Link>
		</main>
	);
}
