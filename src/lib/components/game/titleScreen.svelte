<script lang="ts">
    let {
        onclick,
        interacted
    }: {
        onclick: () => void;
        interacted: boolean;
    } = $props();
</script>

<button class={`title-screen ${interacted ? "away" : ""}`} {onclick}>
    <header>
        bunniesin.love: reunited
    </header>

    <div class="subtitle">
        click anywhere to start!
    </div>
</button>

<style lang="scss">
    .title-screen {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;

        width: 100%; height: 100%;
        position: absolute;
        top: 0; left: 0;
        z-index: 5;

        outline: none;
        border: none;
        background-color: var(--water-blue);

        cursor: pointer;
    }

    .title-screen header {
        font-size: clamp(1.5rem, 10vw, 5rem);
        font-family: "Halogen";
        color: #fff;
        animation: fade-in ease-out 2s;
    }

    .subtitle {
        color: #fff;
        font-size: 1.5rem;
    }

    .away {
        animation: fade-out ease-out 2s forwards;
    }

    @keyframes fade-in {
        from {
            opacity: 0;
        } to {
            opacity: 1;
        }
    }

    @keyframes fade-out {
        from {
            opacity: 1;
        } to {
            opacity: 0;
            display: none;
        }
    }
</style>