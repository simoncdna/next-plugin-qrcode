import Link from "next/link";
import { getSearchIndex } from "@/lib/search-index";
import { SearchPalette } from "./SearchPalette";
import { ThemeToggle } from "./ThemeToggle";

const GITHUB_URL = "https://github.com/simoncdna/next-plugin-qrcode";
const NPM_URL = "https://www.npmjs.com/package/next-plugin-qrcode";

export function Nav() {
	const searchEntries = getSearchIndex();

	return (
		<header className="border-b border-rule">
			<nav className="flex w-full items-center justify-between px-6 py-4">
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
					{/*
					 * Below `sm` the nav content column is 272px: brand (~151px) +
					 * search-trigger icon (~34px) + theme toggle (~34px) + 2 gaps
					 * (20px) ≈ 259px. Github and npm both drop to `hidden sm:block` —
					 * the footer keeps them reachable on small screens (see Footer.tsx).
					 */}
					<a
						href={GITHUB_URL}
						className="mono-label hidden p-2 -m-2 hover:text-foreground transition-colors sm:block"
					>
						github
					</a>
					<a
						href={NPM_URL}
						className="mono-label hidden p-2 -m-2 hover:text-foreground transition-colors sm:block"
					>
						npm
					</a>
					<SearchPalette entries={searchEntries} />
					<ThemeToggle />
				</div>
			</nav>
		</header>
	);
}
