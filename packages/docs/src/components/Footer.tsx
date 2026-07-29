const GITHUB_URL = "https://github.com/simoncdna/next-plugin-qrcode";
const NPM_URL = "https://www.npmjs.com/package/next-plugin-qrcode";

export function Footer() {
	return (
		<footer className="border-t border-rule">
			<div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-8">
				<span className="mono-label">MIT License</span>
				<div className="flex items-center gap-5">
					<a href={GITHUB_URL} className="mono-label p-2 -m-2 hover:text-foreground transition-colors">
						github
					</a>
					<a href={NPM_URL} className="mono-label p-2 -m-2 hover:text-foreground transition-colors">
						npm
					</a>
				</div>
			</div>
		</footer>
	);
}
