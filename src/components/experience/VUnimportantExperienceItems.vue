<script setup lang="ts">
import { experienceFilterStore } from "@/components/experience/experienceFilterStore.ts";
import VExperienceItem from "@/components/experience/VExperienceItem.vue";
import type { CollectionEntry } from "astro:content";

const props = defineProps<{
	items: CollectionEntry<"experience">[];
}>();
</script>

<template>
	<div
		:class="[
			'grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.27,0.99,0.25,0.99)] motion-reduce:transition-none',
			experienceFilterStore.experienceUnimportantVisible
				? 'grid-rows-[1fr]'
				: 'grid-rows-[0fr]',
		]"
		:aria-hidden="!experienceFilterStore.experienceUnimportantVisible">
		<div class="relative flex min-h-40 flex-col gap-4 overflow-hidden">
			<div
				aria-hidden="true"
				:class="[
					'absolute inset-0 z-0 h-full w-full bg-linear-0 from-white to-transparent transition-opacity duration-150',
					experienceFilterStore.experienceUnimportantVisible
						? 'opacity-0'
						: 'opacity-100',
				]" />
			<VExperienceItem
				v-for="item in props.items"
				:key="`${item.data.company}_${item.data.role}`"
				:item="item"
				:is-item-visible="
					experienceFilterStore.experienceUnimportantVisible
				" />
		</div>
	</div>
</template>
