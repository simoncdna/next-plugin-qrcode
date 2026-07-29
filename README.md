# next-plugin-qrcode

Show QR code on Next.js dev server start.

Works with both **webpack** and **Turbopack** — the QR code is printed when your Next.js config is evaluated, so no bundler integration is needed.

> Inspired by [vite-plugin-qrcode](https://github.com/svitejs/vite-plugin-qrcode) for Vite.

## Installation

```bash
npm install --save-dev next-plugin-qrcode
```

## Usage

Wrap your config in `next.config.ts` with `withQRCode`:

```typescript
import type { NextConfig } from "next";
import { withQRCode } from "next-plugin-qrcode";

const nextConfig: NextConfig = {
  // your Next.js config
};

export default withQRCode(nextConfig);
```

Start your dev server:

```bash
npm run dev
```

<img width="399" height="405" alt="Image" src="https://github.com/user-attachments/assets/9b70b75a-14e8-4395-9cb7-5aa69b8ddd26" />

## Configuration

You can pass options as a second argument:

```typescript
export default withQRCode(nextConfig, {
  port: 3000,  // custom port (default: the actual dev server port, auto-detected)
  path: ''     // custom path (default: '')
});
```

### Example with custom path

```typescript
export default withQRCode(nextConfig, {
  port: 3001,
  path: '/admin'
});
```

## Packages

| Package | Version | Changelog |
| --- | --- | --- |
| next-plugin-qrcode | 0.2.0 | [Changelog](./packages/next-plugin-qrcode/CHANGELOG.md) |

## Development

Commands for maintainers:

```bash
pnpm install
pnpm build
pnpm playground
```

## License

[MIT](./LICENSE)
