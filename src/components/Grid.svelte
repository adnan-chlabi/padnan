<script>
  import { instruments } from '../data/instruments.js'
  import { beat, toggle, addTrack, removeTrack } from '../state/beat.svelte.js'
  import { play } from '../audio/play.js'

  let free = $derived(Object.keys(instruments).filter((id) => !beat.tracks.some((t) => t.id === id)))
</script>

<section class="scroll">
  {#each beat.tracks as t, i (t.id)}
    <div class="track" style="--c:{instruments[t.id].color}">
      <div class="lab">
        <button onclick={() => play(t.id)}>{instruments[t.id].name}</button>
        <button aria-label="Enlever {instruments[t.id].name}" onclick={() => removeTrack(i)}>✕</button>
      </div>
      {#each t.steps as on, j}
        <button class="s" class:q={j % 4 === 0} class:on class:now={beat.current === j}
          aria-label="{instruments[t.id].name} pas {j + 1}" onclick={() => toggle(i, j)}></button>
      {/each}
    </div>
  {/each}

  {#if free.length}
    <select value="" onchange={(e) => { addTrack(e.target.value); e.target.value = '' }}>
      <option value="" disabled>+ Ajouter un instrument</option>
      {#each free as id}<option value={id}>{instruments[id].name}</option>{/each}
    </select>
  {/if}
</section>

<style>
  section { display: flex; flex-direction: column; gap: 8px; }
  .track { display: grid; grid-template-columns: 56px repeat(8, 1fr); gap: 5px; flex: 1 0 52px; max-height: 90px; }
  .lab { display: flex; flex-direction: column; background: #12121e; border-radius: 10px; }
  .lab button { flex: 1; border: 0; background: none; color: #9aa0c8; font-size: 11px; font-weight: 700; padding: 0; }
  .s { border-radius: 9px; background: #14141f; border: 1px solid #1f1f33; padding: 0; }
  .s.q { background: #191929; }
  .s.on { background: var(--c); border-color: var(--c); box-shadow: 0 0 14px var(--c); }
  .s.now { outline: 2px solid #fff8; }
  select { flex-shrink: 0; }
</style>
