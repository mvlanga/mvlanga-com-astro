import { onBeforeUnmount, onMounted, ref } from "vue";

export function useReducedMotion() {
	const shouldReduceMotion = ref<boolean>(false);

	let mediaQuery: MediaQueryList | null = null;

	const update = () => {
		shouldReduceMotion.value = mediaQuery?.matches ?? false;
	};

	onMounted(() => {
		mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		mediaQuery.addEventListener("change", update);

		update();
	});

	onBeforeUnmount(() => {
		mediaQuery?.removeEventListener("change", update);
	});

	return shouldReduceMotion;
}
