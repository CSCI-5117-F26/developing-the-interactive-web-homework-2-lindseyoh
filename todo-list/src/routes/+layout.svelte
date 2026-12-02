<script>
	import favicon from '#lib/assets/favicon.svg';
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav>
	<h1>TODO List</h1>
</nav>

{@render children()}
