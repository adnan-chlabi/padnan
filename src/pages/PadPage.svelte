<script>
  import Grid from '../components/Grid.svelte'
  import Filters from '../components/Filters.svelte'
  import Controls from '../components/Controls.svelte'
  import { beat } from '../state/beat.svelte.js'
</script>

<label class="row">{beat.bpm} BPM
  <input type="range" min="60" max="180" bind:value={beat.bpm} />
</label>
<Grid />
<Filters />
<Controls />

<style>
  input { flex: 1; }
</style>
