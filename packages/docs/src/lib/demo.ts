export const DEMO_IP = "192.168.1.42";

const QUIET_ZONE = 2;

/**
 * Mirrors the plugin's validatePort (packages/next-plugin-qrcode/src/utils/validation.ts)
 * but returns the message instead of throwing: the demo displays the error the
 * plugin would raise at config evaluation time.
 */
export function validatePort(port: number): string | null {
	if (!Number.isInteger(port)) {
		return `Invalid port: ${port}. Port must be an integer.`;
	}

	if (port < 1 || port > 65535) {
		return `Invalid port: ${port}. Port must be between 1 and 65535.`;
	}

	return null;
}

/** Mirrors the plugin's buildURL (packages/next-plugin-qrcode/src/utils/helper.ts). */
export function buildURL(
	ip: string,
	port: number,
	path: string,
	protocol: "http" | "https" = "http",
): string {
	const normalizedPath = path.startsWith("/") ? path : `/${path}`;

	return `${protocol}://${ip}:${port}${path ? normalizedPath : ""}`;
}

type BitMatrix = {
	size: number;
	/** Matches what the `qrcode` package's `create().modules` actually returns: 1 for a dark module, 0 for light. */
	get(row: number, col: number): number;
};

/**
 * Renders a QR bit matrix as unicode half-blocks, the way qrcode-terminal's
 * small mode does on a dark terminal: light modules are drawn as white blocks,
 * dark modules stay black (empty), two rows per character line. The character
 * palette (" ", "▄", "▀", "█") matches qrcode-terminal's small mode exactly,
 * but the quiet zone here is 2 modules instead of qrcode-terminal's 1 — a
 * deliberate choice for a better scan margin.
 *
 * The returned string ends with a trailing newline; callers (e.g. a <pre>
 * block) should trimEnd() it before rendering.
 */
export function toHalfBlocks(matrix: BitMatrix): string {
	const total = matrix.size + QUIET_ZONE * 2;

	const isDark = (row: number, col: number): boolean => {
		const r = row - QUIET_ZONE;
		const c = col - QUIET_ZONE;
		if (r < 0 || c < 0 || r >= matrix.size || c >= matrix.size) {
			return false;
		}
		return Boolean(matrix.get(r, c));
	};

	let out = "";
	for (let row = 0; row < total; row += 2) {
		for (let col = 0; col < total; col++) {
			const top = isDark(row, col);
			// Real QR sizes are always 4*version + 17, which is odd, so total
			// (size + 2*QUIET_ZONE) is always odd and this phantom last row is
			// hit on every real QR, not just this edge case. Treating it as
			// dark keeps the bottom quiet zone symmetric with the top (2 module
			// rows of white margin on each side); `false` here would render an
			// extra half-row of white at the bottom instead. qrcode-terminal
			// makes the opposite choice because its quiet zone comes from
			// literal border strings rather than being computed here — that's
			// a difference in quiet-zone strategy, not a bug in either.
			const bottom = row + 1 < total ? isDark(row + 1, col) : true;
			out += top && bottom ? " " : top ? "▄" : bottom ? "▀" : "█";
		}
		out += "\n";
	}

	return out;
}
