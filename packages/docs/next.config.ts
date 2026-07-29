import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// The pnpm workspace root, not this package's own directory: pnpm's
// node_modules symlinks (e.g. node_modules/next) resolve up through
// ../../../node_modules/.pnpm/..., which lives at the workspace root two
// levels above packages/docs. Pinning turbopack.root to packages/docs
// itself breaks module resolution across that symlink boundary.
const workspaceRoot = path.join(
	path.dirname(fileURLToPath(import.meta.url)),
	"..",
	".."
);

const nextConfig: NextConfig = {
	pageExtensions: ["ts", "tsx", "mdx"],
	turbopack: {
		root: workspaceRoot,
	},
};

const withMDX = createMDX({
	options: {
		remarkPlugins: ["remark-gfm"],
		rehypePlugins: [
			"rehype-slug",
			[
				"@shikijs/rehype",
				{
					themes: { light: "github-light", dark: "github-dark" },
					defaultColor: false,
				},
			],
		],
	},
});

export default withMDX(nextConfig);
