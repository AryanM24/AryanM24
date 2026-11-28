// Tiny synthesized sound kit (Web Audio, no files). Silent until the first tap/click/key,
// since browsers block audio before a user gesture. The panda bubble has the on/off toggle.

let ctx: AudioContext | null = null
let noise: AudioBuffer | null = null
const KEY = "sound"

export const soundOn = () => typeof localStorage === "undefined" || localStorage.getItem(KEY) !== "off"
export const setSound = (on: boolean) => localStorage.setItem(KEY, on ? "on" : "off")

// call from a user gesture to unlock audio
export function unlock() {
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AC) return
    ctx = new AC()
  }
  if (ctx.state === "suspended") void ctx.resume()
}

const ready = () => ctx && ctx.state === "running" && soundOn()

function tone(freq: number, dur: number, gain: number, type: OscillatorType = "sine", to?: number, delay = 0) {
  if (!ready()) return
  const t = ctx!.currentTime + delay
  const osc = ctx!.createOscillator()
  const g = ctx!.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur)
  g.gain.setValueAtTime(0, t)
  g.gain.linearRampToValueAtTime(gain, t + 0.004)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  osc.connect(g).connect(ctx!.destination)
  osc.start(t)
  osc.stop(t + dur + 0.02)
}

function crunch(gain: number, freq: number) {
  if (!ready()) return
  if (!noise) {
    noise = ctx!.createBuffer(1, ctx!.sampleRate * 0.08, ctx!.sampleRate)
    const d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length)
  }
  const t = ctx!.currentTime
  const src = ctx!.createBufferSource()
  const bp = ctx!.createBiquadFilter()
  const g = ctx!.createGain()
  src.buffer = noise
  bp.type = "bandpass"
  bp.frequency.value = freq
  bp.Q.value = 1.2
  g.gain.setValueAtTime(gain, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07)
  src.connect(bp).connect(g).connect(ctx!.destination)
  src.start(t)
}

export const sfx = {
  click: () => tone(1400, 0.045, 0.05, "triangle", 900),
  hover: () => tone(2200, 0.03, 0.012, "sine"),
  open: () => {
    tone(660, 0.09, 0.045, "sine")
    tone(990, 0.12, 0.04, "sine", undefined, 0.06)
  },
  close: () => {
    tone(880, 0.08, 0.035, "sine")
    tone(587, 0.1, 0.03, "sine", undefined, 0.05)
  },
  // soft two-note chime when the panda's messages arrive
  receive: () => {
    tone(1175, 0.12, 0.03, "sine")
    tone(1568, 0.16, 0.028, "sine", undefined, 0.08)
  },
  munch: () => crunch(0.05, 1800 + Math.random() * 900),
  sniff: () => crunch(0.015, 3200),
}
