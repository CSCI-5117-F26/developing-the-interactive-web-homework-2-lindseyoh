import {betterAuth} from 'better-auth';
// genericOAuth: https://better-auth.com/docs/plugins/generic-oauth
import {genericOAuth} from 'better-auth/plugins';

import {sveltekitCookies} from 'better-auth/svelte-kit';
import {mongodbAdapter} from '@better-auth/mongo-adapter';
import {getRequestEvent} from '$app/server';
import {BETTER_AUTH_SECRET, BETTER_AUTH_URL, AUTH0_CLIENT_ID, AUTH0_CLIENT_SECRET, AUTH0_DOMAIN} from '$app/env/private';
import {mongo_client} from './database.js';

console.log('ye auth0 domain:', JSON.stringify(AUTH0_DOMAIN));

// manually shoving this in because vercel is being very silly
const auth0Url = `https://${AUTH0_DOMAIN}`;

export const auth = betterAuth({
    secret: BETTER_AUTH_SECRET,
    baseURL: BETTER_AUTH_URL,
    database: mongodbAdapter(mongo_client.db('todo-list'), {client: mongo_client}),
    plugins: [
        genericOAuth({
            config: [
                {
                    providerId: 'auth0',
                    clientId: AUTH0_CLIENT_ID,
                    clientSecret: AUTH0_CLIENT_SECRET,

                    // i hate this !!!!
                    // in 'other provider configurations', needed to replace the discovery url stuff manually:
                    // Also the logout stuff. man discovery url was so convenient
                    // vercel
                    // why are you like this
                    // https://better-auth.com/docs/plugins/generic-oauth
                    // I also refernced this guy with the docs https://github.com/better-auth/better-auth/issues/6486
                    authorizationUrl: `${auth0Url}/authorize`,
					tokenUrl: `${auth0Url}/oauth/token`,
					userInfoUrl: `${auth0Url}/userinfo`,
					endSessionEndpoint: `${auth0Url}/oidc/logout`,

                    postLogoutRedirectURI: '/',
                    scopes: ['openid', 'profile', 'email']
                }
            ]
        }),
        sveltekitCookies(getRequestEvent)]
});