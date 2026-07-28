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
	});
});
