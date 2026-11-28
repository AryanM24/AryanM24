"use client"

import { useCallback, useEffect, useId, useRef, useState } from "react"
import { profile } from "@/lib/data"
import { sfx, soundOn, setSound, unlock } from "@/lib/sound"

/* ── sprites ──
   K dark fur, W white fur, e eye shine, n nose, m open mouth.
   Walk/sniff are side views facing right; sit/eat face the viewer. */

const WALK_A = [
  "...........KK...KK..",
  "...........KKWWWKK..",
  "..........WWWWWWWWW.",
  "..........WWWWWKKWWW",
  "..........WWWWKeKWWW",
  "..........WWWWWKKWWn",
  "..WWWWWWWKKWWWWWWW..",
  ".WWWWWWWWKKKWWWWW...",
  "WWWWWWWWWKKKK.......",
  ".WWWWWWWWKKKK.......",
  ".KKKWWWWKKKK........",
  ".KKK....KKK.........",
  ".KKK....KKK.........",
]
const WALK_B = [...WALK_A.slice(0, 11), "..KKK..KKK..........", "..KK....KK.........."]
// head dipped a row to sniff the bamboo
const SNIFF = WALK_A.map((r, y) => (y === 0 ? r.slice(0, 10) + ".........." : r.slice(0, 10) + WALK_A[y - 1].slice(10)))

const SIT = [
  "..KKK......KKK..",
  ".KKKKK....KKKKK.",
  ".KKKWWWWWWWWKKK.",
  "..KWWWWWWWWWWK..",
  ".WWWWWWWWWWWWWW.",
  ".WWKKKWWWWKKKWW.",
  "WWKKeKWWWWKeKKWW",
  "WWKKKWWWWWWKKKWW",
  ".WWWWWWnnWWWWWW.",
  "..WWWWWWWWWWWW..",
  "...KKKKKKKKKK...",
  "..KKKWWWWWWKKK..",
  ".KKKWWWWWWWWKKK.",
  ".KKWWWWWWWWWWKK.",
  "..WWWWWWWWWWWW..",
  ".KKKKWWWWWWKKKK.",
  ".KKKK......KKKK.",
]
const BLINK = SIT.map((r, y) => (y === 6 ? "WWKKKKWWWWKKKKWW" : r))
// paws meet in the middle to hold the bamboo; mouth opens and closes to chew
const EAT_A = SIT.map((r, y) => (y === 11 ? "..KWWWKKKKWWWK.." : y === 12 ? ".KWWWWKKKKWWWWK." : r))
const EAT_B = EAT_A.map((r, y) => (y === 9 ? "..WWWWWmmWWWWW.." : r))

const COLORS: Record<string, string> = { K: "#3d3f3b", W: "#f2efe6", e: "#f2efe6", n: "#141713", m: "#141713" }
const BAMBOO = { stalk: "#86c46e", node: "#4f8442", leaf: "#b4e09c" }

const PX = 3 // css px per sprite pixel
const SW = 60 // the panda's box: widest sprite (walk, 20 cells)
const H = 54 // canvas height in css px; taller than its layout box so it stands above the text

type Mode = "walk" | "sit" | "eat" | "sniff"
type Stick = { x: number; len: number }

export function Panda() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const bubble = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [sound, setSoundState] = useState(true)
  const [bubbleX, setBubbleX] = useState(0)
  const openRef = useRef(false)
  const closeTimer = useRef<number>(0)
  const id = useId()

  openRef.current = open

  /* ── the panda's little life ── */
  useEffect(() => {
    const c = canvas.current!
    const box = wrap.current!
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let W = box.clientWidth
    const resize = () => {
      W = box.clientWidth
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      c.width = W * dpr
      c.height = H * dpr
      c.style.width = `${W}px`
      const ctx = c.getContext("2d")!
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = false
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(box)

    const rand = (a: number, b: number) => a + Math.random() * (b - a)
    const clampX = (v: number) => Math.max(0, Math.min(W - SW, v))

    let x = clampX(W * 0.25)
    let dir = 1
    let mode: Mode = "sit"
    let timer = 1.5 // seconds left in the current mode
    let target = x
    let step = 0
    let sticks: Stick[] = [{ x: clampX(W * 0.7), len: 7 }]
    let eating: Stick | null = null
    let spawnIn = rand(6, 10)
    let blinkAt = performance.now() + rand(1500, 4000)
    let lastT = performance.now()
    let raf = 0
    let visible = true

    const stickCenter = (s: Stick) => s.x + (s.len * PX) / 2
    const nearest = () =>
      sticks.reduce<Stick | null>((best, s) => (!best || Math.abs(stickCenter(s) - x) < Math.abs(stickCenter(best) - x) ? s : best), null)

    const decide = () => {
      const s = nearest()
      if (s && Math.random() < 0.7) {
        target = clampX(stickCenter(s) - SW / 2) // walk over to the bamboo
        mode = "walk"
      } else if (Math.random() < 0.4) {
        mode = "sit"
        timer = rand(2, 4.5)
      } else {
        target = rand(0, Math.max(0, W - SW))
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
          mode = "sniff" // not hungry; leaves it on the ground
          timer = 1
          sfx.sniff()
        }
      } else {
        mode = "sit"
        timer = rand(1.5, 3.5)
      }
    }

    const drawSprite = (ctx: CanvasRenderingContext2D, rows: string[], flip: boolean) => {
      const w = rows[0].length
      const ox = Math.round(x + (SW - w * PX) / 2)
      const top = H - rows.length * PX
      rows.forEach((row, y) => {
        for (let gx = 0; gx < w; gx++) {
          const ch = row[gx]
          if (ch === ".") continue
          ctx.fillStyle = COLORS[ch]
          ctx.fillRect(ox + (flip ? w - 1 - gx : gx) * PX, top + y * PX, PX, PX)
        }
      })
    }

    // bamboo lying on the ground: stalk with darker nodes and a leaf at the tip
    const drawStick = (ctx: CanvasRenderingContext2D, s: Stick) => {
      const n = Math.round(s.len)
      const sx = Math.round(s.x)
      for (let i = 0; i < n; i++) {
        ctx.fillStyle = i % 4 === 3 ? BAMBOO.node : BAMBOO.stalk
        ctx.fillRect(sx + i * PX, H - PX * 2, PX, PX * 2)
      }
      ctx.fillStyle = BAMBOO.leaf
      ctx.fillRect(sx + n * PX, H - PX * 3, PX * 2, PX)
    }

    // bamboo held upright between the paws, shrinking as it's eaten
    const drawHeld = (ctx: CanvasRenderingContext2D, s: Stick) => {
      const ox = Math.round(x + (SW - 16 * PX) / 2)
      const top = H - SIT.length * PX
      const h = Math.max(1, Math.min(8, Math.ceil(s.len)))
      for (let i = 0; i < h; i++) {
        ctx.fillStyle = i % 4 === 3 ? BAMBOO.node : BAMBOO.stalk
        ctx.fillRect(ox + 7 * PX, top + (12 - i) * PX, PX * 2, PX)
      }
      ctx.fillStyle = BAMBOO.leaf
      ctx.fillRect(ox + 9 * PX, top + (12 - h) * PX, PX * 2, PX)
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible) {
        lastT = now
        return
      }
      const dt = Math.min(0.1, (now - lastT) / 1000)
      lastT = now
      const held = openRef.current // freezes and looks at you while the bubble is open
      const ctx = c.getContext("2d")!

      if (!reduce && !held) {
        spawnIn -= dt
        if (spawnIn <= 0) {
          spawnIn = rand(6, 12)
          if (sticks.length < 2 && W > SW * 1.6) {
            const len = Math.round(rand(6, 10))
            let sx = rand(0, W - (len + 2) * PX)
            if (Math.abs(sx - x) < SW) sx = Math.max(0, Math.min(W - (len + 2) * PX, sx + (sx > x ? SW : -SW)))
            sticks.push({ x: sx, len })
          }
        }

        if (mode === "walk") {
          const d = target - x
          dir = d >= 0 ? 1 : -1
          const v = 20 * dt
          if (Math.abs(d) <= v) {
            x = target
            arrive()
          } else x += v * dir
          step += dt
        } else {
          timer -= dt
          if (mode === "eat" && eating) {
            const before = Math.ceil(eating.len)
            eating.len -= dt * 1.8
            if (Math.ceil(eating.len) < before) sfx.munch()
            if (eating.len <= 0) {
              sticks = sticks.filter((s) => s !== eating)
              eating = null
              mode = "sit"
              timer = rand(2, 3.5)
            } else if (timer <= 0) {
              // full: drops the rest and wanders off
              eating = null
              mode = "sit"
              timer = rand(1, 2)
            }
          } else if (timer <= 0) decide()
        }
      }

      ctx.clearRect(0, 0, W, H)
      sticks.forEach((s) => s !== eating && drawStick(ctx, s))

      const blinking = now > blinkAt
      if (now > blinkAt + 140) blinkAt = now + rand(2000, 5000)
      let rows: string[]
      let flip = false
      if (held || reduce || mode === "sit") rows = blinking ? BLINK : SIT
      else if (mode === "eat") rows = Math.floor(now / 200) % 2 ? EAT_A : EAT_B
      else if (mode === "sniff") {
        rows = SNIFF
        flip = dir < 0
      } else {
        rows = Math.floor(step * 6) % 2 ? WALK_A : WALK_B
        flip = dir < 0
      }
      drawSprite(ctx, rows, flip)
      if (mode === "eat" && eating && !held) drawHeld(ctx, eating)

      // the button follows the panda so hover and tap land on it
      btn.current!.style.translate = `${Math.round(x)}px 0`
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

  useEffect(() => setSoundState(soundOn()), [])

  /* ── links, as a little iMessage thread from the panda ── */
  const [typing, setTyping] = useState(true)

  const place = useCallback(() => {
    // keep the thread on screen, starting under the panda when there's room
    const b = btn.current!.getBoundingClientRect()
    const w = wrap.current!.getBoundingClientRect()
    const tw = Math.min(280, window.innerWidth - 24)
    const left = Math.max(12, Math.min(window.innerWidth - tw - 12, b.left + 8))
    setBubbleX(left - w.left)
  }, [])

  const show = useCallback(() => {
    window.clearTimeout(closeTimer.current)
    if (openRef.current) return
    place()
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setTyping(!reduce)
    setOpen(true)
    sfx.open()
  }, [place])

  // the panda "types" for a beat, then the messages land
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
      setOpen(false)
      setPinned(false)
      sfx.close()
    }
    if (now) go()
    else closeTimer.current = window.setTimeout(go, 220) // time to move the mouse into the thread
  }, [])

  // close on outside tap and Escape
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (!bubble.current?.contains(t) && !btn.current?.contains(t)) hide(true)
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
  const handle = profile.links.github.replace("https://", "")
  const linkedin = profile.links.linkedin.replace("https://www.", "").replace(/\/$/, "")

  return (
    <div className="panda" ref={wrap}>
      <canvas ref={canvas} height={H} aria-hidden="true" />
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
        ref={bubble}
        id={id}
        className="thread"
        style={{ left: bubbleX }}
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
            <p className="msg">you can find him here</p>
            <a className="msg link" href={profile.links.github} target="_blank" rel="noopener noreferrer">
              {handle}
            </a>
            <a className="msg link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              {linkedin}
            </a>
            <a className="msg link tail" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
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
    </div>
  )
}
