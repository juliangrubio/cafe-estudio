import { useSyncExternalStore } from 'react'

let items = []
const subs = new Set()
let nextId = 1

export function toast(message, ms = 3200) {
  const id = nextId++
  items = [...items, { id, message }]
  subs.forEach((fn) => fn())
  setTimeout(() => {
    items = items.filter((t) => t.id !== id)
    subs.forEach((fn) => fn())
  }, ms)
}

export function Toaster() {
  const list = useSyncExternalStore((fn) => (subs.add(fn), () => subs.delete(fn)), () => items)
  return (
    <div className="toasts" role="status" aria-live="polite">
      {list.map((t) => (
        <div className="toast" key={t.id}>
          {t.message}
        </div>
      ))}
    </div>
  )
}
