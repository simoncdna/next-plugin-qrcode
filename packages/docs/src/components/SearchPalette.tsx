"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import type { SearchEntry } from "@/lib/search-index";

/* Same hairline-stroke pattern as ThemeToggle's icons: 16px, viewBox 0 0 24 24,
   stroke currentColor, no fill. */
const ICON_PROPS = {
	width: 16,
	height: 16,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.5,
	strokeLinecap: "round" as const,
	strokeLinejoin: "round" as const,
	"aria-hidden": true,
};

function SearchIcon() {
	return (
		<svg {...ICON_PROPS}>
			<circle cx="11" cy="11" r="7" />
			<path d="m21 21-4.3-4.3" />
		</svg>
	);
}

function isEditableTarget(target: EventTarget | null): boolean {
	if (!(target instanceof HTMLElement)) return false;
	return target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable;
}

function groupByPage(entries: SearchEntry[]): [string, SearchEntry[]][] {
	const groups = new Map<string, SearchEntry[]>();
	for (const entry of entries) {
		const group = groups.get(entry.page);
		if (group) {
			group.push(entry);
		} else {
			groups.set(entry.page, [entry]);
		}
	}
	return [...groups.entries()];
}

/**
 * Owns both the nav trigger button and the ⌘K dialog, so Nav (a server
 * component) only has to render `<SearchPalette entries={...} />` — no
 * separate client wiring needed there.
 */
export function SearchPalette({ entries }: { entries: SearchEntry[] }) {
	const [open, setOpen] = useState(false);
	// null pre-hydration so the server and first client render match (same
	// trick as ThemeToggle's icon slot); filled in after mount.
	const [isMac, setIsMac] = useState<boolean | null>(null);
	const router = useRouter();
	const groups = groupByPage(entries);

	useEffect(() => {
		const platform =
			(navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ??
			navigator.platform ??
			navigator.userAgent;
		setIsMac(/mac|iphone|ipad|ipod/i.test(platform));
	}, []);

	useEffect(() => {
		function onKeyDown(event: KeyboardEvent) {
			if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;

			setOpen((wasOpen) => {
				// Already open: the shortcut is ours to close it, whatever has focus
				// (including our own search input).
				if (wasOpen) {
					event.preventDefault();
					return false;
				}
				// Closed, and the user is typing somewhere on the page (e.g. the
				// demo's port/path fields) — leave the keystroke alone.
				if (isEditableTarget(event.target)) return wasOpen;

				event.preventDefault();
				return true;
			});
		}

		document.addEventListener("keydown", onKeyDown);
		return () => document.removeEventListener("keydown", onKeyDown);
	}, []);

	function select(href: string) {
		setOpen(false);
		router.push(href);
	}

	return (
		<>
			{/* Reads as a search field rather than a button. Below `sm` it collapses
			    to the icon alone so the nav still fits a 320px screen. */}
			<button
				type="button"
				onClick={() => setOpen(true)}
				aria-label="Search documentation"
				className="flex items-center gap-2 rounded border border-rule bg-surface p-2 text-muted transition-colors hover:border-muted hover:text-foreground sm:w-72 sm:justify-between sm:py-1.5 sm:pl-3 sm:pr-1.5"
			>
				<span className="flex items-center gap-2">
					<SearchIcon />
					<span className="hidden text-sm sm:inline">Search documentation...</span>
				</span>
				{/* Negative tracking because the mono face gives ⌘ a full character
				    cell, which reads as a gap between the modifier and the key. */}
				{/* The mono face gives every glyph a full cell, so the negative tracking
				    cancels those side bearings and the gap is then the real spacing. */}
				<span className="hidden h-5 items-center justify-center gap-px rounded border border-rule bg-background px-1 font-mono text-[10px] leading-none tracking-[-0.06em] sm:inline-flex">
					{isMac === null ? null : isMac ? (
						<>
							<span className="text-[15px] leading-none">⌘</span>
							<span className="leading-none">K</span>
						</>
					) : (
						"Ctrl K"
					)}
				</span>
			</button>
			{/* Portal'd by cmdk into a Radix Dialog — Escape-to-close and the
			    scrim's click-outside-to-close come for free from Radix. */}
			<Command.Dialog
				open={open}
				onOpenChange={setOpen}
				label="Search documentation"
				shouldFilter
				overlayClassName="fixed inset-0 z-50 bg-black/50"
				contentClassName="fixed left-1/2 top-24 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded border border-rule bg-background"
			>
				<Command.Input
					autoFocus
					placeholder="Search documentation..."
					className="w-full border-0 border-b border-rule bg-transparent px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted"
				/>
				<Command.List className="max-h-80 overflow-y-auto p-2">
					<Command.Empty className="mono-label px-2 py-6 text-center">No results</Command.Empty>
					{groups.map(([page, items]) => (
						<Command.Group
							key={page}
							heading={<span className="mono-label block px-2 pb-2 pt-3 first:pt-1">{page}</span>}
						>
							{items.map((entry) => (
								<Command.Item
									key={entry.href}
									// href included so the value is unique: cmdk keys selection by
									// value string, and duplicates break arrow-key navigation.
									value={`${entry.page} ${entry.title} ${entry.href}`}
									onSelect={() => select(entry.href)}
									className="cursor-pointer rounded px-2 py-2 text-sm text-foreground data-[selected=true]:bg-surface data-[selected=true]:text-foreground"
								>
									{entry.title}
								</Command.Item>
							))}
						</Command.Group>
					))}
				</Command.List>
			</Command.Dialog>
		</>
	);
}
