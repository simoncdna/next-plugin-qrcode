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

describe('withQRCode', () => {
	const originalArgv = process.argv;
	const originalPortEnv = process.env.PORT;

	beforeEach(() => {
		vi.clearAllMocks();
		vi.spyOn(console, 'log').mockImplementation(() => {});
		process.argv = ['node', 'next', 'dev'];
		delete process.env.PORT;
		delete process.env.NEXT_PLUGIN_QRCODE_PRINTED;
	});

	afterEach(() => {
		vi.restoreAllMocks();
		process.argv = originalArgv;
		if (originalPortEnv === undefined) {
			delete process.env.PORT;
		} else {
			process.env.PORT = originalPortEnv;
		}
		delete process.env.NEXT_PLUGIN_QRCODE_PRINTED;
	});

	describe('config passthrough', () => {
		it('should return the next config unchanged', () => {
			const nextConfig = { reactStrictMode: true };
			expect(withQRCode(nextConfig)).toBe(nextConfig);
		});

		it('should return an empty config when called without arguments', () => {
			expect(withQRCode()).toEqual({});
		});
	});

	describe('dev detection', () => {
		it('should print QR code when dev server starts', () => {
			withQRCode({});
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:3000',
				{ small: true }
			);
		});

		it('should not print during production build', () => {
			process.argv = ['node', 'next', 'build'];
			withQRCode({});
			expect(qr.generate).not.toHaveBeenCalled();
		});

		it('should print only once when config is evaluated multiple times', () => {
			withQRCode({});
			withQRCode({});
			expect(qr.generate).toHaveBeenCalledTimes(1);
		});
	});

	describe('port resolution', () => {
		it('should use options.port in the URL', () => {
			withQRCode({}, { port: 8080 });
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:8080',
				{ small: true }
			);
		});

		it('should use --port flag from argv', () => {
			process.argv = ['node', 'next', 'dev', '--port', '4000'];
			withQRCode({});
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:4000',
				{ small: true }
			);
		});

		it('should use --port=value flag from argv', () => {
			process.argv = ['node', 'next', 'dev', '--port=4001'];
			withQRCode({});
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:4001',
				{ small: true }
			);
		});

		it('should use -p flag from argv', () => {
			process.argv = ['node', 'next', 'dev', '-p', '5000'];
			withQRCode({});
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:5000',
				{ small: true }
			);
		});

		it('should use PORT environment variable when no option or flag', () => {
			process.env.PORT = '6000';
			withQRCode({});
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:6000',
				{ small: true }
			);
		});

		it('should prioritize options.port over argv and environment', () => {
			process.argv = ['node', 'next', 'dev', '--port', '4000'];
			process.env.PORT = '6000';
			withQRCode({}, { port: 7000 });
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:7000',
				{ small: true }
			);
		});

		it('should prioritize --port flag over PORT environment variable', () => {
			process.argv = ['node', 'next', 'dev', '--port', '4000'];
			process.env.PORT = '6000';
			withQRCode({});
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:4000',
				{ small: true }
			);
		});
	});

	describe('path option', () => {
		it('should include path in the URL', () => {
			withQRCode({}, { path: '/dashboard' });
			expect(qr.generate).toHaveBeenCalledWith(
				'http://192.168.1.10:3000/dashboard',
				{ small: true }
			);
		});
	});

	describe('validation', () => {
		it('should throw error for invalid port', () => {
			expect(() => withQRCode({}, { port: 0 })).toThrow('Invalid port: 0. Port must be between 1 and 65535.');
			expect(() => withQRCode({}, { port: 65536 })).toThrow('Invalid port: 65536. Port must be between 1 and 65535.');
		});

		it('should throw error for non-integer port', () => {
			expect(() => withQRCode({}, { port: 3000.5 })).toThrow('Invalid port: 3000.5. Port must be an integer.');
		});

		it('should throw error for non-string path', () => {
			expect(() => withQRCode({}, { path: 123 as any })).toThrow('Invalid path: 123. Path must be a string.');
		});
	});
});
