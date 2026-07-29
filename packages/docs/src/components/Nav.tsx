import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

const GITHUB_URL = "https://github.com/simoncdna/next-plugin-qrcode";
const NPM_URL = "https://www.npmjs.com/package/next-plugin-qrcode";

export function Nav() {
	return (
		<header className="border-b border-rule">
			<nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
				<Link href="/" className="shrink-0 whitespace-nowrap font-mono text-sm font-medium">
					next-plugin-qrcode
				</Link>
				<div className="flex items-center gap-5 sm:gap-6">
					<Link
						href="/docs/installation"
						className="mono-label hidden p-2 -m-2 hover:text-foreground transition-colors sm:block"
					>
						docs
					</Link>
					<a href={GITHUB_URL} className="mono-label p-2 -m-2 hover:text-foreground transition-colors">
						github
					</a>
					<a
						href={NPM_URL}
						className="mono-label hidden p-2 -m-2 hover:text-foreground transition-colors sm:block"
					>
						npm
					</a>
					<ThemeToggle />
				</div>
			</nav>
		</header>
	);
}
