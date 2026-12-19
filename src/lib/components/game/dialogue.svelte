<script lang="ts">
    import dialogue_bunny from "#lib/assets/images/dialogue_bunny.png";

    let {
        dialogue
    }: {
        dialogue: string
    } = $props();

    let shownDialogue = $state<string>();

        

</script>

<div class="dialogue-bunny" title="next">
    {#if dialogue}
        <div class="dialogue-wrapper">
            <div class="dialogue">
                {dialogue}
            </div>
        </div>
    {/if}
    <div class="bunny">
        <img alt="" src={dialogue_bunny} />
    </div>
</div>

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