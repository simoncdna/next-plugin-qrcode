"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { buildURL, DEMO_IP, toHalfBlocks, validatePort } from "@/lib/demo";

export function TerminalDemo() {
	const [portInput, setPortInput] = useState("3000");
	const [path, setPath] = useState("");
	const [qr, setQr] = useState("");
	const [qrError, setQrError] = useState<string | null>(null);

	const port = Number(portInput);
	const error = validatePort(portInput.trim() === "" ? Number.NaN : port);
	const url = error === null ? buildURL(DEMO_IP, port, path) : null;

	useEffect(() => {
		if (url === null) return;
		setQrError(null);
		const id = setTimeout(() => {
			try {
				setQr(toHalfBlocks(QRCode.create(url).modules).trimEnd());
				setQrError(null);
			} catch (err) {
				setQr("");
				setQrError(err instanceof Error ? err.message : String(err));
			}
		}, 150);
		return () => clearTimeout(id);
	}, [url]);

	const portErrorId = "port-error";

	return (
		<div className="flex flex-col gap-8">
			<div className="flex flex-wrap gap-6">
				<label className="flex flex-col gap-2">
					<span className="mono-label">port</span>
					<input
						value={portInput}
						onChange={(e) => setPortInput(e.target.value)}
						inputMode="numeric"
						spellCheck={false}
						autoComplete="off"
						aria-invalid={error !== null}
						aria-describedby={error !== null ? portErrorId : undefined}
						className="w-32 rounded border border-rule bg-surface px-3 py-1.5 font-mono text-sm outline-none focus:border-foreground"
					/>
				</label>
				<label className="flex min-w-0 max-w-sm flex-1 flex-col gap-2">
					<span className="mono-label">path</span>
					<input
						value={path}
						onChange={(e) => setPath(e.target.value)}
						placeholder="/admin"
						spellCheck={false}
						autoComplete="off"
						className="w-full rounded border border-rule bg-surface px-3 py-1.5 font-mono text-sm outline-none focus:border-foreground"
					/>
				</label>
			</div>

			<div className="overflow-hidden rounded border border-rule bg-[#08080a]">
				<div className="flex items-center gap-1.5 border-b border-[#26272c] px-4 py-3">
					<span className="h-2.5 w-2.5 rounded-full bg-[#26272c]" />
					<span className="h-2.5 w-2.5 rounded-full bg-[#26272c]" />
					<span className="h-2.5 w-2.5 rounded-full bg-[#26272c]" />
				</div>
				<div className="not-prose overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-[#faf6f1]">
					<p className="m-0 text-[#7c7d86]">$ next dev</p>
					<div aria-live="polite">
						{error !== null ? (
							<p id={portErrorId} className="m-0 mt-3 text-[#f87171]">
								Error: {error}
							</p>
						) : (
							<>
								<p className="m-0 mt-3">Visit page on mobile:</p>
								<p className="m-0 text-[#22d3ee]">{url}</p>
								{qrError !== null ? (
									<p className="m-0 mt-2 text-[#f87171]">Error: {qrError}</p>
								) : qr !== "" ? (
									<pre aria-hidden="true" className="m-0 mt-2 text-[11px] leading-[1.05]">
										{qr}
									</pre>
								) : null}
							</>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}
