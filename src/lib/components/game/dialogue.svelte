<script lang="ts">
    import type { DialogueNode, DialogueTree } from "#lib/engine/global/types.ts";
    import dialogue_bunny from "#lib/assets/images/dialogue_bunny.png";

    let {
        dialogueTree
    }: {
        dialogueTree: DialogueTree
    } = $props();

    let dialgoueKey = $state<string | null>("start");
    let dialogue = $derived<DialogueNode | null>(dialgoueKey ? dialogueTree[dialgoueKey] : null);
    
    const next = () => {
        if (!dialogue) { 
            dialgoueKey = "start"; 
            return;
        }

        if (dialogue.next) {
            dialgoueKey = dialogue.next;
        } else {
            dialgoueKey = null;
        }
    };

</script>

<button class="dialogue-bunny" title="next" onclick={next}>
    {#if dialogue}
        <div class="dialogue-wrapper">
            <div class="dialogue">
                {dialogue.text}
            </div>
        </div>
    {/if}
    <div class="bunny">
        <img alt="" src={dialogue_bunny} />
    </div>
</button>

<style lang="scss">
    .dialogue-bunny {
        appearance: none;
        background-color: transparent;
        border: none;
        padding: 0;
        margin: 0;
        font: inherit;
        color: inherit;
        text-align: inherit;
        cursor: pointer;
    }


</style>