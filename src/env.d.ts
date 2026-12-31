interface ImportMeta {
	readonly env: ImportMetaEnv & {
		IS_DEPLOY_PREVIEW?: "true";
	};
}

declare module "cloudflare:workers" {
	export const env: {
		PAGE_VIEWS_RATE_LIMITER: {
			limit(options: { key: string }): Promise<{ success: boolean }>;
		};
	};
}
