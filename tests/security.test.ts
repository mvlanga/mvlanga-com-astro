import { expect, test } from "@playwright/test";

test.describe("security", () => {
	test("should reject view counts for unknown blog posts", async ({
		request,
	}) => {
		const response = await request.post("/_actions/pageViews.increase/", {
			data: JSON.stringify("not-a-blog-post"),
			headers: { "content-type": "application/json" },
		});

		expect(response.status()).toBe(404);
	});

	test("should reject oversized page view lookups", async ({ request }) => {
		const response = await request.post("/_actions/pageViews.get/", {
			data: Array.from({ length: 101 }, (_, i) => `post-${i}`),
		});

		expect(response.status()).toBe(400);
	});

	test("should send security headers", async ({ request }) => {
		const headers = (await request.get("/")).headers();

		expect(headers["strict-transport-security"]).toContain("max-age=");
		expect(headers["x-content-type-options"]).toBe("nosniff");
		expect(headers["content-security-policy"]).toContain(
			"frame-ancestors 'none'",
		);
	});

	for (const route of ["/", "/blog/", "/blog/forking-my-website/"]) {
		test(`should not violate the CSP on ${route}`, async ({ page }) => {
			const violations: string[] = [];

			await page.exposeFunction("reportViolation", (violation: string) =>
				violations.push(violation),
			);
			await page.addInitScript(() => {
				document.addEventListener("securitypolicyviolation", (e) => {
					// @ts-expect-error exposed by the test
					window.reportViolation(
						`${e.violatedDirective} ${e.blockedURI}`,
					);
				});
			});

			await page.goto(route);
			await expect(page.getByTestId("header")).toHaveAttribute(
				"data-mounted",
				"true",
			);
			await page.waitForLoadState("load");

			expect(violations).toEqual([]);
		});
	}
});
