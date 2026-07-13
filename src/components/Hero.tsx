import { Typewriter } from './Typewriter'
import { useLanguage } from '../useLanguage'

export function Hero() {
  const { language } = useLanguage()
  const pt = language === 'pt-BR'
  const headline = pt
    ? [{ text: 'Eu projeto e construo ferramentas que tornam ' }, { text: 'trabalhos complexos', accent: true }, { text: ' mais claros.' }]
    : [{ text: 'I design and build tools that make ' }, { text: 'complex work', accent: true }, { text: ' feel clear.' }]
  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[92vh] max-w-5xl flex-col justify-center overflow-hidden px-6 sm:px-10"
    >
      <span
        aria-hidden="true"
        className="periwinkle-glow pointer-events-none absolute top-1/2 left-0 -z-10 h-[42rem] w-[42rem] -translate-y-[54%] rounded-full"
        style={{ left: '2rem' }}
      />

      <div className="max-w-3xl">
        <div className="rise flex items-center gap-3" style={{ animationDelay: '0.05s' }}>
          <span
            className="draw h-px w-10"
            style={{ background: 'var(--detail)', animationDelay: '0.5s' }}
          />
          <p
            className="text-sm tracking-[0.18em] uppercase"
            style={{ color: 'var(--text-soft)' }}
          >
            {pt ? 'Olá, eu sou Jonathan Ferreira' : 'Hi, I\'m Jonathan Ferreira'}
          </p>
        </div>

        <h1
          className="font-display rise mt-7 text-[2.6rem] leading-[1.08] font-normal sm:text-6xl sm:leading-[1.06]"
          style={{ animationDelay: '0.18s' }}
        >
          <Typewriter
            segments={headline}
            startDelay={450}
          />
        </h1>

        <div
          className="rise mt-8 flex flex-wrap gap-2"
          style={{ animationDelay: '0.32s' }}
          aria-label={pt ? 'Designer de produto e engenheiro de software' : 'Product designer and software engineer'}
        >
          {(pt ? ['Designer de produto', 'Engenheiro de software'] : ['Product designer', 'Software engineer']).map((role) => (
            <span
              key={role}
              className="rounded-full border px-3 py-1 text-sm"
              style={{ borderColor: 'var(--hairline)', color: 'var(--text-soft)' }}
            >
              {role}
            </span>
          ))}
        </div>

        <div
          className="rise mt-12 flex items-center gap-6"
          style={{ animationDelay: '0.46s' }}
        >
          <a
            href="#featured"
            className="link-quiet group inline-flex items-center gap-2 text-base"
            style={{ color: 'var(--text)' }}
          >
            {pt ? 'Ver meu trabalho' : 'See my work'}
            <span className="inline-block transition-transform duration-300 group-hover:translate-y-0.5">
              &darr;
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
