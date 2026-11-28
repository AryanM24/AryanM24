"use client"

import { useEffect } from "react"
import { sfx, unlock } from "@/lib/sound"

// Site-wide click sounds. Unlocks audio on the first gesture, then ticks on every link and button.
export function SoundFx() {
  useEffect(() => {
    const onGesture = () => unlock()
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest("a, button")
      if (el && !el.classList.contains("panda-hit")) sfx.click() // the panda has its own sounds
    }
    document.addEventListener("pointerdown", onGesture, { passive: true })
    document.addEventListener("keydown", onGesture)
    document.addEventListener("click", onClick)
    return () => {
      document.removeEventListener("pointerdown", onGesture)
      document.removeEventListener("keydown", onGesture)
      document.removeEventListener("click", onClick)
    }
  }, [])
  return null
}
