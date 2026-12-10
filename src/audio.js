let ctx

export function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone(freq, t, dur, type, vol) {
  const c = getCtx()
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + dur)
  o.connect(g).connect(c.destination)
  o.start(t)
  o.stop(t + dur)
  return o
}

function noise(t, dur, highpass, vol) {
  const c = getCtx()
  const buf = c.createBuffer(1, c.sampleRate * dur, c.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const src = c.createBufferSource()
  const f = c.createBiquadFilter()
  const g = c.createGain()
  src.buffer = buf
  f.type = 'highpass'
  f.frequency.value = highpass
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + dur)
  src.connect(f).connect(g).connect(c.destination)
  src.start(t)
}

export function play(track) {
  const t = getCtx().currentTime
  if (track === 0) {
    const o = tone(150, t, 0.3, 'sine', 1)
    o.frequency.exponentialRampToValueAtTime(40, t + 0.25)
  } else if (track === 1) {
    noise(t, 0.18, 1500, 0.6)
    tone(220, t, 0.1, 'triangle', 0.4)
  } else if (track === 2) {
    noise(t, 0.05, 7000, 0.3)
  } else if (track === 3) {
    tone(55, t, 0.35, 'sawtooth', 0.35)
  }
}
