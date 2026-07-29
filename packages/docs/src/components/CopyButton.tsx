"use client";

import { useEffect, useState } from "react";

/* Same hairline-stroke pattern as ThemeToggle's and SearchPalette's icons:
   viewBox 0 0 24 24, stroke currentColor, no fill — 14px here, sized for the
   code block header rather than the nav. */
const ICON_PROPS = {
	width: 14,
	height: 14,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.5,
	strokeLinecap: "round" as const,
	strokeLinejoin: "round" as const,
	"aria-hidden": true,
};

const RESET_DELAY_MS = 2000;

function ClipboardIcon() {
	return (
		<svg {...ICON_PROPS}>
			<rect x="9" y="9" width="11" height="11" rx="2" />
			<path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
		</svg>
	);
}

function CheckIcon() {
	return (
		<svg {...ICON_PROPS}>
			<path d="m5 13 4 4L19 7" />
		</svg>
	);
}

type Status = "idle" | "copied" | "failed";

const LABELS: Record<Status, string> = {
	idle: "Copy",
	copied: "Copied",
	failed: "Copy failed",
};

/**
 * Copy-to-clipboard button for the code block header. Takes a getter rather
 * than the text itself so callers can read it at click time — CodeBlock pulls
 * it off the rendered `pre`, InstallTabs off whichever tab is active.
 */
export function CopyButton({ getText }: { getText: () => string }) {
	const [status, setStatus] = useState<Status>("idle");

	// Also cancels a pending reset on unmount, e.g. navigating away right
	// after a copy.
	useEffect(() => {
		if (status === "idle") return;
		const id = setTimeout(() => setStatus("idle"), RESET_DELAY_MS);
		return () => clearTimeout(id);
	}, [status]);

	async function copy() {
		try {
			await navigator.clipboard.writeText(getText());
			setStatus("copied");
		} catch {
			// writeText rejects on an insecure origin or a denied permission.
			// Say so on the button rather than show a success the reader would
			// only discover was a lie when pasting.
			setStatus("failed");
		}
	}

	return (
		<>
			<button
				type="button"
				onClick={copy}
				aria-label={LABELS[status]}
				title={LABELS[status]}
				className="-m-1.5 p-1.5 text-muted transition-colors hover:text-foreground motion-reduce:transition-none"
			>
				{status === "copied" ? <CheckIcon /> : <ClipboardIcon />}
			</button>
			{/* The accessible name changes with the status, but a name change on
			    an already-focused button isn't announced on its own. */}
			<span className="sr-only" aria-live="polite">
				{status === "idle" ? "" : LABELS[status]}
			</span>
		</>
	);
}
