"use client";

import { useEffect, useState } from "react";

/* Drawn as hairline strokes rather than filled glyphs, to sit in the same
   1px visual language as the rules the rest of the site is built from. */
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

function MoonIcon() {
	return (
		<svg {...ICON_PROPS}>
			<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
		</svg>
	);
}

function SunIcon() {
	return (
		<svg {...ICON_PROPS}>
			<circle cx="12" cy="12" r="4.5" />
			<path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
		</svg>
	);
}

export function ThemeToggle() {
	const [theme, setTheme] = useState<"light" | "dark" | null>(null);

	useEffect(() => {
		const current = document.documentElement.dataset.theme;
		setTheme(current === "dark" ? "dark" : "light");
	}, []);

	function toggle() {
		const next = theme === "dark" ? "light" : "dark";
		document.documentElement.dataset.theme = next;
		try {
			localStorage.setItem("theme", next);
		} catch {
			// ignore (e.g. Safari Private Mode)
		}
		setTheme(next);
	}

	return (
		<button
			type="button"
			onClick={toggle}
			aria-label={
				theme === null ? "Toggle theme" : theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
			}
			className="mono-label cursor-pointer border-0 bg-transparent p-2 -m-2 hover:text-foreground transition-colors"
		>
			{/* The box is always 16px so the nav never shifts: pre-hydration it is empty
			    (server and first client render must match), then the icon fills it. */}
			<span className="block h-4 w-4">
				{theme === null ? null : theme === "dark" ? <SunIcon /> : <MoonIcon />}
			</span>
		</button>
	);
}
