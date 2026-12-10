export const STEPS = 8

export const tracks = [
  { name: 'KICK', color: '#00f0ff' },
  { name: 'SNARE', color: '#ff2bd6' },
  { name: 'HAT', color: '#ffd400' },
  { name: 'BASS', color: '#7c5cff' }
]

export const presets = {
  rap: [
    [1, 0, 0, 0, 0, 0, 1, 0],
    [0, 0, 1, 0, 0, 0, 1, 0],
    [1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 1, 0, 0]
  ],
  techno: [
    [1, 0, 1, 0, 1, 0, 1, 0],
    [0, 0, 0, 0, 1, 0, 0, 0],
    [0, 1, 0, 1, 0, 1, 0, 1],
    [0, 1, 0, 1, 0, 1, 0, 1]
  ],
  alt: [
    [1, 0, 0, 1, 0, 0, 1, 0],
    [0, 0, 1, 0, 0, 0, 1, 0],
    [1, 0, 1, 0, 1, 0, 1, 0],
    [1, 0, 0, 0, 1, 0, 0, 0]
  ]
}
