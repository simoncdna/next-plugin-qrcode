import Link from "next/link";

export default function Home() {
	return (
		<main className="mx-auto w-full max-w-5xl px-6">
			<section className="py-24 md:py-36">
				<p className="mono-label mb-6">next dev, on your phone</p>
				<h1 className="max-w-2xl text-5xl font-semibold tracking-tight md:text-6xl">
					Scan. Open. Develop.
				</h1>
				<p className="mt-6 max-w-xl text-lg text-muted">
					Shows a QR code in your terminal when the Next.js dev server starts.
					Scan it to open your app on your phone. Works with webpack and Turbopack.
				</p>
				<div className="mt-10 flex flex-wrap items-center gap-4">
					<code className="rounded border border-rule bg-surface px-4 py-2 font-mono text-sm">
						npm i -D next-plugin-qrcode
					</code>
					<Link href="/docs/installation" className="mono-label link-wipe text-foreground">
						Read the docs
						<span aria-hidden="true" className="link-wipe-arrow">
							→
						</span>
					</Link>
				</div>
			</section>

			<hr className="border-0 border-t border-rule" />

			<section className="grid gap-10 py-16 md:grid-cols-3">
				<div>
					<h2 className="mono-label mb-3 font-medium text-foreground">zero config</h2>
					<p className="text-sm text-muted">
						Wrap your config with <code className="font-mono">withQRCode</code> and start the dev
						server. Nothing else to set up.
					</p>
				</div>
				<div>
					<h2 className="mono-label mb-3 font-medium text-foreground">webpack &amp; turbopack</h2>
					<p className="text-sm text-muted">
						Runs at config evaluation time — no bundler integration, so it works with both.
					</p>
				</div>
				<div>
					<h2 className="mono-label mb-3 font-medium text-foreground">your local network</h2>
					<p className="text-sm text-muted">
						The QR code encodes your machine&apos;s LAN address, so your phone opens the same dev
						server.
					</p>
				</div>
			</section>
		</main>
	);
}
