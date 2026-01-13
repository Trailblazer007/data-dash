import { useEffect, useSyncExternalStore } from "react"

function subscribe() {
  return () => {}
}

function getSnapshot() {
  if (typeof window === "undefined") return "light"
  return localStorage.getItem("theme") || "light"
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => "light")

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    localStorage.setItem("theme", theme)
  }, [theme])

  const setTheme = (value: "light" | "dark") => {
    localStorage.setItem("theme", value)
    window.dispatchEvent(new Event("storage"))
  }

  return { theme, setTheme }
}


