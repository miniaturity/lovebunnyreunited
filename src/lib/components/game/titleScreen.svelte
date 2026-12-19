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
        {#each "bunniesin.love:" as char, i}
            <span class="title-char" style={`--i: ${i}`}>
                {char}
            </span>
        {/each}
         
        {#each "reunited" as char, i}
            <span class="reunited" style={`--i: ${i}`}>{char}</span>
        {/each}
    </header>

    <div class="subtitle">
        click anywhere to start!
    </div>
    
    <div class="creator">
        by miniaturity, for taiyaki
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
        font-size: 1.75rem;
    }

    .creator {
        color: #fff;
        font-size: 1.25rem;
        opacity: 0.7;
    }

    .reunited {
        --c-1: #fff;
        --c-2: var(--l-carrot);

        display: inline-block;
        animation: letter 3s ease-in-out infinite;
        animation-delay: calc(var(--i) * 0.2s);
    }

    .title-char {
        display: inline-block;
        animation: letter_Float 2.5s ease-in-out infinite;
        animation-delay: calc(var(--i) * 0.2s);
    }

    @keyframes letter {
        0% {
            color: var(--c-1);
            transform: translateY(0px);
        } 50% {
            color: var(--c-2);
            transform: translateY(8px);
        } 100% {
            color: Var(--c-1);
            transform: translateY(0px);
        }
    }

    @keyframes letter_Float {
        0% {
            transform: translateY(0px);
        } 50% {
            transform: translateY(2px);
        } 100% {
            transform: translateY(0px);
        }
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
            pointer-events: none;
        } to {
            opacity: 0;
            display: none;
            pointer-events: none;
        }
    }
</style>