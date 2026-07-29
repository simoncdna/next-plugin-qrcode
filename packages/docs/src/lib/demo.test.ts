import { describe, expect, it } from "vitest";
import { buildURL, toHalfBlocks, validatePort } from "./demo";

describe("validatePort", () => {
	it("returns null for a valid port", () => {
		expect(validatePort(3000)).toBeNull();
		expect(validatePort(1)).toBeNull();
		expect(validatePort(65535)).toBeNull();
	});

	it("rejects non-integers with the plugin's message", () => {
		expect(validatePort(3000.5)).toBe("Invalid port: 3000.5. Port must be an integer.");
	});

	it("rejects out-of-range ports with the plugin's message", () => {
		expect(validatePort(0)).toBe("Invalid port: 0. Port must be between 1 and 65535.");
		expect(validatePort(65536)).toBe("Invalid port: 65536. Port must be between 1 and 65535.");
	});
});

describe("buildURL", () => {
	it("builds a URL without path when path is empty", () => {
		expect(buildURL("192.168.1.42", 3000, "")).toBe("http://192.168.1.42:3000");
	});

	it("keeps a leading slash", () => {
		expect(buildURL("192.168.1.42", 3001, "/admin")).toBe("http://192.168.1.42:3001/admin");
	});

	it("adds a missing leading slash", () => {
		expect(buildURL("192.168.1.42", 3000, "admin")).toBe("http://192.168.1.42:3000/admin");
	});
});

describe("toHalfBlocks", () => {
	// 2x2 matrix, top row dark. With a 2-module quiet zone the total grid is 6x6.
	const matrix = {
		size: 2,
		get(row: number, col: number) {
			return row === 0;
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
});
