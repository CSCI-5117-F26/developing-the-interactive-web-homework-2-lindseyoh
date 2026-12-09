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


<nav class="navbar is-primary">
    <div class="container">
        <a class="navbar-item has-text-weight-bold" href="/">Ye Todo App</a>
        <a class="navbar-item" href="/todos">Todos</a>
        <a class="navbar-item" href="/done">Done</a>
        <div class="navbar-item ml-auto">
            <button onclick={logout} class="button is-small">Log Out</button>
        </div>
    </div>
</nav>

<section class="section">
    <div class="container is-max-tablet">
        {@render children()}
    </div>
</section>