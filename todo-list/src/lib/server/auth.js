import {betterAuth} from 'better-auth';
import {sveltekitCookies} from 'better-auth/svelte-kit';
import {mongodbAdapter} from '@better-auth/mongo-adapter';
import {getRequestEvent} from '$app/server';
import {BETTER_AUTH_SECRET, BETTER_AUTH_URL} from '$app/env/private';
import {mongo_client} from './database.js';

export const auth = betterAuth({
    secret: BETTER_AUTH_SECRET,
    baseURL: BETTER_AUTH_URL,
    database: mongodbAdapter(mongo_client.db('todo-list'), {client: mongo_client}),
    emailAndPassword: {enabled: true },
    plugins: [sveltekitCookies(getRequestEvent)]
});