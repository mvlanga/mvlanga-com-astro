import type { CollectionEntry } from "astro:content";

export type BlogPost = {
	id: CollectionEntry<"blogPosts">["id"];
	data: Pick<
		CollectionEntry<"blogPosts">["data"],
		"title" | "description" | "tags" | "createdAt"
	>;
};

export type BlogPostWithViewCount = BlogPost & {
	viewCount: number;
};
