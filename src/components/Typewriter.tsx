import { useEffect, useRef, useState } from 'react'

export type Segment = { text: string; accent?: boolean }

const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Typewriter({
  segments,
  speed = 42,
  startDelay = 300,
  startOnView = false,
  className,
  style,
}: {
  segments: Segment[]
  speed?: number
  startDelay?: number
  startOnView?: boolean
  className?: string
  style?: React.CSSProperties
}) {
  const full = segments.map((s) => s.text).join('')
  const [count, setCount] = useState(prefersReduced ? full.length : 0)
  const [hasEnteredView, setHasEnteredView] = useState(!startOnView)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    setCount(prefersReduced ? full.length : 0)
    setHasEnteredView(!startOnView)
  }, [full, startOnView])

  useEffect(() => {
    if (!startOnView || prefersReduced || hasEnteredView) return
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setHasEnteredView(true)
        observer.disconnect()
      },
      { threshold: 0.35 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [hasEnteredView, startOnView])

  useEffect(() => {
    if (prefersReduced || !hasEnteredView) return
    let i = 0
    let tick: ReturnType<typeof setTimeout>
    const start = setTimeout(function step() {
      i += 1
      setCount(i)
      if (i < full.length) tick = setTimeout(step, speed)
    }, startDelay)
    return () => {
      clearTimeout(start)
      clearTimeout(tick)
    }
  }, [full, hasEnteredView, speed, startDelay])

  const done = count >= full.length
  let remaining = count

  return (
    <span ref={ref} className={className} style={style} aria-label={full}>
      {segments.map((seg, idx) => {
        const shown = Math.max(0, Math.min(seg.text.length, remaining))
        remaining -= seg.text.length
        if (shown <= 0) return null
        return (
          <span
            key={idx}
            aria-hidden="true"
            style={seg.accent ? { color: 'var(--accent)' } : undefined}
          >
            {seg.text.slice(0, shown)}
          </span>
        )
      })}
      <span className="tw-cursor" aria-hidden="true" style={done ? undefined : {}}>
        |
      </span>
    </span>
  )
}
