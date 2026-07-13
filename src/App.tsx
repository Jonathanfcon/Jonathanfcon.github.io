import { Hero } from './components/Hero'
import { FeaturedWork } from './components/FeaturedWork'
import { HowIArchitect } from './components/HowIArchitect'
import { TheBuilder } from './components/TheBuilder'
import { TheInvitation } from './components/TheInvitation'
import { ThemeToggle } from './components/ThemeToggle'
import { LanguageToggle } from './components/LanguageToggle'
import { CaseWritingDesk } from './components/CaseWritingDesk'
import { useTheme } from './useTheme'
import { useRoute } from './useRoute'
import { useLanguage } from './useLanguage'

function App() {
  const { theme, toggle } = useTheme()
  const { language } = useLanguage()
  const route = useRoute()
  const isCase = route === '#writing-desk'

  return (
    <>
      <header className="fixed top-0 right-0 z-50 flex items-center gap-2 p-5 sm:p-7">
        <a href="#invitation" className="rounded-full border px-3 py-2 text-xs font-medium tracking-[0.08em] transition-colors duration-300 hover:border-[var(--detail)]" style={{ borderColor: 'var(--hairline)', color: 'var(--text-soft)' }}>
          {language === 'pt-BR' ? 'Contato' : 'Contact'}
        </a>
        <LanguageToggle />
        <ThemeToggle theme={theme} onToggle={toggle} />
      </header>

      {isCase ? (
        <CaseWritingDesk />
      ) : (
      <main>
        <Hero />

        <div className="mx-auto max-w-5xl px-6 pb-6 sm:px-10">
          <p
            className="font-display text-xl italic sm:text-2xl sm:whitespace-nowrap"
            style={{ color: 'var(--text-soft)' }}
          >
            {language === 'pt-BR'
              ? 'A prova mais clara? Uma ferramenta que projetei e construí de ponta a ponta.'
              : 'The clearest proof? A tool I designed and built end to end.'}
          </p>
        </div>

        <FeaturedWork />

        <HowIArchitect />

        <TheBuilder />

        <TheInvitation />
      </main>
      )}
    </>
  )
}

export default App
