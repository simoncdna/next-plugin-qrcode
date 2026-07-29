import { Sidebar } from "@/components/Sidebar";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
	return (
		<div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-8 md:flex-row md:gap-10 md:py-12">
			<aside className="shrink-0 md:w-44">
				<div className="md:sticky md:top-12">
					<Sidebar />
				</div>
			</aside>
			<article className="docs-prose min-w-0 max-w-[720px] flex-1 pb-24">{children}</article>
		</div>
	);
}
