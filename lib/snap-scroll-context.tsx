"use client"

import { createContext, useContext, useEffect, useRef, useState, type ReactNode, useCallback } from "react"

interface SnapScrollContextType {
  currentStage: number
  goToStage: (n: number) => void
}

const SnapScrollContext = createContext<SnapScrollContextType>({
  currentStage: 0,
  goToStage: () => {},
})

export function useSnapScroll() {
  return useContext(SnapScrollContext)
}

interface SnapScrollProviderProps {
  children: ReactNode
  stageCount?: number
  locked?: boolean
}

/**
 * Natural-scroll stage tracker (snap scrolling removed).
 *
 * Scrolling is never hijacked: wheel, touch, and keyboard input drive the
 * native scroll so GSAP ScrollTrigger scrubbing stays smooth and the page
 * never fights the user. This provider only observes the scroll position
 * (passive listener, rAF-throttled) to derive the current stage for
 * stage-based theming such as the gradient crossfade and logo color.
 *
 * While `locked` is true (the opening camera move), scrolling is paused
 * via `overflow: hidden` instead of intercepting input events.
 */
export function SnapScrollProvider({ children, stageCount = 3, locked = false }: SnapScrollProviderProps) {
  const [currentStage, setCurrentStage] = useState(0)
  const stageRef = useRef(0)

  // Programmatic navigation uses the browser's native smooth scrolling -
  // it is interruptible by the user and never blocks input
  const goToStage = useCallback(
    (n: number) => {
      const clamped = Math.max(0, Math.min(stageCount - 1, n))
      const docH = document.documentElement.scrollHeight - window.innerHeight
      if (docH <= 0) return
      window.scrollTo({ top: (clamped / (stageCount - 1)) * docH, behavior: "smooth" })
    },
    [stageCount],
  )

  // Pause native scrolling while locked, without event interception
  useEffect(() => {
    if (!locked) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previous
    }
  }, [locked])

  useEffect(() => {
    let ticking = false

    const syncStage = () => {
      ticking = false
      const docH = document.documentElement.scrollHeight - window.innerHeight
      if (docH <= 0) return
      const progress = window.scrollY / docH
      const snapped = Math.round(progress * (stageCount - 1))
      if (snapped !== stageRef.current) {
        stageRef.current = snapped
        setCurrentStage(snapped)
      }
    }

    // rAF-throttled so fast scrolling triggers at most one state check per frame
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(syncStage)
    }

    syncStage()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [stageCount])

  return (
    <SnapScrollContext.Provider value={{ currentStage, goToStage }}>
      {children}
    </SnapScrollContext.Provider>
  )
}
