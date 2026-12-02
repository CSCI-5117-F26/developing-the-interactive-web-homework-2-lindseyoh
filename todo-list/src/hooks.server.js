import { auth } from "#lib/server/auth.js";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env";
import {redirect} from "@sveltejs/kit";

export async function handle({ event, resolve }) {

    const session = await auth.api.getSession({
        headers: event.request.headers,
    });

    // Make session and user available on server
    if (session) {
        event.locals.session = session.session;
        event.locals.user = session.user;
    }

    //redirect for logged out users accessing anything in (app)
    if (event.route.id?.startsWith('/(app)') && !event.locals.user) {
		redirect(303, '/');
	}

  return svelteKitHandler({ event, resolve, auth, building });
}