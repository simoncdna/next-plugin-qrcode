import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
	metadataBase: new URL("https://next-plugin-qrcode.vercel.app"),
	title: {
		default: "next-plugin-qrcode",
		template: "%s — next-plugin-qrcode",
	},
	description:
		"Show a QR code in the terminal when the Next.js dev server starts — works with webpack and Turbopack.",
	openGraph: {
		title: "next-plugin-qrcode",
		description:
			"Show a QR code in the terminal when the Next.js dev server starts — works with webpack and Turbopack.",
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
			</body>
		</html>
	);
}
