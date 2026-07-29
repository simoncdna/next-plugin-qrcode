"use client";

import { isValidElement, useRef } from "react";
import { CopyButton } from "./CopyButton";

const TERMINAL_LANGUAGES = new Set(["bash", "sh", "shell", "zsh"]);

const LANGUAGE_LABELS: Record<string, string> = {
	ts: "TypeScript",
	tsx: "TypeScript",
	js: "JavaScript",
	json: "JSON",
	css: "CSS",
};

/**
 * Reads the language off the `language-*` class that @shikijs/rehype's
 * `addLanguageClass` emits — on the inner `code`, not on the `pre` this
 * component renders, hence the hop through children.
 *
 * The language is all we have to label a block with: Turbopack only accepts
 * serializable rehype options, which rules out `parseMetaString`, so a fence
 * can't carry a filename title.
 */
function languageOf(children: React.ReactNode): string | null {
	if (!isValidElement<{ className?: string }>(children)) return null;
	return /(?:^|\s)language-([\w-]+)/.exec(children.props.className ?? "")?.[1] ?? null;
}

/**
 * The `pre` renderer for MDX pages (see mdx-components.tsx): wraps every fenced
 * code block in a header carrying the language and a copy button. The button
 * sits in the header rather than over the code, because `.shiki` scrolls
 * horizontally and anything inside it would slide out of view with the code.
 */
export function CodeBlock(props: React.ComponentPropsWithoutRef<"pre">) {
	const preRef = useRef<HTMLPreElement>(null);
	const language = languageOf(props.children);
	const isTerminal = language !== null && TERMINAL_LANGUAGES.has(language);
	const label = isTerminal ? "Terminal" : language && (LANGUAGE_LABELS[language] ?? language);

	return (
		<div className="code-block">
			<div className="code-block-header">
				<span className="mono-label flex items-center gap-2">
					{isTerminal && <span aria-hidden>{">_"}</span>}
					{label}
				</span>
				{/* Shiki emits one span per line separated by real newlines, so
				    textContent already reads as the original snippet. */}
				<CopyButton getText={() => preRef.current?.textContent ?? ""} />
			</div>
			<pre ref={preRef} {...props} />
		</div>
	);
}
