"use client"

import { useEffect, useRef } from "react"

// Dot-matrix backdrop: a fixed 6px grid, dot density follows a soft noise field,
// heavier toward the edges so the text column stays calm.
const COLORS = ["#89d16f", "#5f9a4d", "#f2f0e7", "#797d76"] // bamboo greens + panda white

export function Dots() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    let drawnWidth = 0

    const draw = () => {
      const w = window.innerWidth
      // Mobile browsers resize on every URL-bar show/hide; only redraw when the width really changes.
      if (w === drawnWidth) return
      drawnWidth = w
      // Cover the tallest the viewport can get, so the collapsing URL bar never reveals a gap.
      const h = Math.max(window.innerHeight, window.screen.height)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.height = `${h}px`
      const ctx = canvas.getContext("2d")!
      ctx.scale(dpr, dpr)
      // calmer center on wide screens; on phones the text spans the width, so keep it quiet everywhere
      const narrow = w < 600
      let seed = 7
      const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
      const step = 6
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const noise = (Math.sin(x * 0.011) + Math.sin(y * 0.017 + x * 0.004) + Math.sin((x + y) * 0.007)) / 3
          const edge = narrow ? 0.35 : Math.min(1, Math.abs(x / w - 0.42) * 2.2)
          const p = 0.1 + 0.32 * edge + 0.18 * noise
          if (rand() < p) {
            ctx.fillStyle = COLORS[Math.floor(rand() * COLORS.length)]
            ctx.globalAlpha = (narrow ? 0.06 : 0.08) + rand() * (narrow ? 0.16 : 0.22)
            ctx.fillRect(x, y, 1.5, 1.5)
          }
        }
      }
      canvas.classList.add("ready")
    }

    draw()
    window.addEventListener("resize", draw)
    return () => window.removeEventListener("resize", draw)
  }, [])

  return <canvas ref={ref} className="dots" aria-hidden="true" />
}
