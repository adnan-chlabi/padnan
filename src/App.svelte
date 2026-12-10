<script>
  import { STEPS, tracks, presets } from './data.js'
  import { play, getCtx } from './audio.js'

  let genre = $state('rap')
  let grid = $state(presets.rap.map((r) => [...r]))
  let bpm = $state(100)
  let running = $state(false)
  let current = $state(-1)

  let step = 0
  let timer

  function choose(g) {
    genre = g
    grid = presets[g].map((r) => [...r])
  }

  function toggle(i, j) {
    grid[i][j] = grid[i][j] ? 0 : 1
    if (grid[i][j]) play(i)
  }

  function tick() {
    current = step
    grid.forEach((row, i) => row[step] && play(i))
    step = (step + 1) % STEPS
    timer = setTimeout(tick, 60000 / bpm / 2)
  }

  function toggleRun() {
    getCtx()
    running = !running
    if (running) {
      step = 0
      tick()
    } else {
      clearTimeout(timer)
      current = -1
    }
  }

  function clear() {
    grid = grid.map((r) => r.map(() => 0))
  }
</script>

<main>
  <header>
    <h1>BEAT PAD</h1>
    <label class="bpm">
      <span>{bpm} BPM</span>
      <input type="range" min="60" max="180" bind:value={bpm} />
    </label>
  </header>

  <nav>
    {#each Object.keys(presets) as g}
      <button class:on={genre === g} onclick={() => choose(g)}>{g}</button>
    {/each}
  </nav>

  <section>
    {#each tracks as t, i}
      <div class="track" style="--c:{t.color}">
        <div class="lab">{t.name}</div>
        {#each grid[i] as on, j}
          <button
            class="s"
            class:q={j % 4 === 0}
            class:on
            class:now={current === j}
            aria-label="{t.name} pas {j + 1}"
            onpointerdown={() => toggle(i, j)}
          ></button>
        {/each}
      </div>
    {/each}
  </section>

  <div class="ctrl">
    <button class="play" onclick={toggleRun}>{running ? '■ STOP' : '▶ LANCER'}</button>
    <button class="clr" onclick={clear}>Effacer</button>
  </div>
</main>

<style>
  :global(*) { box-sizing: border-box; -webkit-tap-highlight-color: transparent; user-select: none; }
  :global(html, body) {
    margin: 0; height: 100%; background: #0a0a12; color: #fff;
    font-family: system-ui, -apple-system, sans-serif; overflow: hidden; touch-action: manipulation;
  }
  main {
    height: 100dvh; display: flex; flex-direction: column; gap: 12px;
    padding: calc(14px + env(safe-area-inset-top)) 14px calc(14px + env(safe-area-inset-bottom));
  }
  header { display: flex; justify-content: space-between; align-items: center; }
  h1 {
    margin: 0; font-size: 22px; letter-spacing: 3px;
    background: linear-gradient(90deg, #00f0ff, #ff2bd6);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .bpm { display: flex; align-items: center; gap: 8px; font-size: 14px; color: #9aa0c8; }
  .bpm input { width: 110px; accent-color: #ff2bd6; }
  nav { display: flex; gap: 8px; }
  nav button {
    flex: 1; padding: 10px; border-radius: 12px; border: 1px solid #23233a;
    background: #12121e; color: #9aa0c8; font-weight: 700; text-transform: capitalize;
  }
  nav button.on { background: #1d1840; color: #fff; border-color: #7c5cff; }
  section { flex: 1; display: flex; flex-direction: column; gap: 8px; min-height: 0; }
  .track { flex: 1; display: grid; grid-template-columns: 48px repeat(8, 1fr); gap: 6px; }
  .lab {
    display: grid; place-items: center; font-size: 11px; font-weight: 700;
    color: #9aa0c8; background: #12121e; border-radius: 10px;
  }
  .s { border-radius: 10px; background: #14141f; border: 1px solid #1f1f33; padding: 0; }
  .s.q { background: #191929; }
  .s.on { background: var(--c); border-color: var(--c); box-shadow: 0 0 16px var(--c); }
  .s.now { outline: 2px solid #fff8; }
  .ctrl { display: flex; gap: 10px; }
  .play {
    flex: 1; padding: 18px; border: 0; border-radius: 18px; font-size: 18px; font-weight: 800;
    color: #0a0a12; background: linear-gradient(90deg, #00f0ff, #ff2bd6);
  }
  .clr {
    padding: 18px 22px; border: 1px solid #23233a; border-radius: 18px;
    background: #12121e; color: #fff; font-weight: 700;
  }
</style>
