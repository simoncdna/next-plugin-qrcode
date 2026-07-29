"use client";

import { useEffect, useState } from "react";

/**
 * Live knobs for the values that are otherwise a guess-edit-reload loop.
 * Everything is written straight onto <html> as custom properties or a
 * data attribute, so the page responds without a rebuild.
 *
 * Development only — Nav renders it behind a NODE_ENV check, so the whole
 * component is dropped from the production bundle.
 */

const VARIANTS = [
	{ value: "erase", label: "Erase + redraw" },
	{ value: "sweep", label: "Accent sweep" },
	{ value: "thicken", label: "Thicken" },
] as const;

const DEFAULTS = {
	variant: "erase" as (typeof VARIANTS)[number]["value"],
	wipeDur: 380,
	wipeDelay: 320,
	arrowDur: 520,
	accentLight: "#006bff",
	accentDark: "#47a8ff",
};

function Row({ label, children }: { label: string; children: React.ReactNode }) {
	return (
		<label className="flex items-center justify-between gap-3">
			<span className="whitespace-nowrap text-[10px] uppercase tracking-widest opacity-60">
				{label}
			</span>
			{children}
		</label>
	);
}

export function DevMenu() {
	const [open, setOpen] = useState(false);
	const [state, setState] = useState(DEFAULTS);

	useEffect(() => {
		const root = document.documentElement;
		root.dataset.wipe = state.variant;
		root.style.setProperty("--wipe-dur", `${state.wipeDur}ms`);
		root.style.setProperty("--wipe-delay", `${state.wipeDelay}ms`);
		root.style.setProperty("--arrow-dur", `${state.arrowDur}ms`);
		root.style.setProperty(
			"--accent",
			root.dataset.theme === "dark" ? state.accentDark : state.accentLight
		);
	}, [state]);

	function set<K extends keyof typeof DEFAULTS>(key: K, value: (typeof DEFAULTS)[K]) {
		setState((prev) => ({ ...prev, [key]: value }));
	}

	function reset() {
		const root = document.documentElement;
		delete root.dataset.wipe;
		for (const prop of ["--wipe-dur", "--wipe-delay", "--arrow-dur", "--accent"]) {
			root.style.removeProperty(prop);
		}
		setState(DEFAULTS);
	}

	const css = [
		`/* variant: ${state.variant} */`,
		`--wipe-dur: ${state.wipeDur}ms;`,
		`--wipe-delay: ${state.wipeDelay}ms;`,
		`--arrow-dur: ${state.arrowDur}ms;`,
		`--accent: ${state.accentLight}; /* light */`,
		`--accent: ${state.accentDark}; /* dark */`,
	].join("\n");

	if (!open) {
		return (
			<button
				type="button"
				onClick={() => setOpen(true)}
				className="fixed bottom-4 right-4 z-[100] rounded border border-white/20 bg-black/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white/70 backdrop-blur hover:text-white"
			>
				dev
			</button>
		);
	}

	return (
		<div className="fixed bottom-4 right-4 z-[100] w-72 rounded border border-white/15 bg-black/85 p-4 font-mono text-xs text-white backdrop-blur">
			<div className="mb-3 flex items-center justify-between">
				<span className="text-[10px] uppercase tracking-widest opacity-60">Dev menu</span>
				<button type="button" onClick={() => setOpen(false)} className="opacity-60 hover:opacity-100">
					close
				</button>
			</div>

			<div className="flex flex-col gap-3">
				<Row label="Underline">
					<select
						value={state.variant}
						onChange={(e) => set("variant", e.target.value as typeof state.variant)}
						className="w-36 rounded border border-white/20 bg-black px-1.5 py-1 text-[11px]"
					>
						{VARIANTS.map((v) => (
							<option key={v.value} value={v.value}>
								{v.label}
							</option>
						))}
					</select>
				</Row>

				<Row label={`Wipe ${state.wipeDur}ms`}>
					<input
						type="range"
						min={80}
						max={1200}
						step={20}
						value={state.wipeDur}
						onChange={(e) => set("wipeDur", Number(e.target.value))}
						className="w-36"
					/>
				</Row>

				<Row label={`Delay ${state.wipeDelay}ms`}>
					<input
						type="range"
						min={0}
						max={900}
						step={20}
						value={state.wipeDelay}
						onChange={(e) => set("wipeDelay", Number(e.target.value))}
						className="w-36"
					/>
				</Row>

				<Row label={`Arrow ${state.arrowDur}ms`}>
					<input
						type="range"
						min={80}
						max={1200}
						step={20}
						value={state.arrowDur}
						onChange={(e) => set("arrowDur", Number(e.target.value))}
						className="w-36"
					/>
				</Row>

				<Row label="Accent light">
					<input
						type="color"
						value={state.accentLight}
						onChange={(e) => set("accentLight", e.target.value)}
						className="h-6 w-36 rounded border border-white/20 bg-black"
					/>
				</Row>

				<Row label="Accent dark">
					<input
						type="color"
						value={state.accentDark}
						onChange={(e) => set("accentDark", e.target.value)}
						className="h-6 w-36 rounded border border-white/20 bg-black"
					/>
				</Row>
			</div>

			<div className="mt-4 flex gap-2">
				<button
					type="button"
					onClick={() => navigator.clipboard?.writeText(css)}
					className="flex-1 rounded border border-white/20 py-1 text-[10px] uppercase tracking-widest opacity-70 hover:opacity-100"
				>
					copy css
				</button>
				<button
					type="button"
					onClick={reset}
					className="flex-1 rounded border border-white/20 py-1 text-[10px] uppercase tracking-widest opacity-70 hover:opacity-100"
				>
					reset
				</button>
			</div>

			<p className="mt-3 text-[10px] leading-relaxed opacity-50">
				Accent follows the theme you are currently in — flip the theme to set the other one.
			</p>
		</div>
	);
}
