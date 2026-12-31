import { getDb, PageViews } from "@/db";
import { getBlogPosts } from "@/utils/collections/utils.ts";
import { z } from "astro/zod";
import { ActionError, defineAction } from "astro:actions";
import { env } from "cloudflare:workers";
import { inArray, sql } from "drizzle-orm";

const MAX_ID_LENGTH = 200;
const MAX_IDS_PER_REQUEST = 100;

const idSchema = z.string().min(1).max(MAX_ID_LENGTH);

async function assertBlogPostExists(id: string) {
	const blogPosts = await getBlogPosts();

	if (!blogPosts.some((post) => post.id === id)) {
		throw new ActionError({
			code: "NOT_FOUND",
			message: "Unknown blog post",
		});
	}
}

async function assertWithinRateLimit(action: string, request: Request) {
	const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
	const { success } = await env.PAGE_VIEWS_RATE_LIMITER.limit({
		key: `${action}:${ip}`,
	});

	if (!success) {
		throw new ActionError({
			code: "TOO_MANY_REQUESTS",
			message: "Too many requests, please try again later",
		});
	}
}

export const pageViews = {
	get: defineAction({
		input: z.array(idSchema).max(MAX_IDS_PER_REQUEST),
		handler: async (ids, { request }) => {
			if (ids.length === 0) {
				return [];
			}

			await assertWithinRateLimit("get", request);

			try {
				return await getDb()
					.select()
					.from(PageViews)
					.where(inArray(PageViews.id, ids));
			} catch (e) {
				console.error(e);

				throw new ActionError({
					code: "INTERNAL_SERVER_ERROR",
					message: "Error getting page views",
				});
			}
		},
	}),
	increase: defineAction({
		input: idSchema,
		handler: async (id, { request }) => {
			await assertBlogPostExists(id);
			await assertWithinRateLimit("increase", request);

			try {
				return await getDb()
					.insert(PageViews)
					.values({
						id,
					})
					.onConflictDoUpdate({
						target: PageViews.id,
						set: { count: sql`count + 1` },
					})
					.returning();
			} catch (e) {
				console.error(e);

				throw new ActionError({
					code: "INTERNAL_SERVER_ERROR",
					message: "Error increasing page views",
				});
			}
		},
	}),
};
