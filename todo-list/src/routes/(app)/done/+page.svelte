<script>
    let {data} = $props();
</script>
<style>

    /* Referenced: https://stackoverflow.com/questions/17704539/css-getting-text-in-one-line-rather-than-two */
    /* longer tut I skimmed: https://www.digitalocean.com/community/tutorials/css-prevent-line-break  */
    .preview {
        flex: 1 1 auto;
        min-width: 0;
    }
    .preview a {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;

        /* wanted a strikethrough whoopee! */
        /* https://www.w3schools.com/cssref/playdemo.php?filename=playcss_text-decoration-line */
        text-decoration: line-through; 
        color: gray;
    }
</style>

<h1 class="title">Done:</h1>
{#each data.todos as todo}
<div class="box level preview">
    <a href="/todo/{todo.id}">{todo.text}</a>
    <form method="POST" action="?/delete">
        <input type="hidden" name="id" value={todo.id}/>
        <button class="button is-danger">Delete TODO</button>
    </form>
</div>
{:else}
    <p class="has-text-centered">No done todos yet.</p>
    
{/each}
<a href="/todos" class="button is-small">Back to Todos</a>
