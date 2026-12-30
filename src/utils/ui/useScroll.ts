import { onBeforeUnmount, onMounted } from "vue";

export function useScroll(
	handler: (scrollY: number, previousScrollY: number) => void,
) {
	let previousScrollY = 0;

	const handleScroll = () => {
		const { scrollY } = window;

		if (scrollY === previousScrollY) return;

		handler(scrollY, previousScrollY);
		previousScrollY = scrollY;
	};

	onMounted(() => {
		previousScrollY = window.scrollY;
		window.addEventListener("scroll", handleScroll, { passive: true });
	});

	onBeforeUnmount(() => {
		window.removeEventListener("scroll", handleScroll);
	});
}
