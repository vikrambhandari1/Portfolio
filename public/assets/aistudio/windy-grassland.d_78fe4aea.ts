export type GrasslandTheme = 'auto' | 'light' | 'dark'

export interface GrasslandOptions {
  /** `auto` (the default) follows <html class="dark">, <html data-theme="...">, or the device. */
  theme?: GrasslandTheme
  /** How hard it blows: 1 as in the recording, 0 for still air. */
  wind?: number
}

export interface Grassland {
  setTheme(theme: GrasslandTheme): void
  /** Draws one moment, in seconds: for stills and tests. */
  showAt(seconds: number): void
  destroy(): void
}

/** Fills `host` with the scene, behind whatever else is in it. */
export function mountWindyGrassland(host: HTMLElement, options?: GrasslandOptions): Grassland
