import { globSync, readFileSync } from "node:fs";

const getFrontmatterValue = (content: string, key: string) =>
	content.match(new RegExp(`^${key}:\\s*["']?(.+?)["']?\\s*$`, "m"))?.[1];

export const getBlogPostLastModified = (content: string) => {
	const slug = getFrontmatterValue(content, "slug");
	const date =
		getFrontmatterValue(content, "updatedAt") ??
		getFrontmatterValue(content, "createdAt");

	if (slug === undefined || date === undefined) {
		return undefined;
	}

	return { path: `/blog/${slug}/`, lastModified: new Date(date) };
};

export const getBlogPostsLastModified = () =>
	new Map(
		globSync("src/content/blog/**/*.{md,mdx}")
			.map((file) => getBlogPostLastModified(readFileSync(file, "utf-8")))
			.filter((post) => post !== undefined)
			.map(({ path, lastModified }) => [path, lastModified]),
	);
