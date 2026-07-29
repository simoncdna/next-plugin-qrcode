import fs from "node:fs";
import path from "node:path";
import ReactMarkdown from "react-markdown";

export const metadata = { title: "Changelog" };

export default function ChangelogPage() {
	const changelog = fs.readFileSync(
		path.join(process.cwd(), "..", "next-plugin-qrcode", "CHANGELOG.md"),
		"utf8"
	);

	return <ReactMarkdown>{changelog}</ReactMarkdown>;
}
