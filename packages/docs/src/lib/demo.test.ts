import { describe, expect, it } from "vitest";
import { DEMO_IP, buildURL, toHalfBlocks, validatePort } from "./demo";

describe("validatePort", () => {
	it("returns null for a valid port", () => {
		expect(validatePort(3000)).toBeNull();
		expect(validatePort(1)).toBeNull();
		expect(validatePort(65535)).toBeNull();
	});

	it("rejects non-integers with the plugin's message", () => {
		expect(validatePort(3000.5)).toBe("Invalid port: 3000.5. Port must be an integer.");
	});

	it("rejects NaN with the plugin's message (empty port field in the demo form)", () => {
		expect(validatePort(Number.NaN)).toBe("Invalid port: NaN. Port must be an integer.");
	});

	it("rejects out-of-range ports with the plugin's message", () => {
		expect(validatePort(0)).toBe("Invalid port: 0. Port must be between 1 and 65535.");
		expect(validatePort(65536)).toBe("Invalid port: 65536. Port must be between 1 and 65535.");
	});

	it("keeps the plugin's error messages in sync", async () => {
		const { readFile } = await import("node:fs/promises");
		const source = await readFile(
			new URL("../../../next-plugin-qrcode/src/utils/validation.ts", import.meta.url),
			"utf8",
		);
		expect(source).toContain("Port must be an integer.");
		expect(source).toContain("Port must be between 1 and 65535.");
	});
});

describe("buildURL", () => {
	it("builds a URL without path when path is empty", () => {
		expect(buildURL(DEMO_IP, 3000, "")).toBe(`http://${DEMO_IP}:3000`);
	});

	it("keeps a leading slash", () => {
		expect(buildURL(DEMO_IP, 3001, "/admin")).toBe(`http://${DEMO_IP}:3001/admin`);
	});

	it("adds a missing leading slash", () => {
		expect(buildURL(DEMO_IP, 3000, "admin")).toBe(`http://${DEMO_IP}:3000/admin`);
	});

	it("defaults to http when protocol is not specified", () => {
		expect(buildURL(DEMO_IP, 3000, "")).toBe(`http://${DEMO_IP}:3000`);
	});

	it("uses https when protocol is specified", () => {
		expect(buildURL(DEMO_IP, 3000, "", "https")).toBe(`https://${DEMO_IP}:3000`);
	});

	it("keeps the plugin's buildURL signature in sync", async () => {
		const { readFile } = await import("node:fs/promises");
		const source = await readFile(
			new URL("../../../next-plugin-qrcode/src/utils/helper.ts", import.meta.url),
			"utf8",
		);
		expect(source).toContain("protocol: 'http' | 'https' = 'http'");
	});
});

describe("toHalfBlocks", () => {
	// 2x2 matrix, top row dark. With a 2-module quiet zone the total grid is 6x6.
	const matrix = {
		size: 2,
		get(row: number, _col: number) {
			return row === 0 ? 1 : 0;
		},
	};

	it("renders two grid rows per output line", () => {
		const lines = toHalfBlocks(matrix).trimEnd().split("\n");
		expect(lines).toHaveLength(3); // 6 grid rows / 2
	});

	it("renders the quiet zone as full blocks", () => {
		const lines = toHalfBlocks(matrix).trimEnd().split("\n");
		expect(lines[0]).toBe("██████"); // both halves light → full block
	});

	it("renders dark modules as empty upper halves on the module row", () => {
		const lines = toHalfBlocks(matrix).trimEnd().split("\n");
		// grid rows 2 (matrix row 0: dark,dark) and 3 (matrix row 1: light,light)
		// cols: 2 quiet, then 2 modules, then 2 quiet
		expect(lines[1]).toBe("██▄▄██");
	});

	it("renders the phantom bottom row of an odd-total grid as dark (all-light 3x3 matrix)", () => {
		// size 3 -> total = 3 + 2*2 = 7 (odd), so the last output line pairs a
		// real grid row with the phantom row forced dark by the `: true`
		// branch. This is the branch every real QR code hits (size = 4v+17 is
		// always odd), so it must be covered even though the demo's other
		// fixtures happen to use even sizes.
		const allLight = {
			size: 3,
			get: () => 0,
		};
		const lines = toHalfBlocks(allLight).trimEnd().split("\n");
		expect(lines).toEqual(["███████", "███████", "███████", "▀▀▀▀▀▀▀"]);
	});

	it("renders a real qrcode BitMatrix", async () => {
		const { create } = await import("qrcode");
		const { modules } = create(`http://${DEMO_IP}:3000`);
		const lines = toHalfBlocks(modules).trimEnd().split("\n");
		expect(lines).toHaveLength(Math.ceil((modules.size + 4) / 2));
		expect(lines[0]).toBe("█".repeat(modules.size + 4));
		expect(lines.at(-1)).toBe("▀".repeat(modules.size + 4));
	});
});
