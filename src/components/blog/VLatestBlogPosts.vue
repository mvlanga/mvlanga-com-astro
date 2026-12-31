<script setup lang="ts">
import useEmblaCarousel from "embla-carousel-vue";
import type { BlogPost as BlogPostType } from "@/components/blog/types.ts";
import VBlogPost from "@/components/blog/VBlogPost.vue";
import VViewCountViewer from "@/components/blog/VViewCountViewer.vue";
import { useBlogPostsWithViewCount } from "@/components/blog/useBlogPostsWithViewCount.ts";
import type { ComponentPublicInstance } from "vue";

const props = defineProps<{
	blogPosts: BlogPostType[];
}>();

const [emblaRef] = useEmblaCarousel();

const { isLoading, error, blogPostsWithViewCount } = useBlogPostsWithViewCount(
	props.blogPosts,
);

function setCarouselElement(element: Element | ComponentPublicInstance | null) {
	emblaRef.value = element as HTMLElement;
}
</script>

<template>
	<div :ref="setCarouselElement" class="overflow-hidden">
		<div class="-ml-3 flex touch-pan-y md:-ml-6">
			<div
				v-for="post in blogPostsWithViewCount"
				:key="post.id"
				class="transform-3d-[0_0_0] min-w-0 flex-[0_0_92%] pl-3 md:flex-[0_0_60%] md:pl-6 lg:flex-[0_0_45%]">
				<VBlogPost :post="post">
					<template #viewCount>
						<VViewCountViewer
							:error="error"
							:is-loading="isLoading"
							:view-count="post.viewCount" />
					</template>
				</VBlogPost>
			</div>
		</div>
	</div>
</template>
