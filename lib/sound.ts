let audioCtx: AudioContext | null = null

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext()
  }
  return audioCtx
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = "sine",
  volume = 0.15
) {
  try {
    const ctx = getAudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = type
    osc.frequency.setValueAtTime(frequency, ctx.currentTime)

    gain.gain.setValueAtTime(volume, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + duration)
  } catch {
    // audio not available
  }
}

export function playCorrectSound() {
  const ctx = getAudioContext()
  const now = ctx.currentTime

  playTone(523, 0.1, "sine", 0.12)
  setTimeout(() => playTone(659, 0.1, "sine", 0.12), 80)
  setTimeout(() => playTone(784, 0.2, "sine", 0.12), 160)
}

export function playWrongSound() {
  playTone(200, 0.15, "square", 0.08)
  setTimeout(() => playTone(160, 0.3, "square", 0.08), 150)
}

export function playCompleteSound() {
  const notes = [523, 587, 659, 784, 880, 1047]
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.2, "sine", 0.1), i * 100)
  })
}

export function playButtonSound() {
  playTone(440, 0.05, "sine", 0.05)
}

export function playHeartSound() {
  playTone(300, 0.08, "triangle", 0.06)
  setTimeout(() => playTone(280, 0.12, "triangle", 0.06), 100)
}
