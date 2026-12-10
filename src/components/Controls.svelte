<script>
  import { beat, toggleRun, clear } from '../state/beat.svelte.js'
  import { save } from '../state/saves.svelte.js'
  import { startRecording, stopRecording } from '../audio/recorder.js'

  let recording = $state(false)

  function saveBeat() {
    const name = prompt('Nom du beat ?')?.trim()
    if (name && !save(name, beat)) alert('Sauvegarde impossible sur cet appareil.')
  }

  function toggleRecord() {
    if (recording) stopRecording()
    else {
      startRecording()
      if (!beat.running) toggleRun()
    }
    recording = !recording
  }
</script>

<div class="row">
  <button class="btn" onclick={saveBeat}>Sauvegarder</button>
  <button class="btn" class:rec={recording} onclick={toggleRecord}>{recording ? '■ Finir l’audio' : '● Enregistrer l’audio'}</button>
  <button class="btn" onclick={clear}>Effacer</button>
</div>
<button class="play" onclick={toggleRun}>{beat.running ? '■ STOP' : '▶ LANCER'}</button>

<style>
  .btn { flex: 1; }
  .rec { background: #c9184a; color: #fff; }
  .play {
    padding: 16px; border: 0; border-radius: 18px; font-size: 18px; font-weight: 800;
    color: #0a0a12; background: linear-gradient(90deg, #00f0ff, #ff2bd6);
  }
</style>
