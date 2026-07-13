import { useEffect, useRef, useState } from 'react'

/*
  Fires once when the element first enters the viewport. Used to start scripted
  reveals only when the reader reaches them, so movement never plays offscreen.
*/
export function useInView<T extends HTMLElement = HTMLDivElement>(
  rootMargin = '-15% 0px',
) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin, threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [rootMargin])

  return { ref, inView }
}
