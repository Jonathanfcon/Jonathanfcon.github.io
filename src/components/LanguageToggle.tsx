import { useLanguage } from '../useLanguage'

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage()
  const currentLanguage = language === 'en' ? 'EN' : 'PT'
  const nextLanguage = language === 'en' ? 'PT' : 'EN'

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={language === 'en' ? 'Mudar idioma do site para português' : 'Switch site language to English'}
      className="group inline-flex h-10 items-center overflow-hidden rounded-full border px-3 text-xs font-medium tracking-[0.08em] transition-[color,border-color] duration-300 hover:border-[var(--detail)]"
      style={{ borderColor: 'var(--hairline)', color: 'var(--text-soft)' }}
    >
      <span>{currentLanguage}</span>
      <span className="ml-0 inline-flex max-w-0 items-center gap-1 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:max-w-10 group-hover:opacity-100">
        <span aria-hidden>&rarr;</span> {nextLanguage}
      </span>
    </button>
  )
}
