<script>
    import {authClient} from '#lib/auth.client.js'

    function login() {
        authClient.signIn.social({ provider: 'auth0', callbackURL: '/todos'});
    }
</script>


<section class="section">
    <div class="container">
        <p>Please log in:</p>
        <button onclick={login} class="button is-primary">Log In</button>
    </div>
</section>

