import {betterAuth} from 'better-auth';
// genericOAuth: https://better-auth.com/docs/plugins/generic-oauth
import {genericOAuth, auth0} from 'better-auth/plugins';
import {sveltekitCookies} from 'better-auth/svelte-kit';
import {mongodbAdapter} from '@better-auth/mongo-adapter';
import {getRequestEvent} from '$app/server';
import {BETTER_AUTH_SECRET, BETTER_AUTH_URL, AUTH0_CLIENT_ID, AUTH0_CLIENT_SECRET, AUTH0_DOMAIN} from '$app/env/private';
import {mongo_client} from './database.js';

console.log('ye auth0 domain:', JSON.stringify(AUTH0_DOMAIN));

export const auth = betterAuth({
    secret: BETTER_AUTH_SECRET,
    baseURL: BETTER_AUTH_URL,
    database: mongodbAdapter(mongo_client.db('todo-list'), {client: mongo_client}),
    plugins: [
        genericOAuth({
            config: [
                auth0({
                    clientId: AUTH0_CLIENT_ID,
                    clientSecret: AUTH0_CLIENT_SECRET,
                    domain: AUTH0_DOMAIN,
                    postLogoutRedirectURI: '/'
                })
            ]
        }),
        sveltekitCookies(getRequestEvent)]
});