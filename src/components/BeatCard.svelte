<script>
  import { instruments } from '../data/instruments.js'
  let { item, onopen, ondelete } = $props()
</script>

<article>
  <div class="row">
    <strong>{item.name}</strong><span>{item.bpm} BPM</span>
  </div>
  {#each item.tracks as t}
    <div class="mini" style="--c:{instruments[t.id].color}">
      <small>{instruments[t.id].name}</small>
      {#each t.steps as on}<i class:on></i>{/each}
    </div>
  {/each}
  <div class="row">
    <button class="btn on" onclick={() => onopen(item)}>Ouvrir sur le pad</button>
    {#if ondelete}<button class="btn" onclick={() => ondelete(item)}>Supprimer</button>{/if}
  </div>
</article>

<style>
  article { display: flex; flex-direction: column; gap: 6px; padding: 14px; background: #12121e; border-radius: 16px; }
  strong { flex: 1; }
  span, small { color: #9aa0c8; font-size: 12px; }
  .mini { display: grid; grid-template-columns: 56px repeat(8, 1fr); gap: 4px; align-items: center; }
  i { height: 10px; border-radius: 3px; background: #23233a; }
  i.on { background: var(--c); }
</style>
