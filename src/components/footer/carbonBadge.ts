const API_URL = "https://api.websitecarbon.com/b";
const CACHE_DURATION = 24 * 60 * 60 * 1000;

interface CarbonResult {
	/** Grams of CO2 per view */
	c: number;
	/** Percentage of tested pages this page is cleaner than */
	p: number;
	/** Timestamp of the measurement */
	t: number;
}

export function parseCarbonResult(value: unknown): CarbonResult | null {
	if (typeof value !== "object" || value === null) return null;

	const { c, p, t = Date.now() } = value as Record<string, unknown>;
	const [grams, percentage, time] = [Number(c), Number(p), Number(t)];

	if (c == null || p == null) return null;
	if (![grams, percentage, time].every(Number.isFinite)) return null;

	return { c: grams, p: percentage, t: time };
}

function readCache(key: string) {
	try {
		return parseCarbonResult(JSON.parse(localStorage.getItem(key) ?? ""));
	} catch {
		return null;
	}
}

function writeCache(key: string, result: CarbonResult) {
	try {
		localStorage.setItem(key, JSON.stringify(result));
	} catch {
		// Storage can be full or blocked, the badge works without it
	}
}

function render({ c, p }: CarbonResult) {
	const sub = document.createElement("sub");
	sub.textContent = "2";

	document
		.getElementById("wcb_g")
		?.replaceChildren(`${c}g of CO`, sub, "/view");

	const comparison = document.getElementById("wcb_2");
	if (comparison) {
		comparison.textContent = `\u00a0Cleaner than ${p}% of pages tested`;
	}
}

export async function initCarbonBadge() {
	const url = encodeURIComponent(window.location.href);
	const cacheKey = `wcb_${url}`;
	const cached = readCache(cacheKey);

	if (cached) {
		render(cached);

		if (Date.now() - cached.t < CACHE_DURATION) return;
	}

	try {
		const response = await fetch(`${API_URL}?url=${url}`);
		if (!response.ok) throw new Error(`Status ${response.status}`);

		const result = parseCarbonResult(await response.json());
		if (!result) throw new Error("Unexpected response");

		writeCache(cacheKey, result);
		render(result);
	} catch (e) {
		console.error("Unable to load the Website Carbon result", e);

		const label = document.getElementById("wcb_g");
		if (!cached && label) label.textContent = "No Result";
	}
}
