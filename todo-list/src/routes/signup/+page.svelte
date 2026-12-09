<script>
    import {authClient} from '#lib/auth.client.js'
    import { goto } from '$app/navigation';

    let name = $state('');
    let email = $state('');
    let password = $state('');
    let err = $state('');


    async function signup(event) {
        event.preventDefault();
        const {error} = await authClient.signUp.email({ name, email, password });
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
        <div class="container is-max-tablet columns is-centered">
            <div class="column-is-7">
                <h1 class="title has-text-centered">Todo App Sign Up</h1>
                <form class="box" onsubmit={signup}>
                    <h1 class="subtitle has-text-centered">Create an Account:</h1>
                    <div class="field">
                        <label class="label" for="email">Email:</label>
                        <input class="input" bind:value={email} id="email" type="email" placeholder="Enter new email" required/>
                    </div>
            
                    <div class="field">
                        <label class="label" for="password">Password:</label>
                        <input class="input" bind:value={password} id="password" type="password" placeholder="Enter new password" required/>
                    </div>
        
                    {#if err}
                        <p class="notification is-danger is-light">{err}</p>
                    {/if}
            
                    <button class="button is-primary is-fullwidth">Sign Up</button>
                </form>
                <p class="has-text-centered">If you alr have an account <a href="/" class="">log in bro</a></p>
        
            </div>
        </div>
    </div>
</section>
