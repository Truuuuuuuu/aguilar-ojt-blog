import { useSyncExternalStore } from "react"

// The theme provider puts "dark" or "light" on <html> (resolving "system"
// itself), so watch that class: it is the theme actually on screen.
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  })
  return () => observer.disconnect()
}

const getSnapshot = () => document.documentElement.classList.contains("dark")

/** True while the page is showing the dark theme. */
export function useIsDark(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
