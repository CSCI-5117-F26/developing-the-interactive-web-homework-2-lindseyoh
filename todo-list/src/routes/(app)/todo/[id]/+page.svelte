<script>
    let {data} = $props();
</script>

<a href="/todos" class="button is-small">Back to Todos</a>

<div class="box">
    <p class="title">Edit TODO:</p>
    <form method="POST" action="?/save">
        <textarea id="text" name="text" class="textarea" rows="6" placeholder="Write todo here">{data.todo.text}</textarea>
        <button class="button is-primary">Save</button>
    </form>

</div>

{#if data.todo.done}
    <p class="has-text-centered">This todo is donezo !!!</p>
{:else}
    <form method="POST" action="?/markDone">
        <button class="button is-primary">Mark as Done</button>
    </form>
{/if}

