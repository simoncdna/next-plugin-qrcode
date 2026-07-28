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

The QR code will be displayed in your terminal. Scan it with your mobile device to quickly access your Next.js app on the local network.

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

## Legacy webpack plugin (deprecated)

The `QRCodePlugin` webpack plugin is still exported for backward compatibility, but it only works with webpack. Prefer `withQRCode`.

```typescript
import type { NextConfig } from "next";
import { QRCodePlugin } from "next-plugin-qrcode";

const nextConfig: NextConfig = {
  webpack: (config, { dev, isServer }) => {
    // only applies in dev mode
    if (dev && !isServer) {
      config.plugins.push(new QRCodePlugin());
    }
    return config;
  },
};

export default nextConfig;
```

## License

[MIT](../../LICENSE)
