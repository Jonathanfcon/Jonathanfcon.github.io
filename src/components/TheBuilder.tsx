import { TechIcon } from './TechIcons'
import { useLanguage } from '../useLanguage'

/* Engineering arrives after the work itself, so it reads as the capability behind the portfolio rather than its headline. */
type Tool = { name: string; since: number; brand: string }

const groups: { label: string; tools: Tool[] }[] = [
  {
    label: 'Design',
    tools: [
      { name: 'Figma', since: 2021, brand: '#F24E1E' },
      { name: 'Illustrator', since: 2023, brand: '#FF9A00' },
    ],
  },
  {
    label: 'Frontend',
    tools: [
      { name: 'HTML5', since: 2020, brand: '#E34F26' },
      { name: 'CSS', since: 2020, brand: '#4FA3E3' },
      { name: 'JavaScript', since: 2020, brand: '#F7DF1E' },
      { name: 'TypeScript', since: 2023, brand: '#3178C6' },
      { name: 'React', since: 2021, brand: '#61DAFB' },
      { name: 'Next.js', since: 2022, brand: '#FFFFFF' },
      { name: 'Tailwind', since: 2022, brand: '#38BDF8' },
    ],
  },
  {
    label: 'Backend & app',
    tools: [
      { name: 'Node.js', since: 2022, brand: '#8CC84B' },
      { name: 'Python', since: 2023, brand: '#3776AB' },
      { name: 'Electron', since: 2025, brand: '#5FB4C9' },
      { name: 'SQLite', since: 2025, brand: '#56B6E8' },
    ],
  },
  {
    label: 'Tooling',
    tools: [
      { name: 'Vite', since: 2024, brand: '#9135FF' },
      { name: 'Git', since: 2022, brand: '#F03C2E' },
      { name: 'GitHub', since: 2022, brand: '#8B949E' },
    ],
  },
]

export function TheBuilder() {
  const { language } = useLanguage()
  const pt = language === 'pt-BR'
  return (
    <section id="builder" className="mx-auto max-w-4xl px-6 py-24 sm:px-10">
      <div className="flex items-center gap-3">
        <span className="h-px w-8" style={{ background: 'var(--detail)' }} />
        <p
          className="text-xs tracking-[0.22em] uppercase"
          style={{ color: 'var(--accent)' }}
        >
          {pt ? 'Com o que eu construo' : 'What I build with'}
        </p>
      </div>

      <h2
        className="font-display mt-8 max-w-2xl text-3xl leading-[1.12] font-normal sm:text-[2.6rem]"
        style={{ color: 'var(--text)' }}
      >
        {pt ? 'Eu não paro no design. ' : 'I don\'t stop at the design. '}
        <span style={{ color: 'var(--accent)' }}>{pt ? 'Eu entrego o que projeto.' : 'I ship what I design.'}</span>
      </h2>

      <p
        className="mt-7 max-w-xl text-lg leading-relaxed"
        style={{ color: 'var(--text-soft)' }}
      >
        {pt ? 'Design e engenharia são um só movimento para mim. Sem handoff, sem significado perdido entre quem imagina algo e quem o torna real. O que eu desenho, eu construo.' : 'Design and engineering are one motion for me. No handoff, no meaning lost between the person who imagines a thing and the person who makes it real. What I draw, I build.'}
      </p>

      <div
        className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2"
        style={{ borderTop: '1px solid var(--hairline)', paddingTop: '2.5rem' }}
      >
        {groups.map((group) => (
          <div key={group.label} className="flex flex-col items-center sm:items-start">
            <p
              className="text-center text-xs tracking-[0.18em] uppercase sm:text-left"
              style={{ color: 'var(--text-faint)' }}
            >
              {group.label}
            </p>

            <ul className="mt-6 inline-grid grid-cols-3 gap-x-9 gap-y-9">
              {group.tools.map((tool) => (
                <li key={tool.name}>
                  <button
                    type="button"
                    className="group relative flex cursor-default flex-col items-center"
                    style={{ ['--brand' as string]: tool.brand }}
                    aria-label={`${tool.name}, building with it since ${tool.since}`}
                  >
                    <span className="[color:var(--text-faint)] transition-[color,transform] duration-300 ease-out group-hover:scale-110 group-hover:[color:var(--brand)] touch:group-focus:scale-110 touch:group-focus:[color:var(--brand)]">
                      <TechIcon name={tool.name} className="h-9 w-9" />
                    </span>

                    <span
                      className="pointer-events-none absolute top-full left-1/2 z-10 mt-3 -translate-x-1/2 translate-y-1 rounded-md px-2.5 py-1.5 text-center whitespace-nowrap opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 touch:group-focus:translate-y-0 touch:group-focus:opacity-100"
                      style={{
                        background: 'var(--bg)',
                        border: '1px solid var(--hairline)',
                      }}
                    >
                      <span
                        className="block text-sm leading-tight font-medium"
                        style={{ color: 'var(--text)' }}
                      >
                        {tool.name}
                      </span>
                      <span
                        className="mt-0.5 block text-xs"
                        style={{ color: 'var(--text-faint)' }}
                      >
                        {pt ? `usando desde ${tool.since}` : `building with it since ${tool.since}`}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-16 text-sm" style={{ color: 'var(--text-faint)' }}>
        {pt ? 'Este site é a demonstração. Feito à mão, sem template.' : 'This site is the demonstration. Hand-built, no template.'}
      </p>
    </section>
  )
}
