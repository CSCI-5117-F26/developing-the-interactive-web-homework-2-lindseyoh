<script>
    let {data} = $props();
</script>
<style>
    /* wanted a strikethrough! */
    /* https://www.w3schools.com/cssref/playdemo.php?filename=playcss_text-decoration-line */
    .done { 
        text-decoration: line-through; 
        color: gray; 
    }

    .preview {
        /* overriding some Bulma to make one line preview possible*/
        flex: 1 1 auto;
        min-width: 0; 
    }
    /* Referenced: https://stackoverflow.com/questions/17704539/css-getting-text-in-one-line-rather-than-two */
    /* longer tut I skimmed: https://www.digitalocean.com/community/tutorials/css-prevent-line-break  */
    .preview a {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
</style>

<form method="POST" action="?/create" class="field has-addons mb-5">
    <div class="control is-expanded">
        <input name="text" class="input" placeholder="write todo here"/>
    </div>
    <div class = "control">
        <button class="button is-primary">Add Todo</button>
    </div>
</form>

<h1 class="title">Todos:</h1>
{#each data.todos as todo (todo.id)}
<div class="box level">
    <div class="level-left preview">
        <a class="preview" href="/todo/{todo.id}">{todo.text}</a>   
    </div>
    <div class=level-right>
        <form method="POST" action="?/markDone">
            <input type="hidden" name="id" value={todo.id}/>
            <button class="button">Mark as Done</button>
        </form>
        <form method="POST" action="?/delete">
            <input type="hidden" name="id" value={todo.id}/>
            <button class="button is-danger">Delete TODO</button>
        </form>
    </div>
</div>
{:else}
    <p class="is-light has-text-centered">No todos yet. Make one above!</p>
{/each}
<a href="/done" class="button is-small">View Done Items</a>
