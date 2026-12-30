import type {
	BlogPost,
	BlogPostWithViewCount,
} from "@/components/blog/types.ts";

/**
 * Astro serializes the props of hydrated components into the HTML. Reducing the
 * posts to what the list renders keeps their full content out of the page.
 */
export const toBlogPostPreview = ({
	id,
	data: { title, description, tags, createdAt },
}: BlogPost): BlogPost => ({
	id,
	data: { title, description, tags, createdAt },
});

export const getTagsWithCountByPosts = (posts: BlogPost[]) => {
	const tagCounts: Record<string, number> = {};

	for (const post of posts) {
		for (const tag of post.data.tags) {
			tagCounts[tag] = (tagCounts[tag] || 0) + 1;
		}
	}

	return Object.entries(tagCounts).map(([name, count]) => ({
		name,
		count,
	}));
};

export const groupPostsByMonth = (posts: BlogPostWithViewCount[]) => {
	return Object.entries(
		Object.groupBy(posts, ({ data: { createdAt } }) => {
			const isThisYear =
				createdAt.getUTCFullYear() === new Date().getUTCFullYear();

			return createdAt.toLocaleString("en-US", {
				month: "long",
				timeZone: "UTC",
				...(isThisYear ? {} : { year: "numeric" }),
			});
		}),
	);
};

export const getViewCount = () => {};
