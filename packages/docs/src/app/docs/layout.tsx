import { DocsPager } from "@/components/DocsPager";
import { Sidebar } from "@/components/Sidebar";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="flex w-full flex-col md:flex-row">
			<aside className="shrink-0 border-rule max-md:border-b md:w-60 md:border-r">
				{/* Sticky at the very top rather than under a header offset: the site header
				    scrolls away, so the menu takes the whole viewport once it does. */}
				<div className="px-6 py-6 md:sticky md:top-0 md:max-h-dvh md:overflow-y-auto md:py-12">
					<Sidebar />
				</div>
			</aside>
			<article className="docs-prose min-w-0 max-w-[720px] flex-1 px-6 py-8 pb-24 md:px-10 md:py-12">
				{children}
				<DocsPager />
			</article>
		</div>
	);
}
