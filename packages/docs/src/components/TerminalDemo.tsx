"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { buildURL, DEMO_IP, toHalfBlocks, validatePort } from "@/lib/demo";

export function TerminalDemo() {
	const [portInput, setPortInput] = useState("3000");
	const [path, setPath] = useState("");
	const [qr, setQr] = useState("");

	const port = Number(portInput);
	const error = portInput.trim() === "" ? "Invalid port: NaN. Port must be an integer." : validatePort(port);
	const url = error === null ? buildURL(DEMO_IP, port, path) : null;

	useEffect(() => {
		if (url === null) return;
		const id = setTimeout(() => {
			setQr(toHalfBlocks(QRCode.create(url).modules).trimEnd());
		}, 150);
		return () => clearTimeout(id);
	}, [url]);

	return (
		<div className="flex flex-col gap-8">
			<div className="flex flex-wrap gap-6">
				<label className="flex flex-col gap-2">
					<span className="mono-label">port</span>
					<input
						value={portInput}
						onChange={(e) => setPortInput(e.target.value)}
						inputMode="numeric"
						className="w-32 rounded border border-rule bg-surface px-3 py-1.5 font-mono text-sm outline-none focus:border-foreground"
					/>
				</label>
				<label className="flex flex-col gap-2">
					<span className="mono-label">path</span>
					<input
						value={path}
						onChange={(e) => setPath(e.target.value)}
						placeholder="/admin"
						className="w-48 rounded border border-rule bg-surface px-3 py-1.5 font-mono text-sm outline-none focus:border-foreground"
					/>
				</label>
			</div>

			<div className="overflow-hidden rounded border border-rule bg-[#0c0c0e]">
				<div className="flex items-center gap-1.5 border-b border-[#26272c] px-4 py-3">
					<span className="h-2.5 w-2.5 rounded-full bg-[#26272c]" />
					<span className="h-2.5 w-2.5 rounded-full bg-[#26272c]" />
					<span className="h-2.5 w-2.5 rounded-full bg-[#26272c]" />
				</div>
				<div
					aria-live="polite"
					className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-[#faf6f1]"
				>
					<p className="m-0 text-[#7c7d86]">$ next dev</p>
					{error !== null ? (
						<p className="m-0 mt-3 text-[#f87171]">Error: {error}</p>
					) : (
						<>
							<p className="m-0 mt-3">Visit page on mobile:</p>
							<p className="m-0 text-[#22d3ee]">{url}</p>
							<pre aria-hidden="true" className="m-0 mt-2 text-[11px] leading-[1.05]">
								{qr}
							</pre>
						</>
					)}
				</div>
			</div>
		</div>
	);
}
