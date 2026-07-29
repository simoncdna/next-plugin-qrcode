import Link from "next/link";
import { getSearchIndex } from "@/lib/search-index";
import { DocsNavLink } from "./DocsNavLink";
import { SearchPalette } from "./SearchPalette";
import { ThemeToggle } from "./ThemeToggle";

const GITHUB_URL = "https://github.com/simoncdna/next-plugin-qrcode";
const NPM_URL = "https://www.npmjs.com/package/next-plugin-qrcode";

export function Nav() {
	const searchEntries = getSearchIndex();

	return (
		<header className="border-b border-rule">
			<nav className="flex w-full items-center justify-between gap-6 px-6 py-4">
				{/* Brand and section links share the left edge, the way the Next.js docs
				    do it; search and the theme toggle sit on the right. */}
				<div className="flex items-center gap-10">
					<Link
						href="/"
						className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-mono text-sm font-medium"
					>
						{/* The favicon mark (src/app/icon.svg), same geometry and same fixed
						    colors: it is the brand plate, identical on every surface. */}
						<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
							<rect width="24" height="24" rx="5" fill="#171717" />
							<g fill="#ffffff">
								<rect x="5" y="5" width="5" height="5" />
								<rect x="14" y="5" width="5" height="5" />
								<rect x="5" y="14" width="5" height="5" />
								<rect x="14" y="14" width="2" height="2" />
								<rect x="17" y="17" width="2" height="2" />
							</g>
						</svg>
						next-plugin-qrcode
					</Link>
					{/*
					 * Below `sm` the nav content column is 272px: brand (~151px) +
					 * search trigger (~34px) + theme toggle (~16px laid out) + gaps
					 * ≈ 241px. The three links drop to `hidden sm:block` — the footer
					 * keeps github and npm reachable (see Footer.tsx).
					 */}
					<div className="flex items-center gap-6">
						<DocsNavLink />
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
					</div>
				</div>
				<div className="flex shrink-0 items-center gap-5 sm:gap-6">
					<SearchPalette entries={searchEntries} />
					<ThemeToggle />
				</div>
			</nav>
		</header>
	);
}
