<script>
    import {authClient} from '#lib/auth.client.js'
    import { goto } from '$app/navigation';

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


<section class="section">
    <div class="container">
        <h1>Todo list</h1>
        <form onsubmit={signup}>
            <p>Create an Account:</p>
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
    
            <button class="button is-primary">Log In</button>
        </form>

    </div>
</section>
