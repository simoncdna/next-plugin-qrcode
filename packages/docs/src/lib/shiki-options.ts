/**
 * Shiki settings shared by the two places code gets highlighted: the MDX
 * pipeline (@shikijs/rehype in next.config.ts) and the build-time highlighting
 * of the install commands (./highlight.ts). Both must agree or the install
 * block would render in different colours than every other code block.
 *
 * Keep this module import-free: next.config.ts pulls it in at config
 * evaluation time, and Turbopack requires rehype plugin options to be
 * serializable — a plain object literal is, a function or a class is not.
 */
export const SHIKI_OPTIONS = {
	themes: { light: "github-light", dark: "github-dark" },
	defaultColor: false,
	/** Emits `language-*` on the block so CodeBlock can label it. */
	addLanguageClass: true,
} as const;
