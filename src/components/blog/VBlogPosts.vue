<script setup lang="ts">
import type { BlogPost as BlogPostType } from "@/components/blog/types.ts";
import VBlogPost from "@/components/blog/VBlogPost.vue";
import { computed, useTemplateRef, watch } from "vue";
import type { TransitionGroup } from "vue";
import { groupPostsByMonth } from "@/components/blog/utils.ts";
import {
	BLOG_FILTER_TAG_ALL_VALUE,
	blogFilterStore,
} from "@/components/blog/blogFilterStore.ts";
import { useBlogPostsWithViewCount } from "@/components/blog/useBlogPostsWithViewCount.ts";
import VViewCountViewer from "@/components/blog/VViewCountViewer.vue";

const props = defineProps<{
	blogPosts: BlogPostType[];
}>();

const { isLoading, error, blogPostsWithViewCount } = useBlogPostsWithViewCount(
	props.blogPosts,
);

const blogPostsFiltered = computed(
	() =>
		blogPostsWithViewCount.value?.filter(
			(post) =>
				blogFilterStore.value === BLOG_FILTER_TAG_ALL_VALUE ||
				post.data.tags.includes(blogFilterStore.value),
		) ?? [],
);

const listItems = computed(() =>
	groupPostsByMonth(blogPostsFiltered.value).flatMap(([title, posts]) => [
		{ id: title, title },
		...posts,
	]),
);

const list = useTemplateRef<InstanceType<typeof TransitionGroup>>("list");

let listItemRects = new Map<Element, Record<string, string>>();

watch(listItems, () => {
	const elements: HTMLElement[] = Array.from(list.value?.$el.children ?? []);

	listItemRects = new Map(
		elements.map((element) => [
			element,
			{
				top: `${element.offsetTop}px`,
				left: `${element.offsetLeft}px`,
				width: `${element.offsetWidth}px`,
				height: `${element.offsetHeight}px`,
			},
		]),
	);
});

function keepPositionWhileLeaving(element: Element) {
	Object.assign((element as HTMLElement).style, listItemRects.get(element));
}

const transitionClasses =
	"transition-[opacity,transform,translate] duration-400 ease-[cubic-bezier(0.27,0.99,0.25,0.99)] motion-reduce:transition-none";
</script>

<template>
	<TransitionGroup
		ref="list"
		tag="section"
		class="relative grid gap-8 sm:grid-cols-2"
		:move-class="transitionClasses"
		:enter-active-class="transitionClasses"
		enter-from-class="translate-y-16 opacity-0"
		:leave-active-class="`${transitionClasses} pointer-events-none absolute mt-0!`"
		leave-to-class="opacity-0"
		@before-leave="keepPositionWhileLeaving">
		<div
			v-for="(item, index) in listItems"
			:key="item.id"
			:class="{
				'col-span-full': 'title' in item,
				'mt-8': 'title' in item && index > 0,
			}">
			<p v-if="'title' in item" class="text-2xl">
				{{ item.title }}
			</p>

			<VBlogPost v-else :post="item">
				<template #viewCount>
					<VViewCountViewer
						:error="error"
						:is-loading="isLoading"
						:view-count="item.viewCount" />
				</template>
			</VBlogPost>
		</div>
	</TransitionGroup>
</template>
