<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>bunniesinlove:reunited</title>
</svelte:head>

{@render children()}


<style lang="scss">
	:global(:root) {
        --carrot-orange: #f3802d;
		--l-carrot: #e9cdb8;
        --grass-green: #257d31;
        --water-blue: #5fade4;
        --lpink: #fde0f4;
        --reset-red: #c20202;
    }

    :global(body) {
        background-color: var(--water-blue);
        margin: 0;
    }

	@font-face {
		font-family: "Halogen";
		src: url("#lib/assets/fonts/Halogen.ttf");
	}

	@font-face {
		font-family: "Dico";
		src: url("#lib/assets/fonts/Dico.ttf");
	}

	:global(*) {
		font-family: "Halogen";
		box-sizing: border-box;
	}

	:global(button) {
		pointer-events: all;
	}
</style>

