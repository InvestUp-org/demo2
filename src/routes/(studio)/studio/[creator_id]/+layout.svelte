<script lang="ts">
	import { Header, Footer } from '$lib';

	let { children } = $props();
</script>

<Header />

{@render children?.()}

<Footer />
