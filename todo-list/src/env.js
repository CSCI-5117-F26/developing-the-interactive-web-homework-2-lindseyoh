import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	MONGODB_URI: {},
	BETTER_AUTH_SECRET: {},
	BETTER_AUTH_URL:{},
    AUTH0_CLIENT_ID: {},
    AUTH0_CLIENT_SECRET: {},
    AUTH0_DOMAIN: {},
    VERCEL_OIDC_TOKEN: {}
});