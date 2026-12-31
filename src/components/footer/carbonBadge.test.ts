import { parseCarbonResult } from "@/components/footer/carbonBadge.ts";

describe("parseCarbonResult", () => {
	it("should accept a valid result", () => {
		expect(parseCarbonResult({ c: 0.03, p: 97, t: 1 })).toEqual({
			c: 0.03,
			p: 97,
			t: 1,
		});
	});

	it.each([null, "text", {}, { c: null, p: 97 }, { c: "<img>", p: 97 }])(
		"should reject %j",
		(value) => {
			expect(parseCarbonResult(value)).toBeNull();
		},
	);
});
