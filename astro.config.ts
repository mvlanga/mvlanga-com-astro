import mdx from "@astrojs/mdx";
import sitemap, { ChangeFreqEnum } from "@astrojs/sitemap";
import vue from "@astrojs/vue";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { visualizer } from "rollup-plugin-visualizer";
import cloudflare from "@astrojs/cloudflare";
import { getBlogPostsLastModified } from "./src/utils/sitemap/utils.ts";

const blogPostsLastModified = getBlogPostsLastModified();

export default defineConfig({
	adapter: cloudflare({
		prerenderEnvironment: "node",
	}),
	output: "server",
	prefetch: {
		prefetchAll: true,
	},
	devToolbar: {
		enabled: true,
	},
	markdown: {
		shikiConfig: {
			themes: {
				light: "github-light-high-contrast",
			},
		},
	},
	site: "https://mvlanga.com",
	integrations: [
		sitemap({
			serialize(item) {
				if (item.url === "https://mvlanga.com/") {
					item.changefreq = ChangeFreqEnum.MONTHLY;
					item.lastmod = new Date().toISOString();
					item.priority = 1;
				}

				if (/legal/.test(item.url)) {
					item.changefreq = ChangeFreqEnum.YEARLY;
					item.lastmod = new Date().toISOString();
					item.priority = 0.2;
				}

				if (/blog/.test(item.url)) {
					const lastModified =
						blogPostsLastModified.get(new URL(item.url).pathname) ??
						new Date();

					item.changefreq = ChangeFreqEnum.MONTHLY;
					item.lastmod = lastModified.toISOString();
					item.priority = 0.8;
				}

				return item;
			},
		}),
		mdx(),
		vue(),
	],
	vite: {
		plugins: [
			tailwindcss(),
			process.env.ANALYZE
				? visualizer({
						emitFile: true,
						filename: "stats.html",
					})
				: undefined,
		],
	},
	redirects: {
		"/:lang/personal-projects": "/",
		"/:lang/about-me": "/#about",
		"/assets/resume/*": "/moriz-von-langa_resume.pdf",

		"/:lang/legal/:slug": "/legal/:slug/",

		"/en": "/",
		"/de": "/",

		"/blog/how-to-build-a-page-view-counter-with-astro-db-and-server-side-islands":
			"/blog/how-to-build-a-page-view-counter-with-astro-db-actions-and-server-side-islands/",
	},
});
