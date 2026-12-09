<script>
    let {data} = $props();
</script>

<a href="/todos" class="button is-small">Back to Todos</a>
<form method="POST" action="?/save">
    <label for="text">Edit TODO:</label>
    <textarea id="text" name="text" class="textarea" placeholder="Write todo here">{data.todo.text}</textarea>
    <button class="button is-primary">Save</button>
</form>

{#if data.todo.done}
    <p>This todo is donezo !!!</p>
{:else}
    <form method="POST" action="?/markDone">
        <button class="button is-primary">Mark as Done</button>
    </form>
{/if}

