<script lang="ts">
	import { logo } from '$lib';
	import { tempCreator } from '$lib/stores/creator';

	let currentPage: 'home' | 'post' | 'lecture' | 'info' = $state('home');
	const changePage = (page: 'home' | 'post' | 'lecture' | 'info') => {
		currentPage = page;
	};

	let creator = $tempCreator;
</script>

<main class="creator">
	<div class="container">
		<div class="creator-hero">
			<div class="profile">
				<img src={logo} alt="" class="img" />
				<div class="text">
					<h1>{creator.name}</h1>
					<p>{creator.description}</p>
				</div>
			</div>
			<div class="action">
				<button>구독</button>
			</div>
		</div>
		<div class="creator-nav">
			<button onclick={() => changePage('home')} class={[currentPage === 'home' ? 'active' : '']}
				>홈</button
			>
			<button onclick={() => changePage('post')} class={[currentPage === 'post' ? 'active' : '']}
				>게시물</button
			>
			<button
				onclick={() => changePage('lecture')}
				class={[currentPage === 'lecture' ? 'active' : '']}>강의</button
			>
			<button onclick={() => changePage('info')} class={[currentPage === 'info' ? 'active' : '']}
				>정보</button
			>
		</div>
		<section class="creator-contents">
			{#if currentPage === 'home'}
				<div class="creator-home"></div>
			{:else if currentPage === 'post'}
				<div class="creator-post"></div>
			{:else if currentPage === 'lecture'}
				<div class="creator-lecture"></div>
			{:else if currentPage === 'info'}
				<div class="creator-info"></div>
			{/if}
		</section>
	</div>
</main>

<style scoped>
	.creator {
		width: var(--width-full);
	}
	.container {
		padding: var(--space-16) 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-32);
	}
	.creator-hero {
		width: var(--width-full);
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;

		.profile {
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: center;
			gap: var(--space-16);

			.img {
				height: 5rem;
				border-radius: var(--radius-r);
			}
			.text {
				display: flex;
				flex-direction: column;
				gap: var(--space-08);

				h1 {
					font-size: var(--font-32);
					font-weight: var(--font-bold);
				}
				p {
					font-size: var(--font-16);
				}
			}
		}
		.action {
			button {
				background-color: var(--primary);
				padding: var(--space-08) var(--space-16);
				color: var(--white);
				border-radius: var(--radius-4);
			}
		}
	}
	.creator-nav {
		width: var(--width-full);
		display: grid;
		grid-template-columns: 1fr 1fr 1fr 1fr;

		button:first-child {
			border-top-left-radius: var(--radius-4);
		}
		button:last-child {
			border-top-right-radius: var(--radius-4);
		}

		button {
			width: var(--width-full);
			padding: var(--space-16);
			font-weight: var(--font);
			border-bottom: var(--border2);
			color: var(--secondary);
		}
		.active {
			border-bottom: var(--border2);
			border-color: var(--secondary);
			font-weight: var(--font-bold);
		}
	}
</style>
