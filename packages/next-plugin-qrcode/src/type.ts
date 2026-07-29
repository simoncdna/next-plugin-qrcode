export interface QRCodePluginOptions {
	/**
	 * Port number of the dev server
	 * @default 3000
	 */
	port?: number;

	/**
	 * Base path of the application (e.g., '/app')
	 * @default nextConfig.basePath, or '' if that is also unset
	 */
	path?: string;

	/**
	 * Host or IP address to use in the printed URL instead of the
	 * auto-detected local network IP (e.g., '10.0.0.9' or a hostname)
	 * @default the first non-internal local IPv4 address
	 */
	host?: string;

	/**
	 * Use https:// instead of http:// in the printed URL
	 * @default false
	 */
	https?: boolean;

	/**
	 * Whether the plugin is active. When false, withQRCode returns the
	 * Next.js config unchanged and skips all validation and printing
	 * (e.g., `enabled: !process.env.CI`)
	 * @default true
	 */
	enabled?: boolean;
}
