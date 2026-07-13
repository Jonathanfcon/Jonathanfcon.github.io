import { useState } from 'react'
import { useLanguage } from '../useLanguage'

const principles = [
  {
    num: '01',
    title: 'Foundation before pixel',
    body: 'I lock the system before I execute. Voice, structure, and rules come before the first pixel.',
  },
  {
    num: '02',
    title: 'Identity is in the relationships',
    body: 'I design the relationships between the parts. Coherence comes from one system modulated, not many pieces assembled.',
  },
  {
    num: '03',
    title: 'Meaning over decoration',
    body: 'Nothing is decoration. Every choice carries meaning, or it gets cut.',
  },
]

const principlesPt = [
  { num: '01', title: 'Fundação antes do pixel', body: 'Eu defino o sistema antes de executar. Voz, estrutura e regras vêm antes do primeiro pixel.' },
  { num: '02', title: 'A identidade está nas relações', body: 'Eu projeto as relações entre as partes. A coerência vem de um sistema modulado, não de muitas peças montadas.' },
  { num: '03', title: 'Significado acima da decoração', body: 'Nada é decoração. Cada escolha carrega significado, ou é retirada.' },
]

export function HowIArchitect() {
  const [active, setActive] = useState(0)
  const { language } = useLanguage()
  const pt = language === 'pt-BR'
  const items = pt ? principlesPt : principles

  return (
    <section id="architect" className="mx-auto max-w-4xl px-6 py-24 sm:px-10">
      <div className="flex items-center gap-3">
        <span className="h-px w-8" style={{ background: 'var(--detail)' }} />
        <p
          className="text-xs tracking-[0.22em] uppercase"
          style={{ color: 'var(--accent)' }}
        >
          {pt ? 'Como eu projeto' : 'How I architect'}
        </p>
      </div>

      <ul className="mt-10">
        {items.map((p, i) => {
          const isActive = active === i
          return (
            <li key={p.num} style={{ borderTop: `1px solid var(--hairline)` }}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-expanded={isActive}
                className="grid w-full grid-cols-[auto_1fr] gap-x-6 py-7 text-left"
              >
                <span
                  className="font-display text-4xl italic sm:text-5xl"
                  style={{
                    color: isActive ? 'var(--accent)' : 'var(--text-faint)',
                    lineHeight: 1,
                    transition: 'color 0.4s ease',
                  }}
                >
                  {p.num}
                </span>

                <div>
                  <h3
                    className="font-display inline-block text-2xl leading-tight font-medium sm:text-3xl"
                    style={{ color: 'var(--text)' }}
                  >
                    {p.title}
                    <span
                      className="mt-1 block h-px origin-left"
                      style={{
                        background: 'var(--detail)',
                        transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                        transition:
                          'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    />
                  </h3>

                  <div
                    className="grid"
                    style={{
                      gridTemplateRows: isActive ? '1fr' : '0fr',
                      transition:
                        'grid-template-rows 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p
                        className="max-w-xl pt-4 text-base leading-relaxed"
                        style={{ color: 'var(--text-soft)' }}
                      >
                        {p.body}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
