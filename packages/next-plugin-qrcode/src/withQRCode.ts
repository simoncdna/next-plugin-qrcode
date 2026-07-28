import { red } from './utils/colors';
import { getLocalIP, buildURL } from './utils/helper';
import { printQRCode } from './utils/print';
import { validatePort, validatePath } from './utils/validation';
import { QRCodePluginOptions } from './type';

const DEFAULT_PORT = 3000;
const PRINTED_FLAG = 'NEXT_PLUGIN_QRCODE_PRINTED';

function isDevServer(): boolean {
	return process.argv.includes('dev');
}

function resolvePort(optionPort?: number): number {
	if (optionPort !== undefined) {
		return optionPort;
	}

	const argv = process.argv;
	const flagIndex = argv.findIndex((arg) => arg === '--port' || arg === '-p');
	if (flagIndex !== -1 && argv[flagIndex + 1]) {
		return Number(argv[flagIndex + 1]);
	}

	const inlineFlag = argv.find((arg) => arg.startsWith('--port='));
	if (inlineFlag) {
		return Number(inlineFlag.slice('--port='.length));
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
	const port = resolvePort(options.port);
	const path = options.path ?? '';

	validatePort(port);
	validatePath(path);

	if (isDevServer() && !process.env[PRINTED_FLAG]) {
		process.env[PRINTED_FLAG] = '1';

		const ip = getLocalIP();
		if (!ip) {
			console.log(red('Error: No local IP found'));
			return nextConfig;
		}

		printQRCode(buildURL(ip, port, path));
	}

	return nextConfig;
}
