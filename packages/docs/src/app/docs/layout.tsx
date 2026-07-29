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
			{/* The pager is a sibling of the prose, not a child: .docs-prose styles
			    every anchor with an underline, which is not what this navigation is. */}
			{/* 840px keeps the longest code line on the Options page (81 chars) from
			    scrolling horizontally, with a few characters of slack. */}
			<div className="min-w-0 max-w-[840px] flex-1 px-6 py-8 pb-24 md:px-10 md:py-12">
				<article className="docs-prose">{children}</article>
				<DocsPager />
			</div>
		</div>
	);
}
