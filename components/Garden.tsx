"use client"

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { profile } from "@/lib/data"
import { sfx, soundOn, setSound, unlock } from "@/lib/sound"
import { BLINK, EAT_A, EAT_B, FUR, SIT, SLEEP, SNIFF, WALK_A, WALK_B, ZZZ } from "@/lib/sprites"

/* A night-time bamboo garden drawn one "cell" at a time on a tiny canvas,
   then scaled up crisply. The panda lives at the bottom and does his own thing. */

const SKY = ["#060a08", "#081009", "#0b150e", "#0f1c13", "#132418"]
const PAL = {
  moon: "#e9e6d8",
  crater: "#cdc9b8",
  glow: "#18261c",
  hillFar: "#112017",
  hillNear: "#15281b",
  stalkBack: "#22391f",
  nodeBack: "#1a2d18",
  leafBack: "#2a4a29",
  stalk: "#4f8442",
  stalkHi: "#6fa85a",
  node: "#355e2d",
  leaf: "#6fa85a",
  leafHi: "#89d16f",
  grass: "#4f8442",
  grassHi: "#89d16f",
  soil: ["#18241a", "#131d14", "#0f170f"],
  pebble: "#2b3a2c",
  stone: "#39463b",
  stick: "#89d16f",
  stickNode: "#4f8442",
  stickLeaf: "#b4e09c",
  fly: "#d8f8ae",
  flyGlow: "#89d16f",
}
const FLOWERS = ["#f2a7b9", "#f2efe6", "#f2d16b"]
const BAYER = [
  [0, 0.5],
  [0.75, 0.25],
]

type Mode = "walk" | "sit" | "eat" | "sniff" | "sleep"
type Stick = { x: number; len: number }
type Leaf = { x: number; y: number; dir: number; len: number; phase: number; front: boolean }
type Star = { x: number; y: number; phase: number }
type Fly = { x: number; y: number; ax: number; ay: number; phase: number; speed: number }

const PREVIEW_EVENT = "garden:preview"
export const showPreview = (src: string | null) => window.dispatchEvent(new CustomEvent(PREVIEW_EVENT, { detail: src }))

export function Garden() {
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const thread = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [typing, setTyping] = useState(true)
  const [sound, setSoundState] = useState(true)
  const [place, setPlace] = useState<{ side: "left" | "right"; x: number; y: number; w: number; above?: boolean }>({ side: "right", x: 0, y: 0, w: 240 })
  const [preview, setPreviewSrc] = useState<string | null>(null)
  const [shown, setShown] = useState<string | null>(null) // last preview, kept while fading out
  const openRef = useRef(false)
  const previewRef = useRef(false)
  const pandaBox = useRef({ left: 0, top: 0, width: 0, height: 0 })
  const closeTimer = useRef(0)
  const id = useId()

  openRef.current = open
  previewRef.current = !!preview

  useEffect(() => setSoundState(soundOn()), [])

  // project rows tell the garden which site to hang on the sign
  useEffect(() => {
    const on = (e: Event) => {
      const src = (e as CustomEvent<string | null>).detail
      setPreviewSrc(src)
      if (src) setShown(src)
    }
    window.addEventListener(PREVIEW_EVENT, on)
    return () => window.removeEventListener(PREVIEW_EVENT, on)
  }, [])

  /* ── the scene ── */
  useEffect(() => {
    const c = canvas.current!
    const box = wrap.current!
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const low = document.createElement("canvas") // one pixel per cell
    const base = document.createElement("canvas") // static layers
    const lctx = low.getContext("2d")!
    const bctx = base.getContext("2d")!

    let S = 5
    let lw = 0
    let lh = 0
    let gy = 0 // first ground row
    let leaves: Leaf[] = []
    let stars: Star[] = []
    let flies: Fly[] = []

    let seed = 11
    const srand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    const rand = (a: number, b: number) => a + Math.random() * (b - a)
    const px = (ctx: CanvasRenderingContext2D, x: number, y: number, color: string, w = 1, h = 1) => {
      ctx.fillStyle = color
      ctx.fillRect(Math.round(x), Math.round(y), w, h)
    }

    const build = () => {
      const W = box.clientWidth
      const H = box.clientHeight
      S = Math.max(4, Math.min(9, Math.round(W / (W < 600 ? 72 : 62)))) // big chunky pixels, big panda
      lw = Math.ceil(W / S)
      lh = Math.ceil(H / S)
      gy = lh - Math.max(8, Math.round(lh * 0.2))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      c.width = Math.round(W * dpr)
      c.height = Math.round(H * dpr)
      low.width = base.width = lw
      low.height = base.height = lh
      seed = 11

      // sky, banded with an ordered dither so it reads as pixel art
      for (let y = 0; y < gy; y++) {
        const t = (y / gy) * (SKY.length - 1)
        const i = Math.floor(t)
        const f = t - i
        for (let x = 0; x < lw; x++) px(bctx, x, y, f > BAYER[y % 2][x % 2] ? SKY[Math.min(i + 1, SKY.length - 1)] : SKY[i])
      }

      // moon with a dithered glow
      const mx = Math.round(lw * 0.74)
      const my = Math.round(lh * 0.13)
      const r = Math.max(4, Math.round(lw * 0.045))
      for (let y = -r - 3; y <= r + 3; y++)
        for (let x = -r - 3; x <= r + 3; x++) {
          const d = Math.hypot(x, y)
          if (d <= r) px(bctx, mx + x, my + y, PAL.moon)
          else if (d <= r + 3 && (x + y) % 2 === 0) px(bctx, mx + x, my + y, PAL.glow)
        }
      px(bctx, mx - 1, my - 1, PAL.crater, 2, 1)
      px(bctx, mx + Math.round(r / 2), my + 1, PAL.crater)
      px(bctx, mx - Math.round(r / 2), my + Math.round(r / 2), PAL.crater)

      // two rows of hills
      const hill = (amp: number, base: number, f1: number, f2: number, color: string) => {
        for (let x = 0; x < lw; x++) {
          const h = Math.round(gy - base - amp * (Math.sin(x * f1 + 1.3) * 0.6 + Math.sin(x * f2) * 0.4))
          for (let y = h; y < gy; y++) px(bctx, x, y, color)
        }
      }
      hill(5, Math.round(lh * 0.16), 0.06, 0.021, PAL.hillFar)
      hill(3, Math.round(lh * 0.07), 0.09, 0.033, PAL.hillNear)

      // bamboo: a dim back row, then a few bright stalks framing the panda's lawn
      leaves = []
      const stalk = (x: number, w: number, front: boolean) => {
        const top = front ? Math.round(srand() * lh * 0.25) - 4 : Math.round(srand() * lh * 0.3)
        for (let y = Math.max(0, top); y < gy + 1; y++) {
          const node = (y - top) % 9 === 8
          for (let i = 0; i < w; i++) {
            const color = front ? (node ? PAL.node : i === 0 ? PAL.stalkHi : PAL.stalk) : node ? PAL.nodeBack : PAL.stalkBack
            px(bctx, x + i, y, color)
          }
          if (node && srand() < 0.75) {
            leaves.push({ x: srand() < 0.5 ? x - 1 : x + w, y, dir: 0, len: 3 + Math.round(srand() * 2), phase: srand() * 6, front })
            leaves[leaves.length - 1].dir = leaves[leaves.length - 1].x < x ? -1 : 1
          }
        }
      }
      // leave a clearing in the middle for the panda
      for (let x = 2; x < lw; x += 7 + Math.round(srand() * 7)) if (x < lw * 0.24 || x > lw * 0.72) stalk(x, 2, false)
      const fronts = [1, 5, lw - 8, lw - 4]
      fronts.forEach((x) => stalk(x, 2 + Math.round(srand()), true))

      // ground: grass edge, dithered soil, pebbles and stepping stones
      for (let y = gy; y < lh; y++) {
        const t = ((y - gy) / (lh - gy)) * (PAL.soil.length - 1)
        const i = Math.floor(t)
        for (let x = 0; x < lw; x++) {
          const color =
            y === gy ? PAL.grass : y === gy + 1 ? (BAYER[y % 2][x % 2] < 0.5 ? "#3a6332" : PAL.soil[0]) : t - i > BAYER[y % 2][x % 2] ? PAL.soil[Math.min(i + 1, 2)] : PAL.soil[i]
          px(bctx, x, y, color)
        }
      }
      for (let x = 0; x < lw; x++) {
        if (srand() < 0.35) px(bctx, x, gy - 1, srand() < 0.5 ? PAL.grass : PAL.grassHi)
        if (srand() < 0.08) px(bctx, x, gy - 2, PAL.grassHi)
        if (srand() < 0.05) px(bctx, x, gy + 2 + Math.round(srand() * (lh - gy - 3)), PAL.pebble)
      }
      for (let x = 8; x < lw - 6; x += 14 + Math.round(srand() * 8)) px(bctx, x, gy + 2, PAL.stone, 4, 1), px(bctx, x + 1, gy + 3, PAL.stone, 2, 1)

      // a few flowers and one small mushroom
      for (let i = 0; i < Math.max(3, Math.round(lw / 18)); i++) {
        const fx = Math.round(srand() * (lw - 4)) + 2
        const fc = FLOWERS[Math.floor(srand() * FLOWERS.length)]
        px(bctx, fx, gy - 1, PAL.grass)
        px(bctx, fx, gy - 2, PAL.grass)
        px(bctx, fx - 1, gy - 3, fc)
        px(bctx, fx + 1, gy - 3, fc)
        px(bctx, fx, gy - 4, fc)
        px(bctx, fx, gy - 3, "#f2d16b")
      }
      const mx2 = Math.round(lw * 0.86)
      px(bctx, mx2, gy - 2, "#e9e6d8", 2, 2)
      px(bctx, mx2 - 1, gy - 4, "#d9644a", 4, 2)
      px(bctx, mx2 + 1, gy - 4, "#f2efe6")

      stars = Array.from({ length: Math.round((lw * gy) / 260) }, () => ({
        x: Math.round(srand() * lw),
        y: Math.round(srand() * gy * 0.55),
        phase: srand() * 6,
      })).filter((s) => Math.hypot(s.x - mx, s.y - my) > r + 4)

      flies = Array.from({ length: Math.max(5, Math.round(lw / 14)) }, () => ({
        x: srand() * lw,
        y: gy - 4 - srand() * gy * 0.45,
        ax: 2 + srand() * 5,
        ay: 1 + srand() * 3,
        phase: srand() * 6,
        speed: 0.3 + srand() * 0.5,
      }))

      x = Math.max(2, Math.min(lw - 22, x || Math.round(lw * 0.35)))
      target = x
    }

    /* panda state, in cells */
    const SW = 20
    let x = 0
    let dir = 1
    let mode: Mode = "sit"
    let timer = 2
    let target = 0
    let step = 0
    let sticks: Stick[] = []
    let eating: Stick | null = null
    let spawnIn = 4
    let blinkAt = performance.now() + 2000
    let zs: { x: number; y: number; t: number }[] = []
    let zIn = 0

    const ro = new ResizeObserver(build)
    ro.observe(box)
    build()
    sticks = [{ x: Math.round(lw * 0.62), len: 7 }]

    const clampX = (v: number) => Math.max(2, Math.min(lw - SW - 2, v))
    const stickCenter = (s: Stick) => s.x + s.len / 2
    const nearest = () =>
      sticks.reduce<Stick | null>(
        (b, s) => (!b || Math.abs(stickCenter(s) - (x + SW / 2)) < Math.abs(stickCenter(b) - (x + SW / 2)) ? s : b),
        null,
      )

    const decide = () => {
      const s = nearest()
      const r = Math.random()
      if (s && r < 0.55) {
        target = clampX(Math.round(stickCenter(s) - SW / 2))
        mode = "walk"
      } else if (r < 0.7) {
        mode = "sleep"
        timer = rand(7, 12)
      } else if (r < 0.85) {
        mode = "sit"
        timer = rand(2, 4)
      } else {
        target = clampX(rand(0, lw))
        mode = "walk"
      }
    }

    const arrive = () => {
      const s = nearest()
      if (s && Math.abs(stickCenter(s) - (x + SW / 2)) < SW / 2) {
        if (Math.random() < 0.65) {
          mode = "eat"
          eating = s
          timer = rand(3, 5)
        } else {
          mode = "sniff" // not hungry, leaves it on the ground
          timer = 1.1
          sfx.sniff()
        }
      } else {
        mode = "sit"
        timer = rand(1.5, 3)
      }
    }

    const sprite = (rows: string[], flip: boolean) => {
      const w = rows[0].length
      const ox = Math.round(x + (SW - w) / 2)
      const top = gy + 1 - rows.length
      rows.forEach((row, ry) => {
        for (let gx = 0; gx < w; gx++) {
          const ch = row[gx]
          if (ch !== ".") px(lctx, ox + (flip ? w - 1 - gx : gx), top + ry, FUR[ch])
        }
      })
      pandaBox.current = { left: ox * S, top: top * S, width: w * S, height: rows.length * S }
    }

    let lastT = performance.now()
    let raf = 0
    let visible = true

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible) {
        lastT = now
        return
      }
      const dt = Math.min(0.1, (now - lastT) / 1000)
      lastT = now
      const t = now / 1000
      const held = openRef.current || previewRef.current // he sits and watches while you look at things

      if (!reduce && !held) {
        spawnIn -= dt
        if (spawnIn <= 0) {
          spawnIn = rand(6, 12)
          if (sticks.length < 2) {
            const len = Math.round(rand(6, 9))
            let sx = Math.round(rand(3, lw - len - 3))
            if (Math.abs(sx - x) < SW) sx = Math.max(3, Math.min(lw - len - 3, sx + (sx > x ? SW : -SW)))
            sticks.push({ x: sx, len })
          }
        }
        if (mode === "walk") {
          const d = target - x
          dir = d >= 0 ? 1 : -1
          const v = 4 * dt
          if (Math.abs(d) <= v) {
            x = target
            arrive()
          } else x += v * dir
          step += dt
        } else {
          timer -= dt
          if (mode === "eat" && eating) {
            const before = Math.ceil(eating.len)
            eating.len -= dt * 1.6
            if (Math.ceil(eating.len) < before) sfx.munch()
            if (eating.len <= 0) {
              sticks = sticks.filter((s) => s !== eating)
              eating = null
              mode = "sit"
              timer = rand(2, 3)
            } else if (timer <= 0) {
              eating = null // full, leaves the rest
              mode = "sit"
              timer = rand(1, 2)
            }
          } else if (timer <= 0) decide()
        }
      }

      // draw
      lctx.drawImage(base, 0, 0)
      stars.forEach((s) => {
        const b = reduce ? 0.6 : 0.35 + 0.65 * Math.max(0, Math.sin(t * 1.3 + s.phase))
        lctx.globalAlpha = b
        px(lctx, s.x, s.y, "#e9e6d8")
      })
      lctx.globalAlpha = 1
      leaves.forEach((l) => {
        const sway = reduce ? 0 : Math.round(Math.sin(t * 1.1 + l.phase) * 0.7)
        for (let i = 0; i < l.len; i++) {
          const color = l.front ? (i === l.len - 1 ? PAL.leafHi : PAL.leaf) : PAL.leafBack
          px(lctx, l.x + l.dir * i, l.y - Math.floor(i / 2) + (i > 1 ? sway : 0), color)
        }
      })
      sticks.forEach((s) => {
        if (s === eating) return
        for (let i = 0; i < s.len; i++) px(lctx, s.x + i, gy, i % 4 === 3 ? PAL.stickNode : PAL.stick)
        px(lctx, s.x + s.len, gy - 1, PAL.stickLeaf)
      })

      const blinking = now > blinkAt
      if (now > blinkAt + 140) blinkAt = now + rand(2000, 5000)
      let rows: string[]
      let flip = false
      if (held || reduce || mode === "sit") rows = blinking ? BLINK : SIT
      else if (mode === "sleep") rows = SLEEP
      else if (mode === "eat") rows = Math.floor(now / 200) % 2 ? EAT_A : EAT_B
      else if (mode === "sniff") {
        rows = SNIFF
        flip = dir < 0
      } else {
        rows = Math.floor(step * 5) % 2 ? WALK_A : WALK_B
        flip = dir < 0
      }
      sprite(rows, flip)

      if (mode === "eat" && eating && !held) {
        const ox = Math.round(x + 2)
        const top = gy + 1 - SIT.length
        const h = Math.max(1, Math.min(8, Math.ceil(eating.len)))
        for (let i = 0; i < h; i++) px(lctx, ox + 7, top + 12 - i, i % 4 === 3 ? PAL.stickNode : PAL.stick, 2, 1)
        px(lctx, ox + 9, top + 12 - h, PAL.stickLeaf, 2, 1)
      }

      // sleepy Z's drift up and fade
      if (mode === "sleep" && !held && !reduce) {
        zIn -= dt
        if (zIn <= 0) {
          zIn = 1.4
          zs.push({ x: x + 14, y: gy - 16, t: 0 })
        }
      }
      zs = zs.filter((z) => (z.t += dt) < 2.6)
      zs.forEach((z) => {
        lctx.globalAlpha = Math.max(0, 1 - z.t / 2.6)
        ZZZ.forEach((r, zy) => [...r].forEach((ch, zx) => ch === "#" && px(lctx, z.x + zx + Math.round(z.t * 2), z.y + zy - Math.round(z.t * 4), "#e9e6d8")))
      })
      lctx.globalAlpha = 1

      // fireflies
      flies.forEach((f) => {
        const fx = f.x + Math.sin(t * f.speed + f.phase) * f.ax
        const fy = f.y + Math.cos(t * f.speed * 1.3 + f.phase) * f.ay
        const b = reduce ? 0.7 : 0.25 + 0.75 * Math.max(0, Math.sin(t * 2 + f.phase * 3))
        lctx.globalAlpha = b * 0.35
        px(lctx, fx - 1, fy, PAL.flyGlow)
        px(lctx, fx + 1, fy, PAL.flyGlow)
        px(lctx, fx, fy - 1, PAL.flyGlow)
        px(lctx, fx, fy + 1, PAL.flyGlow)
        lctx.globalAlpha = b
        px(lctx, fx, fy, PAL.fly)
      })
      lctx.globalAlpha = 1

      const ctx = c.getContext("2d")!
      ctx.imageSmoothingEnabled = false
      const k = c.width / (box.clientWidth || 1)
      ctx.drawImage(low, 0, 0, lw, lh, 0, 0, lw * S * k, lh * S * k)

      const p = pandaBox.current
      const b = btn.current!
      b.style.translate = `${p.left}px ${p.top}px`
      b.style.width = `${p.width}px`
      b.style.height = `${p.height}px`
    }
    raf = requestAnimationFrame(frame)

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(box)
    const onVis = () => (visible = document.visibilityState === "visible")
    document.addEventListener("visibilitychange", onVis)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener("visibilitychange", onVis)
    }
  }, [])

  /* ── the panda texts you his links ── */
  const position = useCallback(() => {
    // bubbles go beside the panda on whichever side has room; on narrow screens, just above him
    const W = wrap.current!.clientWidth
    const p = pandaBox.current
    const roomRight = W - (p.left + p.width) - 18
    const roomLeft = p.left - 18
    const room = Math.max(roomLeft, roomRight)
    if (room >= 190) {
      const side = roomRight >= roomLeft ? "right" : "left"
      const w = Math.min(250, room)
      const x = side === "right" ? p.left + p.width + 10 : p.left - 10 - w
      setPlace({ side, x: Math.max(8, Math.min(W - w - 8, x)), y: Math.max(12, p.top - 24), w })
    } else {
      const w = Math.min(250, W - 24)
      const x = Math.max(8, Math.min(W - w - 8, p.left + p.width / 2 - w / 2))
      setPlace({ side: "left", x, y: Math.max(8, p.top - 150), w, above: true })
    }
  }, [])

  // once the messages render, keep the whole thread inside the garden
  useLayoutEffect(() => {
    if (!open || !thread.current || !wrap.current) return
    const H = wrap.current.clientHeight
    const h = thread.current.offsetHeight
    // "above" threads sit right over his head; side threads just stay inside the garden
    const y = place.above ? Math.max(8, pandaBox.current.top - h - 10) : Math.max(8, Math.min(place.y, H - h - 8))
    if (y !== place.y) setPlace((pl) => ({ ...pl, y }))
  }, [open, typing, place.y, place.above])

  const show = useCallback(() => {
    window.clearTimeout(closeTimer.current)
    if (openRef.current) return
    openRef.current = true // freeze the panda before measuring
    requestAnimationFrame(() => {
      position()
      setTyping(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setOpen(true)
      sfx.open()
    })
  }, [position])

  useEffect(() => {
    if (!open || !typing) return
    const t = window.setTimeout(() => {
      setTyping(false)
      sfx.receive()
    }, 650)
    return () => window.clearTimeout(t)
  }, [open, typing])

  const hide = useCallback((now = false) => {
    window.clearTimeout(closeTimer.current)
    const go = () => {
      if (!openRef.current) return
      openRef.current = false
      setOpen(false)
      setPinned(false)
      sfx.close()
    }
    if (now) go()
    else closeTimer.current = window.setTimeout(go, 220)
  }, [])

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (!thread.current?.contains(t) && !btn.current?.contains(t)) hide(true)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        hide(true)
        btn.current?.focus()
      }
    }
    document.addEventListener("pointerdown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [open, hide])

  const mouseOnly = (fn: () => void) => (e: React.PointerEvent) => e.pointerType === "mouse" && fn()

  return (
    <div className="garden" ref={wrap}>
      <canvas ref={canvas} aria-hidden="true" />

      {/* a little wooden sign shows the site of whatever project you're hovering */}
      <div className={`sign${preview ? " on" : ""}`} aria-hidden="true">
        {shown && <img src={shown} alt="" width={400} height={250} />}
      </div>

      <button
        ref={btn}
        type="button"
        className="panda-hit"
        aria-label="Panda. Shows Aryan's links"
        aria-expanded={open}
        aria-controls={id}
        onPointerEnter={mouseOnly(show)}
        onPointerLeave={mouseOnly(() => !pinned && hide())}
        onClick={() => {
          unlock()
          if (open && pinned) hide(true)
          else {
            setPinned(true)
            show()
          }
        }}
      />

      <div
        ref={thread}
        id={id}
        className={`thread ${place.side}`}
        style={{ left: place.x, top: place.y, width: place.w }}
        onPointerEnter={mouseOnly(show)}
        onPointerLeave={mouseOnly(() => !pinned && hide())}
        hidden={!open}
        role="group"
        aria-label="Aryan's links"
      >
        {typing ? (
          <div className="msg typing tail" aria-label="typing">
            <i />
            <i />
            <i />
          </div>
        ) : (
          <>
            <p className="msg">hey, I&apos;m aryan&apos;s panda</p>
            <p className="msg">
              find him on{" "}
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>{" "}
              or{" "}
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </p>
            <p className="msg tail">
              or just <a href={`mailto:${profile.email}`}>email him</a>
            </p>
            <button
              type="button"
              className="receipt"
              aria-pressed={sound}
              onClick={() => {
                unlock()
                setSound(!sound)
                setSoundState(!sound)
              }}
            >
              Sound {sound ? "on" : "off"}
            </button>
          </>
        )}
      </div>

      <p className="garden-hint" aria-hidden="true">
        psst, say hi to the panda
      </p>
    </div>
  )
}
