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

    /* Referenced: https://stackoverflow.com/questions/17704539/css-getting-text-in-one-line-rather-than-two */
    /* longer tut I skimmed: https://www.digitalocean.com/community/tutorials/css-prevent-line-break  */
    .preview {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
</style>

<form method="POST" action="?/create">
    <input name="text" class="input" placeholder="write todo here"/>
    <button class="button is-primary">Add Todo</button>
</form>

<h1 class="title">Todos:</h1>
{#each data.todos as todo}
<div class="box level">
    <div class="level-left preview">
        <a class="preview" href="/todo/{todo.id}">{todo.text}</a>   
    </div>
    <form method="POST" action="?/markDone">
        <input type="hidden" name="id" value={todo.id}/>
        <button class="button is-done">Mark as Done</button>
    </form>
</div>

{/each}
<a href="/done" class="button is-small">View Done Items</a>
