import { useEffect, useRef } from 'react'
import { mountWindyGrassland, type Grassland, type GrasslandTheme } from './windy-grassland.js'

/**
 * The grassland as a footer's background. Put it first inside a footer that is
 * `relative isolate overflow-hidden`; what follows it is drawn on top.
 */
export function WindyGrassland({ theme = 'auto', wind = 1 }: { theme?: GrasslandTheme; wind?: number }) {
  const host = useRef<HTMLDivElement>(null)
  const scene = useRef<Grassland | null>(null)
  const latest = useRef(theme)

  useEffect(() => {
    if (!host.current) return
    const made = mountWindyGrassland(host.current, { theme: latest.current, wind })
    scene.current = made
    return () => {
      scene.current = null
      made.destroy()
    }
  }, [wind])

  useEffect(() => {
    latest.current = theme
    scene.current?.setTheme(theme)
  }, [theme])

  return <div ref={host} aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: -1 }} />
}
