import { useEffect, useState } from "react"
import { MoonIcon, SunIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { gsap } from "@/lib/gsap"

function current(): "light" | "dark" {
  return document.documentElement.classList.contains("dark") ? "dark" : "light"
}

export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<"light" | "dark">(() => (typeof document === "undefined" ? "light" : current()))

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    try {
      localStorage.setItem("menions-theme", theme)
    } catch {
      /* private mode: the choice just isn't remembered */
    }
  }, [theme])

  return (
    <Button
      variant="ghost"
      size="icon"
      className={className}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      onClick={(e) => {
        gsap.fromTo(e.currentTarget.querySelector("svg"), { rotate: -90, scale: 0.6 }, { rotate: 0, scale: 1, duration: 0.5, ease: "back.out(2)" })
        setTheme((t) => (t === "dark" ? "light" : "dark"))
      }}
    >
      {theme === "dark" ? <SunIcon className="size-5" /> : <MoonIcon className="size-5" />}
    </Button>
  )
}
