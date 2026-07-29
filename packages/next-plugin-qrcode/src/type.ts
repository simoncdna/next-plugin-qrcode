/**
 * Options shared by both APIs: {@link withQRCode} and the deprecated
 * {@link QRCodePlugin} webpack plugin.
 */
export interface QRCodePluginOptions {
	/**
	 * Port number of the dev server
	 * @default 3000
	 */
	port?: number;

	/**
	 * Base path of the application (e.g., '/app')
	 * @default ''
	 */
	path?: string;
}

/**
 * Options for {@link withQRCode}. Extends {@link QRCodePluginOptions} with
 * options that only make sense for the config-wrapper API — the deprecated
 * {@link QRCodePlugin} webpack plugin does not support them.
 */
export interface WithQRCodeOptions extends QRCodePluginOptions {
	/**
	 * Base path of the application (e.g., '/app'). For `withQRCode` only,
	 * this falls back to your Next.js config's `basePath` when unset —
	 * that fallback does not apply to the deprecated `QRCodePlugin`.
	 * @default nextConfig.basePath, or '' if that is also unset
	 */
	path?: string;

	/**
	 * Host or IP address to use in the printed URL instead of the
	 * auto-detected local network IP (e.g., '10.0.0.9' or a hostname).
	 * Must be a bare hostname/IP with no protocol prefix.
	 * @default the first non-internal local IPv4 address
	 */
	host?: string;

	/**
	 * Use https:// instead of http:// in the printed URL. The port is
	 * always appended to the URL regardless of protocol, so pointing
	 * `host` at a tunnel/proxy listening on the default https port (443)
	 * will not produce a bare, port-less URL.
	 * @default false
	 */
	https?: boolean;

	/**
	 * Whether the plugin is active. When false, withQRCode returns the
	 * Next.js config unchanged and skips all option validation and
	 * printing (e.g., `enabled: !process.env.CI`)
	 * @default true
	 */
	enabled?: boolean;
}
