import type {
	BlogPost,
	BlogPostWithViewCount,
} from "@/components/blog/types.ts";
import {
	groupPostsByMonth,
	toBlogPostPreview,
} from "@/components/blog/utils.ts";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const createPost = (id: string, createdAt: string) =>
	({
		id,
		data: {
			title: id,
			description: "",
			tags: [],
			createdAt: new Date(createdAt),
		},
		viewCount: 0,
	}) satisfies BlogPostWithViewCount;

describe("groupPostsByMonth", () => {
	beforeEach(() => {
		vi.stubEnv("TZ", "America/Los_Angeles");
	});

	afterEach(() => {
		vi.unstubAllEnvs();
	});

	it("should group by UTC month for visitors west of UTC", () => {
		const groups = groupPostsByMonth([
			createPost("mid-april", "2025-04-12"),
			createPost("first-of-april", "2025-04-01"),
			createPost("first-of-january", "2025-01-01"),
		]);

		expect(groups.map(([title]) => title)).toEqual([
			"April 2025",
			"January 2025",
		]);
	});
});

describe("toBlogPostPreview", () => {
	it("should only keep the data rendered in post lists", () => {
		const post = createPost("post", "2025-04-12");

		expect(
			toBlogPostPreview({ ...post, body: "Full text" } as BlogPost),
		).toEqual({ id: post.id, data: post.data });
	});
});
