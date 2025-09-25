<script lang="ts">
	import { page } from '$app/state';
	import { logo, logo_p, logo_b } from '$lib';
	import { isAuth } from '$lib/stores/auth';

	let pathname = $state(page.url.pathname.split('/'));
	let category: string | undefined = $state(
		pathname[4] ? decodeURIComponent(pathname[4]) : undefined
	);

	$inspect(pathname, category);
</script>

<header class="header">
	<div class="container">
		{#if category}
			<a href={page.url.pathname} class="header-link">
				<img src={logo_p} alt="" />
				<div class="header-text">
					{category}
				</div>
			</a>
		{:else}
			<a href="/" class="header-link">
				<img src={logo_p} alt="" />
			</a>
		{/if}
		<div class="header-action">
			<form action="" class="search">
				<input type="text" name="" id="" />
				<button type="submit">
					<img src={logo_b} alt="" />
				</button>
			</form>
			{#if $isAuth}
				<a href="/user" class="profile">
					<img src={logo} alt="" />
					Name
				</a>
			{:else}
				<a href="/signin">로그인</a>
			{/if}
		</div>
	</div>
</header>

<style scoped>
	.header {
		width: var(--width-full);
		background-color: var(--white);
	}
	.container {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
		padding: var(--space-16) 0;
	}
	.header-link {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-16);

		img {
			height: 1.5rem;
		}
		.header-text {
			font-size: var(--font-24);
			font-weight: var(--font-bold);
		}
	}
	.header-action {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		gap: var(--space-16);

		.search {
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: center;
			border: var(--border);
			border-radius: var(--radius-4);
			padding: var(--space-08);

			button {
				display: flex;
				flex-direction: row;
				align-items: center;
				justify-content: center;

				img {
					height: 1rem;
				}
			}
		}

		.profile {
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: center;
			gap: var(--space-08);
			background-color: var(--gray-background);
			padding: var(--space-08);
			border-radius: var(--radius-4);

			img {
				height: 1.3rem;
				border-radius: var(--radius-r);
			}
		}
	}
</style>
