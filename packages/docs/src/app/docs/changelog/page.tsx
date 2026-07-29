import fs from "node:fs";
import path from "node:path";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export const metadata = { title: "Changelog" };

export default function ChangelogPage() {
	// Intentionally uncaught: if CHANGELOG.md is missing or has moved, this
	// throw fails the build instead of silently shipping an empty changelog
	// page. Do not wrap in try/catch with a fallback.
	// The relative path assumes cwd is the docs package directory, which
	// holds for `pnpm --filter docs build` and for Vercel with Root
	// Directory = packages/docs.
	const changelog = fs.readFileSync(
		path.join(process.cwd(), "..", "next-plugin-qrcode", "CHANGELOG.md"),
		"utf8"
	);

	return <ReactMarkdown remarkPlugins={[remarkGfm]}>{changelog}</ReactMarkdown>;
}
