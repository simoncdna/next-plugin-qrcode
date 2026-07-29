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
export function buildURL(ip: string, port: number, path: string): string {
	const normalizedPath = path.startsWith("/") ? path : `/${path}`;

	return `http://${ip}:${port}${path ? normalizedPath : ""}`;
}

type BitMatrix = {
	size: number;
	get(row: number, col: number): number | boolean;
};

/**
 * Renders a QR bit matrix as unicode half-blocks, the way qrcode-terminal's
 * small mode does on a dark terminal: light modules are drawn as white blocks,
 * dark modules stay black (empty), two rows per character line.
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
			const bottom = row + 1 < total ? isDark(row + 1, col) : true;
			out += top && bottom ? " " : top ? "▄" : bottom ? "▀" : "█";
		}
		out += "\n";
	}

	return out;
}
