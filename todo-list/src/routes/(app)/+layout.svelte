<!-- https://svelte.dev/docs/kit/$app-navigation -->
<script>
	import { authClient } from '#lib/auth.client.js';
    import {goto} from '$app/navigation'

	let { children } = $props();
    async function logout() {
        await authClient.signOut();
        goto('/');
    }
</script>

<button onclick={logout}>Log Out</button>

{@render children()}