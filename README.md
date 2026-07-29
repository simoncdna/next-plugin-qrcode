# next-plugin-qrcode

Show QR code on Next.js dev server start.

Works with both **webpack** and **Turbopack** — the QR code is printed when your Next.js config is evaluated, so no bundler integration is needed.

**Docs & demo:** https://next-plugin-qrcode.vercel.app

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

You can pass options as a second argument. Everything below is optional — the commented-out lines show the non-default options, so this block is safe to copy-paste as-is:

```typescript
export default withQRCode(nextConfig, {
  port: 3000, // custom port (default: the actual dev server port, auto-detected)
  // path: '/admin',   // custom path — always wins over nextConfig.basePath when set (default: nextConfig.basePath, or '' if that's also unset)
  // host: '10.0.0.9', // bare hostname or IP to use instead of the auto-detected local IP — no protocol prefix (default: auto-detected)
  // https: true,      // print the URL with https:// instead of http:// — the port is still always appended to the URL (default: false)
  // enabled: !process.env.CI, // set to false to fully disable the plugin, skipping option validation entirely (default: true)
});
```

> `path` defaults to your Next.js config's `basePath` when set, so apps that already configure `basePath` don't need to repeat it here. Passing `path` explicitly always takes priority over `basePath`.

### Example with custom path

```typescript
export default withQRCode(nextConfig, {
  port: 3001,
  path: '/admin'
});
```

### Example with host and https

```typescript
export default withQRCode(nextConfig, {
  host: '10.0.0.9',
  https: true
});
```

## Packages

| Package | Version | Changelog |
| --- | --- | --- |
| next-plugin-qrcode | 0.3.0 | [Changelog](./packages/next-plugin-qrcode/CHANGELOG.md) |

## Development

Commands for maintainers:

```bash
pnpm install
pnpm build
pnpm playground
```

## License

[MIT](./LICENSE)
