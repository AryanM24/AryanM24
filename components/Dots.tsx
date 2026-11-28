"use client"

import { useEffect, useRef } from "react"

// Dot-matrix backdrop: a fixed 6px grid, dot density follows a soft noise field,
// heavier toward the edges so the text column stays calm.
const COLORS = ["#ff6b2c", "#f3efe8", "#f3efe8", "#8a847b"] // launch orange + paper

export function Dots() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const draw = () => {
      const dpr = window.devicePixelRatio || 1
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      const ctx = canvas.getContext("2d")!
      ctx.scale(dpr, dpr)
      let seed = 7
      const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
      const step = 6
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const noise = (Math.sin(x * 0.011) + Math.sin(y * 0.017 + x * 0.004) + Math.sin((x + y) * 0.007)) / 3
          const edge = Math.min(1, Math.abs(x / w - 0.42) * 2.2) // calmer behind the text column
          const p = 0.1 + 0.32 * edge + 0.18 * noise
          if (rand() < p) {
            ctx.fillStyle = COLORS[Math.floor(rand() * COLORS.length)]
            ctx.globalAlpha = 0.08 + rand() * 0.22
            ctx.fillRect(x, y, 1.5, 1.5)
          }
        }
      }
    }
    draw()
    window.addEventListener("resize", draw)
    return () => window.removeEventListener("resize", draw)
  }, [])

  return <canvas ref={ref} className="dots" aria-hidden="true" />
}
