import { useScroll } from "@/utils/ui/useScroll.ts";
import { mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent } from "vue";

const handler = vi.fn();

const TestComponent = defineComponent({
	setup() {
		useScroll(handler);
		return () => null;
	},
});

const scrollTo = (scrollY: number) => {
	window.scrollTo(0, scrollY);
	window.dispatchEvent(new Event("scroll"));
};

describe("useScroll", () => {
	beforeEach(() => {
		window.scrollTo(0, 0);
		handler.mockClear();
	});

	it("should call handler with current and previous position", () => {
		const wrapper = mount(TestComponent);

		scrollTo(400);
		expect(handler).toHaveBeenLastCalledWith(400, 0);

		scrollTo(300);
		expect(handler).toHaveBeenLastCalledWith(300, 400);

		wrapper.unmount();
	});

	it("should remove scroll listener on unmount", () => {
		const wrapper = mount(TestComponent);
		wrapper.unmount();

		scrollTo(400);
		expect(handler).not.toHaveBeenCalled();
	});
});
