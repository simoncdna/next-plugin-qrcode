import { red } from './utils/colors';
import { getLocalIP, buildURL } from './utils/helper';
import { printQRCode } from './utils/print';
import { validatePort, validatePath, validateHost } from './utils/validation';
import { QRCodePluginOptions } from './type';

const DEFAULT_PORT = 3000;
const PRINTED_FLAG = 'NEXT_PLUGIN_QRCODE_PRINTED';

/**
 * The Next.js config is evaluated in several processes (dev server,
 * CLI parent, telemetry). Only the dev server process (start-server.js)
 * runs at startup and knows the actual port: Next.js spawns it with
 * NODE_ENV=development, NEXT_PRIVATE_WORKER set, and PORT set to the
 * port really in use — including automatic fallback when the requested
 * port is taken. The other processes have 'dev' in argv but evaluate
 * the config on shutdown, so they must not print.
 */
function isDevServerProcess(): boolean {
	return (
		process.env.NODE_ENV === 'development' &&
		process.env.NEXT_PRIVATE_WORKER !== undefined
	);
}

function resolvePort(optionPort?: number): number {
	if (optionPort !== undefined) {
		return optionPort;
	}

	if (process.env.PORT) {
		return Number(process.env.PORT);
	}

	return DEFAULT_PORT;
}

/**
 * Wraps a Next.js config to display a QR code in the terminal
 * when the dev server starts. Works with both webpack and Turbopack,
 * since it runs at config evaluation time and never touches the bundler.
 *
 * @example
 * ```ts
 * // next.config.ts
 * import { withQRCode } from 'next-plugin-qrcode';
 *
 * export default withQRCode({
 *   // your Next.js config
 * });
 * ```
 *
 * @param nextConfig - The Next.js config to pass through
 * @param options - Plugin configuration options
 */
export function withQRCode<T extends object>(
	nextConfig: T = {} as T,
	options: QRCodePluginOptions = {}
): T {
	if (options.enabled === false) {
		return nextConfig;
	}

	const port = resolvePort(options.port);
	const basePath = (nextConfig as { basePath?: string }).basePath ?? '';
	const path = options.path ?? basePath;
	const protocol = options.https ? 'https' : 'http';

	validatePort(port);
	validatePath(path);
	validateHost(options.host);

	if (isDevServerProcess() && !process.env[PRINTED_FLAG]) {
		process.env[PRINTED_FLAG] = '1';

		const ip = options.host ?? getLocalIP();
		if (!ip) {
			console.log(red('Error: No local IP found'));
			return nextConfig;
		}

		printQRCode(buildURL(ip, port, path, protocol));
	}

	return nextConfig;
}
