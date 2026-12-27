// Renders a story in a preview card and then runs the story's own play()
// against it, as Storybook does. Without this, overlay cards show only their
// closed trigger. storybook/test is stubbed in previews, so `canvas` and
// `userEvent` here cover just what the stories use.
import * as React from "react"

const frame = () => new Promise((r) => requestAnimationFrame(() => r(null)))

function pointer(el: HTMLElement, type: string, init: PointerEventInit = {}) {
  const { left, top, width, height } = el.getBoundingClientRect()
  const shared = {
    bubbles: true, cancelable: true, composed: true, view: window, button: 0,
    clientX: left + width / 2, clientY: top + height / 2, detail: 1, ...init,
  }
  el.dispatchEvent(
    type.startsWith("pointer")
      ? new PointerEvent(type, { ...shared, pointerId: 1, pointerType: "mouse", isPrimary: true, width: 1, height: 1, pressure: 0.5 })
      : new MouseEvent(type, shared)
  )
}

const userEvent = {
  async click(el: HTMLElement) {
    pointer(el, "pointerdown", { buttons: 1 })
    pointer(el, "mousedown", { buttons: 1 })
    el.closest<HTMLElement>("button,input,textarea,[tabindex]")?.focus({ preventScroll: true })
    pointer(el, "pointerup")
    pointer(el, "mouseup")
    pointer(el, "click")
    await frame()
  },
  async type(el: HTMLInputElement, text: string) {
    await userEvent.click(el)
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!
    for (const char of text) {
      set.call(el, el.value + char)
      el.dispatchEvent(new InputEvent("input", { bubbles: true, data: char, inputType: "insertText" }))
      await frame()
    }
  },
  async tab() {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }))
    document.querySelector<HTMLElement>("button,input,a[href]")?.focus({ preventScroll: true })
    await frame()
  },
}

function canvasFor(root: HTMLElement) {
  const getByRole = (role: string, { name }: { name?: string } = {}) => {
    const all = [...root.querySelectorAll<HTMLElement>(role === "button" ? "button,[role=button]" : `[role=${role}]`)]
    const el = all.find((e) => !name || (e.getAttribute("aria-label") ?? e.textContent)?.trim() === name)
    if (!el) throw new Error(`no ${role} ${name ?? ""}`)
    return el
  }
  const getByText = (text: string) => {
    const el = [...root.querySelectorAll<HTMLElement>("*")].find((e) => !e.childElementCount && e.textContent?.trim() === text)
    if (!el) throw new Error(`no text ${text}`)
    return el
  }
  return { getByRole, getByText, findByRole: async (r: string, o?: object) => getByRole(r, o) }
}

type Play = (context: object) => Promise<void>

export function Played({ play, children }: { play?: Play; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const timer = setTimeout(() => {
      play?.({ canvas: canvasFor(ref.current!), canvasElement: ref.current, userEvent })
        ?.catch((e: unknown) => console.warn("[preview] play failed", e))
    }, 50)
    return () => clearTimeout(timer)
  }, [play])
  // Centred in a full-height frame, as the "centered" layout in .storybook does:
  // overlays get room on every side and a fixed toast stays inside the card.
  // 48px is the card page's own padding. Cards that stack their stories
  // (cardMode "column") have no .ds-single and keep their natural height.
  if (!document.querySelector(".ds-single")) return <div ref={ref}>{children}</div>
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 48px)" }}>
      <div ref={ref}>{children}</div>
    </div>
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function story(module: any, key: string) {
  const s = module[key]
  const context = { args: s.args, globals: { theme: "light" }, parameters: s.parameters ?? {}, viewMode: "story", name: key }
  const Body = () => (s.render ? s.render(s.args, context) : React.createElement(s.component, s.args))
  return () => <Played play={s.input?.play}><Body /></Played>
}
