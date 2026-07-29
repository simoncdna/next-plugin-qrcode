import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import qr from 'qrcode-terminal';
import { withQRCode } from '../src/withQRCode';

vi.mock('qrcode-terminal', () => ({
	default: { generate: vi.fn() },
}));

vi.mock('../src/utils/helper', async (importOriginal) => {
	const actual = await importOriginal<typeof import('../src/utils/helper')>();
	return {
		...actual,
		getLocalIP: vi.fn(() => '192.168.1.10'),
	};
});

// Simulates the environment of the Next.js dev server process
// (start-server.js), where the config is evaluated on startup:
// NODE_ENV=development, NEXT_PRIVATE_WORKER set, PORT = actual port.
function simulateDevServerProcess(port = '3000'): void {
	vi.stubEnv('NODE_ENV', 'development');
	vi.stubEnv('NEXT_PRIVATE_WORKER', '1');
	vi.stubEnv('PORT', port);
}

describe('withQRCode', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		vi.spyOn(console, 'log').mockImplementation(() => {});
		delete process.env.NEXT_PLUGIN_QRCODE_PRINTED;
	});

	afterEach(() => {
		vi.restoreAllMocks();
		vi.unstubAllEnvs();
		delete process.env.NEXT_PLUGIN_QRCODE_PRINTED;
	});

	describe('config passthrough', () => {
		it('should return the next config unchanged', () => {
			simulateDevServerProcess();
			const nextConfig = { reactStrictMode: true };
			expect(withQRCode(nextConfig)).toBe(nextConfig);
		});

		it('should return an empty config when called without arguments', () => {
			simulateDevServerProcess();
			expect(withQRCode()).toEqual({});
		});
	});

	describe('dev server detection', () => {
		it('should print QR code in the dev server process', () => {
			simulateDevServerProcess();
			withQRCode({});
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:3000',
				{ small: true }
			);
		});

		it('should not print during production build', () => {
			vi.stubEnv('NODE_ENV', 'production');
			vi.stubEnv('NEXT_PRIVATE_WORKER', '1');
			vi.stubEnv('PORT', '3000');
			withQRCode({});
			expect(qr.generate).not.toHaveBeenCalled();
		});

		it('should not print in the Next.js CLI parent process', () => {
			// The CLI parent (bin/next dev) evaluates the config on shutdown:
			// NODE_ENV=development but no NEXT_PRIVATE_WORKER and no PORT.
			vi.stubEnv('NODE_ENV', 'development');
			delete process.env.NEXT_PRIVATE_WORKER;
			delete process.env.PORT;
			withQRCode({});
			expect(qr.generate).not.toHaveBeenCalled();
		});

		it('should print only once when config is evaluated multiple times', () => {
			simulateDevServerProcess();
			withQRCode({});
			withQRCode({});
			expect(qr.generate).toHaveBeenCalledTimes(1);
		});
	});

	describe('port resolution', () => {
		it('should use the actual port Next.js exposes via PORT env', () => {
			// Next.js sets PORT to the real port, including automatic
			// fallback when the requested port is already in use.
			simulateDevServerProcess('3001');
			withQRCode({});
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:3001',
				{ small: true }
			);
		});

		it('should prioritize options.port over PORT env', () => {
			simulateDevServerProcess('3001');
			withQRCode({}, { port: 8080 });
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:8080',
				{ small: true }
			);
		});

		it('should default to port 3000 when PORT env is missing', () => {
			vi.stubEnv('NODE_ENV', 'development');
			vi.stubEnv('NEXT_PRIVATE_WORKER', '1');
			delete process.env.PORT;
			withQRCode({});
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:3000',
				{ small: true }
			);
		});
	});

	describe('path option', () => {
		it('should include path in the URL', () => {
			simulateDevServerProcess();
			withQRCode({}, { path: '/dashboard' });
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:3000/dashboard',
				{ small: true }
			);
		});
	});

	describe('validation', () => {
		it('should throw error for invalid port', () => {
			simulateDevServerProcess();
			expect(() => withQRCode({}, { port: 0 })).toThrow('Invalid port: 0. Port must be between 1 and 65535.');
			expect(() => withQRCode({}, { port: 65536 })).toThrow('Invalid port: 65536. Port must be between 1 and 65535.');
		});

		it('should throw error for non-integer port', () => {
			simulateDevServerProcess();
			expect(() => withQRCode({}, { port: 3000.5 })).toThrow('Invalid port: 3000.5. Port must be an integer.');
		});

		it('should throw error for non-string path', () => {
			simulateDevServerProcess();
			expect(() => withQRCode({}, { path: 123 as any })).toThrow('Invalid path: 123. Path must be a string.');
		});

		it('should throw error for empty string host', () => {
			simulateDevServerProcess();
			expect(() => withQRCode({}, { host: '' })).toThrow('Invalid host: . Host must be a non-empty string.');
		});

		it('should throw error for non-string host', () => {
			simulateDevServerProcess();
			expect(() => withQRCode({}, { host: 123 as any })).toThrow('Invalid host: 123. Host must be a non-empty string.');
		});
	});

	describe('host option', () => {
		it('should use the provided host instead of the local IP', () => {
			simulateDevServerProcess();
			withQRCode({}, { host: '10.0.0.9' });
			expect(qr.generate).toHaveBeenCalledWith(
				'http://10.0.0.9:3000',
				{ small: true }
			);
		});

		it('should skip getLocalIP entirely when host is provided', async () => {
			const { getLocalIP } = await import('../src/utils/helper');
			simulateDevServerProcess();
			withQRCode({}, { host: '10.0.0.9' });
			expect(getLocalIP).not.toHaveBeenCalled();
		});

		it('should not error when host is provided, even though getLocalIP is skipped entirely', () => {
			// getLocalIP is never invoked when host is set (see test above),
			// so its return value is irrelevant here; this asserts the
			// "no local IP found" error path isn't hit when host is provided.
			simulateDevServerProcess();
			withQRCode({}, { host: '10.0.0.9' });
			expect(qr.generate).toHaveBeenCalledWith(
				'http://10.0.0.9:3000',
				{ small: true }
			);
			expect(console.log).not.toHaveBeenCalledWith(expect.stringContaining('No local IP found'));
		});
	});

	describe('https option', () => {
		it('should use http by default', () => {
			simulateDevServerProcess();
			withQRCode({});
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:3000',
				{ small: true }
			);
		});

		it('should use https when https option is true', () => {
			simulateDevServerProcess();
			withQRCode({}, { https: true });
			expect(qr.generate).toHaveBeenCalledWith(
				'https://192.168.1.10:3000',
				{ small: true }
			);
		});

		it('should use http when https option is explicitly false', () => {
			simulateDevServerProcess();
			withQRCode({}, { https: false });
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:3000',
				{ small: true }
			);
		});
	});

	describe('enabled option', () => {
		it('should print by default (enabled defaults to true)', () => {
			simulateDevServerProcess();
			withQRCode({});
			expect(qr.generate).toHaveBeenCalled();
		});

		it('should skip printing and validation when enabled is false', () => {
			simulateDevServerProcess();
			expect(() => withQRCode({}, { enabled: false, port: -1 })).not.toThrow();
			expect(qr.generate).not.toHaveBeenCalled();
		});

		it('should return the config unchanged when enabled is false', () => {
			simulateDevServerProcess();
			const nextConfig = { reactStrictMode: true };
			expect(withQRCode(nextConfig, { enabled: false })).toBe(nextConfig);
		});

		it('should skip printing when enabled is a falsy non-boolean value (0)', () => {
			// Plain JS consumers aren't bound by the boolean type; 0 should
			// behave the same as false rather than being treated as "set".
			simulateDevServerProcess();
			expect(() => withQRCode({}, { enabled: 0 as any })).not.toThrow();
			expect(qr.generate).not.toHaveBeenCalled();
		});

		it('should skip printing when enabled is a falsy non-boolean value (empty string)', () => {
			simulateDevServerProcess();
			expect(() => withQRCode({}, { enabled: '' as any })).not.toThrow();
			expect(qr.generate).not.toHaveBeenCalled();
		});

		it('should print when enabled is a truthy non-boolean value (1)', () => {
			simulateDevServerProcess();
			withQRCode({}, { enabled: 1 as any });
			expect(qr.generate).toHaveBeenCalled();
		});
	});

	describe('basePath default', () => {
		it('should use nextConfig.basePath when options.path is not provided', () => {
			simulateDevServerProcess();
			withQRCode({ basePath: '/app' } as any);
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:3000/app',
				{ small: true }
			);
		});

		it('should prioritize options.path over nextConfig.basePath', () => {
			simulateDevServerProcess();
			withQRCode({ basePath: '/app' } as any, { path: '/dashboard' });
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:3000/dashboard',
				{ small: true }
			);
		});

		it('should have no path when neither options.path nor nextConfig.basePath is set', () => {
			simulateDevServerProcess();
			withQRCode({});
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:3000',
				{ small: true }
			);
		});

		it('should have no path when options.path is explicitly the empty string, even with a basePath set', () => {
			// options.path uses ?? against nextConfig.basePath: an explicit ''
			// is a defined value, so it must win over basePath rather than
			// falling through to it (?? only falls through on null/undefined).
			simulateDevServerProcess();
			withQRCode({ basePath: '/app' } as any, { path: '' });
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:3000',
				{ small: true }
			);
		});

		it('should combine basePath, host and https together', () => {
			simulateDevServerProcess();
			withQRCode({ basePath: '/app' } as any, { host: '10.0.0.9', https: true });
			expect(qr.generate).toHaveBeenCalledWith(
				'https://10.0.0.9:3000/app',
				{ small: true }
			);
		});
	});
});
