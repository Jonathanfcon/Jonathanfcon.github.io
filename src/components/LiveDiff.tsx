import { useEffect, useState } from 'react'
import { useInView } from '../useInView'
import { useLanguage } from '../useLanguage'
import { KallamoEditorFrame } from './KallamoEditorFrame'
import { IcSparkles } from './KallamoIcons'

/*
  The hero interaction: a directed, non-destructive inline diff the reader
  watches once when it scrolls into view, rendered inside a faithful copy of
  the real Kallamo editor. It is scripted (not playable) so it is always
  legible and never grabs. Reduced-motion jumps straight to the resolved state.
*/

const ORIGINAL =
  'The harbor was empty and the boats were gone and Mara stood there not knowing what to feel about any of it.'
const PROPOSAL =
  'The harbor lay empty, the boats long gone. Mara stood at its edge, unsure what to feel.'

const RED = '#c0392b'
const GREEN = '#3f9d63'
const GREEN_DEEP = '#2e7d52'
const SAFFRON = '#eac435'

const TIMELINE: Array<[number, number]> = [
  [1, 500],
  [3, 1550],
  [4, 2150],
  [5, 2750],
]

const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function LiveDiff() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const { language } = useLanguage()
  const pt = language === 'pt-BR'
  const [step, setStep] = useState(prefersReduced ? 5 : 0)

  useEffect(() => {
    if (!inView || prefersReduced) return
    const timers = TIMELINE.map(([s, t]) => window.setTimeout(() => setStep(s), t))
    return () => timers.forEach(clearTimeout)
  }, [inView])

  const selected = step >= 1
  const struck = step >= 3
  const proposed = step >= 4
  const resolved = step >= 5

  return (
    <div ref={ref} className="mx-auto max-w-3xl">
      <KallamoEditorFrame words={265} chars="1.468">
        <p
          className="text-[1.05rem] leading-relaxed"
          style={{
            color: struck ? RED : '#1b1b1b',
            textDecoration: struck ? 'line-through' : 'none',
            textDecorationColor: `${RED}cc`,
            transition: 'color 0.5s ease',
            background:
              selected && !struck
                ? 'rgba(147,129,255,0.28)'
                : struck
                  ? 'rgba(192,57,43,0.1)'
                  : 'transparent',
            borderRadius: '0.2rem',
            padding: '0.1rem 0.25rem',
            boxDecorationBreak: 'clone',
            WebkitBoxDecorationBreak: 'clone',
          }}
        >
          {ORIGINAL}
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateRows: proposed ? '1fr' : '0fr',
            opacity: proposed ? 1 : 0,
            transition:
              'grid-template-rows 0.6s cubic-bezier(0.22,1,0.36,1), opacity 0.6s ease',
          }}
        >
          <div className="overflow-hidden">
            <div
              className="mt-4 rounded-md p-4"
              style={{ background: '#e4f3e9', borderLeft: `3px solid ${GREEN}` }}
            >
              <p
                className="mb-2 text-[0.68rem] font-semibold tracking-[0.14em] uppercase"
                style={{ color: GREEN }}
              >
                Suggested replacement
              </p>
              <p className="text-[1.05rem] leading-relaxed" style={{ color: GREEN_DEEP }}>
                {PROPOSAL}
              </p>
            </div>
          </div>
        </div>

        <p className="mt-4 text-[1.05rem] leading-relaxed" style={{ color: '#1b1b1b' }}>
          Forty years since anyone had kept the light. Forty years since Aldous Finn had walked up
          this same path and simply not walked down.
        </p>

        <div
          className="absolute bottom-3 left-1/2 flex items-center gap-3 rounded-full px-3 py-2"
          style={{
            transform: `translateX(-50%) translateY(${resolved ? '0' : '8px'})`,
            opacity: resolved ? 1 : 0,
            transition: 'opacity 0.4s ease, transform 0.4s ease',
            background: '#0e1a1f',
            boxShadow: '0 12px 30px rgba(0,0,0,0.4)',
          }}
        >
          <span className="flex items-center gap-1.5 text-xs">
            <IcSparkles size={14} className="opacity-90" />
            <span style={{ color: '#5fce8a' }}>+{PROPOSAL.length}</span>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>/</span>
            <span style={{ color: '#e77' }}>&minus;{ORIGINAL.length}</span>
          </span>
          <span className="flex items-center gap-1 text-xs" style={{ color: 'rgba(255,255,255,0.75)' }}>
            {'✕'} Reject
          </span>
          <span
            className="flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium"
            style={{ background: SAFFRON, color: '#04000f' }}
          >
            {'✓'} Accept
          </span>
        </div>
      </KallamoEditorFrame>

      <p className="mt-4 text-center text-sm" style={{ color: 'var(--text-faint)' }}>
        {pt ? 'A tela continua sendo a verdade. A IA apenas propõe.' : 'The screen stays the truth. The AI only ever proposes.'}
      </p>
    </div>
  )
}
