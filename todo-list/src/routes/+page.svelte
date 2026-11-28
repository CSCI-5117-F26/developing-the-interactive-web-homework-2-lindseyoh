<script>
    import {authClient} from '#lib/auth.client.js'

    function login() {
        authClient.signIn.social({ provider: 'auth0', callbackURL: '/todos'});
    }
</script>
<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<h1>YIIIPPPPPEEEEE / </h1>
<button onclick={login}>Log In</button>
