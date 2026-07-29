export const PACKAGE_NAME = "next-plugin-qrcode";

/**
 * The install command per package manager, in the order the tabs show them.
 * pnpm leads because that is what this repo uses; npm stays second as the
 * default most readers will have.
 */
export const INSTALL_COMMANDS = [
	{ id: "pnpm", command: `pnpm add -D ${PACKAGE_NAME}` },
	{ id: "npm", command: `npm install --save-dev ${PACKAGE_NAME}` },
	{ id: "yarn", command: `yarn add -D ${PACKAGE_NAME}` },
	{ id: "bun", command: `bun add -d ${PACKAGE_NAME}` },
] as const;

export type PackageManagerId = (typeof INSTALL_COMMANDS)[number]["id"];
