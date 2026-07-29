import { TerminalDemo } from "@/components/TerminalDemo";

export const metadata = { title: "Demo" };

export default function DemoPage() {
	return (
		<>
			<h1>Demo</h1>
			<p>
				What your terminal shows when the dev server starts. Change the options — the QR code
				regenerates the way the plugin would render it.
			</p>
			<p>
				<code>192.168.1.42</code> is an example LAN address: in your terminal the plugin uses your
				machine&apos;s real local IP.
			</p>
			<div className="mt-8">
				<TerminalDemo />
			</div>
		</>
	);
}
