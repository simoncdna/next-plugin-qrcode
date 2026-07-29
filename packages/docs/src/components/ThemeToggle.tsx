"use client";

import { useEffect, useState } from "react";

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
			{/* Stable placeholder pre-hydration to avoid mismatch */}
			{theme === null ? "·····" : theme === "dark" ? "light" : "dark"}
		</button>
	);
}
