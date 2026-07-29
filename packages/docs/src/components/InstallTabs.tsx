"use client";

import { useEffect, useState } from "react";
import type { PackageManagerId } from "@/lib/install-commands";
import { CopyButton } from "./CopyButton";

const STORAGE_KEY = "next-plugin-qrcode:package-manager";

export type InstallVariant = {
	id: PackageManagerId;
	command: string;
	/** Shiki markup for `command`, highlighted at build time. */
	html: string;
};

/**
 * Package-manager tabs for the install command. Each variant arrives
 * pre-highlighted from the server (see InstallCommand) so switching tabs costs
 * no JS beyond swapping markup, and the first paint is already coloured.
 *
 * Buttons are a toggle group rather than a `role="tablist"`: tabs come with a
 * keyboard contract (arrow keys move between them) this doesn't implement, and
 * claiming the role without the behaviour is worse than not claiming it.
 */
export function InstallTabs({ variants }: { variants: InstallVariant[] }) {
	const [activeId, setActiveId] = useState<PackageManagerId>(variants[0].id);

	// Read in an effect, not during render: the server has no localStorage, so
	// using it for the initial state would hydrate against different markup.
	useEffect(() => {
		const saved = readStoredPreference();
		if (saved && variants.some((variant) => variant.id === saved)) {
			setActiveId(saved);
		}
	}, [variants]);

	const active = variants.find((variant) => variant.id === activeId) ?? variants[0];

	function select(id: PackageManagerId) {
		setActiveId(id);
		storePreference(id);
	}

	return (
		<div className="code-block">
			<div className="code-block-header">
				<div className="flex items-center gap-1" role="group" aria-label="Package manager">
					{variants.map((variant) => (
						<button
							key={variant.id}
							type="button"
							onClick={() => select(variant.id)}
							aria-pressed={variant.id === active.id}
							className="mono-label rounded border border-transparent px-2 py-1 transition-colors hover:text-foreground aria-pressed:border-rule aria-pressed:bg-background aria-pressed:text-foreground motion-reduce:transition-none"
						>
							{variant.id}
						</button>
					))}
				</div>
				<CopyButton getText={() => active.command} />
			</div>
			{/* Build-time shiki markup for a hardcoded command list — see
			    highlightShellCommand on why injecting HTML is safe here. */}
			<div dangerouslySetInnerHTML={{ __html: active.html }} />
		</div>
	);
}

function readStoredPreference(): PackageManagerId | null {
	try {
		return localStorage.getItem(STORAGE_KEY) as PackageManagerId | null;
	} catch {
		// Storage can be unavailable (Safari private browsing, blocked
		// cookies). Remembering a tab is a nicety, so fall back to the
		// default rather than surface anything to the reader.
		return null;
	}
}

function storePreference(id: PackageManagerId): void {
	try {
		localStorage.setItem(STORAGE_KEY, id);
	} catch {
		// Same as above: the tab still switches, it just won't be remembered.
	}
}
