import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { App } from "./App"
import { inTauri } from "./lib/api"
import "./styles.css"

// Inside the window the system's glass (Mica) shows through; elsewhere, a solid ground.
if (inTauri && navigator.userAgent.includes("Windows")) document.body.classList.add("has-glass")
// WebView2 moves the window from `-webkit-app-region: drag` by itself; WebKitGTK (Linux) ignores
// it, so there the `drag` areas start the move themselves, and a double click maximises.
if (inTauri && !navigator.userAgent.includes("Windows")) {
  const dragArea = (target: EventTarget | null) => {
    const el = target as HTMLElement | null
    return !!el?.closest?.(".drag") && !el.closest('.no-drag, [class*="app-region:no-drag"], button, a, input, textarea, select, [role=button]')
  }
  const win = async () => (await import("@tauri-apps/api/window")).getCurrentWindow()
  document.addEventListener("mousedown", (e) => {
    if (e.button !== 0 || !dragArea(e.target)) return
    e.preventDefault()
    void win().then((w) => (e.detail === 2 ? w.toggleMaximize() : w.startDragging()))
  })
}
document.addEventListener("contextmenu", (e) => {
  if (!(e.target as HTMLElement).closest("input, textarea, [data-selectable]")) e.preventDefault()
})

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
