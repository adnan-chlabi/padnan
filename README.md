# Beat Pad

Séquenceur de rythmes pour mobile : pads kick / snare / hat / bass, presets rap, techno et alt, tempo réglable.

Fait avec **Svelte 5** + **Vite**, son généré avec la Web Audio API (aucun fichier audio).

## Lancer

```bash
npm install
npm run dev      # développement (accessible sur le téléphone via le réseau local)
npm run build    # version finale dans dist/
```

## Structure

- `src/App.svelte` : interface et logique du séquenceur
- `src/audio.js` : synthèse des sons (Web Audio)
- `src/data.js` : pistes et presets
