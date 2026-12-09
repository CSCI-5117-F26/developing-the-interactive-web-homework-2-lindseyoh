<script>
    import {page} from '$app/state';
</script>

<h1 class="title">{page.status}: {page.error?.message}</h1>
<a href="/todos" class="button">Back to Todos</a>