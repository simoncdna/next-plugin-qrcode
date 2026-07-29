import { highlightShellCommand } from "@/lib/highlight";
import { INSTALL_COMMANDS } from "@/lib/install-commands";
import { InstallTabs, type InstallVariant } from "./InstallTabs";

/**
 * Server half of the install block: highlights every package manager's command
 * at build time and hands the markup to the client tabs. Rendered straight from
 * installation/page.mdx as `<InstallCommand />`.
 */
export async function InstallCommand() {
	const variants: InstallVariant[] = await Promise.all(
		INSTALL_COMMANDS.map(async ({ id, command }) => ({
			id,
			command,
			html: await highlightShellCommand(command),
		}))
	);

	return <InstallTabs variants={variants} />;
}
