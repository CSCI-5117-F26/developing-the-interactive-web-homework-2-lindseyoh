<script>
    import {authClient} from '#lib/auth.client.js'
    import { goto } from '$app/navigation';

    let email = $state('');
    let password = $state('');
    let err = $state('');


    async function login(event) {
        event.preventDefault();
        const {error} = await authClient.signIn.email({ email, password });
        if (error) {
			err = error.message;
		} else {
			goto('/todos');
		}
    }
</script>
<style>
    section {
        padding: 20px;
        background-color: #00d1b2;
    }
    div.container {
        background-color: #fff;
        padding: 20px;
        border-radius: 10px;
    }
</style>


<section class="hero is-primary is-fullheight">
    <div class="hero-body">
        <div class="container columns is-centered is-max-tablet">
            <div class="column-is-7">
                <h1 class = "title has-text-centered">Todo App !!!!!!</h1>

                <form onsubmit={login}>
                    
                    <h1 class = "subtitle has-text-centered">Log in to continue</h1>
                    <div class="field">
                        <label class="label" for="email">Email:</label>
                        <input class="input" bind:value={email} id="email" type="email" placeholder="Email" required/>
                    </div>
            
                    <div class="field">
                        <label class="label" for="password">Password:</label>
                        <input class="input" bind:value={password} id="password" type="password" placeholder="Password" required/>
                    </div>
        
                    {#if err}
                        <p class="notification is-danger is-light">{err}</p>
                    {/if}
            
                    <button class="button is-primary is-fullwidth">Log In</button>
                    <a href="/signup" class="button is-fullwidth">Sign Up</a>
                </form>
            </div>

        </div>
    </div>
</section>

