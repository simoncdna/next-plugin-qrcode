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
		localStorage.setItem("theme", next);
		setTheme(next);
	}

	return (
		<button
			type="button"
			onClick={toggle}
			aria-label="Toggle theme"
			className="mono-label cursor-pointer border-0 bg-transparent p-0 hover:text-foreground transition-colors"
		>
			{/* Stable placeholder pre-hydration to avoid mismatch */}
			{theme === null ? "····" : theme === "dark" ? "light" : "dark"}
		</button>
	);
}
