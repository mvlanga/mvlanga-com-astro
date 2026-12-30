import { getBlogPostLastModified } from "@/utils/sitemap/utils.ts";
import { describe, expect, it } from "vitest";

const createdAt = "createdAt: 2025-04-01";
const updatedAt = "updatedAt: 2025-04-24";

describe("getBlogPostLastModified", () => {
	it("should use the updated date", () => {
		expect(
			getBlogPostLastModified(
				`---\nslug: "post"\n${createdAt}\n${updatedAt}\n---`,
			),
		).toEqual({
			path: "/blog/post/",
			lastModified: new Date("2025-04-24"),
		});
	});

	it("should fall back to the created date", () => {
		expect(
			getBlogPostLastModified(`---\nslug: post\n${createdAt}\n---`),
		).toEqual({
			path: "/blog/post/",
			lastModified: new Date("2025-04-01"),
		});
	});
});
