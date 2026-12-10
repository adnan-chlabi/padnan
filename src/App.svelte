<script>
  import PadPage from './pages/PadPage.svelte'
  import PresetsPage from './pages/PresetsPage.svelte'
  import SavesPage from './pages/SavesPage.svelte'
  import { load } from './state/beat.svelte.js'

  const tabs = { pad: 'Pad', presets: 'Prefabs', saves: 'Mes beats' }
  let page = $state('pad')

  function open(item) {
    load(item)
    page = 'pad'
  }
</script>

<main>
  <h1>BEAT PAD</h1>
  <nav class="row">
    {#each Object.entries(tabs) as [id, label]}
      <button class="btn" class:on={page === id} onclick={() => (page = id)}>{label}</button>
    {/each}
  </nav>
  {#if page === 'pad'}<PadPage />
  {:else if page === 'presets'}<PresetsPage onopen={open} />
  {:else}<SavesPage onopen={open} />{/if}
</main>

<style>
  main {
    height: 100dvh; display: flex; flex-direction: column; gap: 10px;
    padding: calc(12px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom));
  }
  h1 { margin: 0; font-size: 22px; letter-spacing: 3px; color: #00f0ff; }
  nav .btn { flex: 1; }
</style>
