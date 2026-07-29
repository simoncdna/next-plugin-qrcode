import { codeToHtml } from "shiki";
import { SHIKI_OPTIONS } from "./shiki-options";

/**
 * Highlights a shell command with the same themes as the MDX pipeline, for the
 * install tabs — their code can't go through @shikijs/rehype since it isn't
 * written as a fence in an .mdx file.
 *
 * Returns the full `<pre class="shiki">…</pre>` markup, so callers must inject
 * it as HTML. That is safe here and only here: the input is the hardcoded
 * command list in ./install-commands.ts, never anything user-supplied.
 */
export function highlightShellCommand(command: string): Promise<string> {
	return codeToHtml(command, { lang: "bash", ...SHIKI_OPTIONS });
}
