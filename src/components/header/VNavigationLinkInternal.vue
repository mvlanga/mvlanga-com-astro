<script setup lang="ts">
import type { NavigationItem } from "@/components/header/types.ts";
import { computed, toRefs } from "vue";
import { headerStore } from "@/components/header/headerStore.ts";
import { useReducedMotion } from "@/utils/ui/useReducedMotion.ts";

const props = defineProps<{
	navigationItem: NavigationItem;
	isActive: boolean;
}>();

const { isActive } = toRefs(props);

const shouldReduceMotion = useReducedMotion();

const indicatorClasses = computed(() => ({
	"absolute right-full h-1 w-8 rounded-full bg-purple-300 transition-transform duration-100 ease-in-out motion-reduce:transition-none": true,
	"-translate-x-4": isActive.value,
	"-translate-x-full peer-hover:-translate-x-6 peer-focus:-translate-x-6":
		!isActive.value,
}));

function handleNavItemClick(event: MouseEvent) {
	headerStore.isNavigationOpen = false;

	const href = props.navigationItem.url;

	if (href.startsWith("/#")) {
		const el = document.querySelector(href.replace("/#", "#"));

		if (el) {
			event.preventDefault();

			el.scrollIntoView({
				behavior: shouldReduceMotion.value ? "instant" : "smooth",
				block: "start",
			});
		}
	}
}
</script>

<template>
	<a
		:href="props.navigationItem.url"
		class="peer inline-block"
		data-umami-event="link-click"
		:data-umami-event-url="props.navigationItem.url"
		@click="handleNavItemClick">
		{{ props.navigationItem.label }}
	</a>
	<span :class="indicatorClasses" aria-hidden="true" />
</template>
