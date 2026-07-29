import qr from 'qrcode-terminal';
import { cyan } from './colors';

export function printQRCode(url: string): void {
	console.log('Visit page on mobile:');
	console.log(cyan(url));
	qr.generate(url, { small: true });
	console.log('');
}
