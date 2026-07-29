import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DevMenu } from "@/components/DevMenu";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
	// Placeholder until the real Vercel domain is known. Only starts mattering
	// once an og:image or a canonical URL is added (metadataBase resolves those).
	metadataBase: new URL("https://next-plugin-qrcode.vercel.app"),
	title: {
		default: "next-plugin-qrcode",
		template: "%s — next-plugin-qrcode",
	},
	description:
		"Show a QR code in the terminal when the Next.js dev server starts — works with webpack and Turbopack.",
	// No title/description here on purpose: Next backfills openGraph.title and
	// openGraph.description from each page's resolved metadata when they're
	// absent, so every docs page gets its own OG title instead of sharing this one.
	openGraph: {
		type: "website",
	},
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html
			lang="en"
			className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			suppressHydrationWarning
		>
			<head>
				<script
					dangerouslySetInnerHTML={{
						__html: `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t})();`,
					}}
				/>
			</head>
			<body className="flex min-h-dvh flex-col">
				<Nav />
				<div className="flex flex-1 flex-col">{children}</div>
				<Footer />
				{/* Statically false in a production build, so the component and its
				    markup are dropped from the bundle entirely. */}
				{process.env.NODE_ENV === "development" && <DevMenu />}
			</body>
		</html>
	);
}
