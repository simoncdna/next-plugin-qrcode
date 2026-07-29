import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
	pageExtensions: ["ts", "tsx", "mdx"],
};

const withMDX = createMDX({
	options: {
		remarkPlugins: ["remark-gfm"],
		rehypePlugins: [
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
