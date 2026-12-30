import { useReducedMotion } from "@/utils/ui/useReducedMotion.ts";
import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, nextTick } from "vue";

const TestComponent = defineComponent({
	setup() {
		const shouldReduceMotion = useReducedMotion();
		return () => String(shouldReduceMotion.value);
	},
});

describe("useReducedMotion", () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("should follow the preference after mount", async () => {
		const mediaQuery = Object.assign(new EventTarget(), { matches: true });
		vi.spyOn(window, "matchMedia").mockReturnValue(
			mediaQuery as unknown as MediaQueryList,
		);

		const wrapper = mount(TestComponent);
		expect(wrapper.text()).toBe("false");

		await nextTick();
		expect(wrapper.text()).toBe("true");

		mediaQuery.matches = false;
		mediaQuery.dispatchEvent(new Event("change"));

		await nextTick();
		expect(wrapper.text()).toBe("false");

		wrapper.unmount();
	});
});
