import type { MouseEvent } from 'react'
import { useLanguage } from '../useLanguage'

type Props = {
  theme: 'dark' | 'light'
  onToggle: (origin: { x: number; y: number }) => void
}

export function ThemeToggle({ theme, onToggle }: Props) {
  const { language } = useLanguage()
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    onToggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
  }

  return (
    <button
      onClick={handleClick}
      aria-label={
        language === 'pt-BR'
          ? theme === 'dark' ? 'Mudar para o modo claro' : 'Mudar para o modo escuro'
          : theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      }
      className="group grid size-10 place-items-center rounded-full border transition-colors duration-300"
      style={{ borderColor: 'var(--hairline)', color: 'var(--text-soft)' }}
    >
      {theme === 'dark' ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.6 6.6 0 0 0 9.8 9.8z" />
        </svg>
      )}
    </button>
  )
}
