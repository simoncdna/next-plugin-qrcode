import fs from "node:fs";
import ReactMarkdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { CHANGELOG_PATH } from "@/lib/changelog";

export const metadata = { title: "Changelog" };

export default function ChangelogPage() {
	// Intentionally uncaught: if CHANGELOG.md is missing or has moved, this
	// throw fails the build instead of silently shipping an empty changelog
	// page. Do not wrap in try/catch with a fallback.
	// The relative path assumes cwd is the docs package directory, which
	// holds for `pnpm --filter docs build` and for Vercel with Root
	// Directory = packages/docs.
	const changelog = fs.readFileSync(CHANGELOG_PATH, "utf8");

	return (
		<ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]}>
			{changelog}
		</ReactMarkdown>
	);
}
