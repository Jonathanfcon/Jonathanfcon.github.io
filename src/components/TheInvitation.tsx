import { TechIcon } from './TechIcons'
import { Typewriter } from './Typewriter'
import { useLanguage } from '../useLanguage'

/* The close mirrors the Hero so the portfolio ends on the same identity it introduced. */
const GITHUB_URL = 'https://github.com/Jonathanfcon'
const GITHUB_HANDLE = 'github.com/Jonathanfcon'
const EMAIL = 'jonathanfcon@gmail.com'
const RESUME_URL = `${import.meta.env.BASE_URL}resume.pdf`

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect
        x="2.5"
        y="4.5"
        width="19"
        height="15"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M3.5 6.5 12 12.5 20.5 6.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Channel({
  href,
  external,
  label,
  reveal,
  icon,
}: {
  href: string
  external?: boolean
  label: string
  reveal: string
  icon: React.ReactNode
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="group inline-flex flex-col items-center gap-1.5"
      style={{ color: 'var(--text)' }}
    >
      <span className="inline-flex items-center gap-2 text-lg transition-opacity duration-300 group-hover:opacity-70">
        <span className="w-0 -translate-x-1 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:w-4 group-hover:translate-x-0 group-hover:opacity-100 touch:group-focus-within:w-4 touch:group-focus-within:translate-x-0 touch:group-focus-within:opacity-100">
          {icon}
        </span>
        {label}
        <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">
          &rarr;
        </span>
      </span>

      <span className="relative text-xs" style={{ color: 'var(--text-faint)' }}>
        <span className="block opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 touch:group-focus-within:opacity-100">
          {reveal}
        </span>
        <span
          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 touch:group-focus-within:scale-x-100"
          style={{ background: 'var(--detail)' }}
        />
      </span>
    </a>
  )
}

export function TheInvitation() {
  const { language } = useLanguage()
  const pt = language === 'pt-BR'
  return (
    <section
      id="invitation"
      className="relative mx-auto flex min-h-[80vh] max-w-5xl flex-col items-center justify-center overflow-hidden px-6 py-24 text-center sm:px-10"
    >
      <span
        aria-hidden="true"
        className="periwinkle-glow pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-[58%] rounded-full"
      />

      <div className="rise flex items-center gap-3" style={{ animationDelay: '0.05s' }}>
        <span
          className="draw h-px w-10"
          style={{ background: 'var(--detail)', animationDelay: '0.3s' }}
        />
        <p
          className="text-xs tracking-[0.22em] uppercase"
          style={{ color: 'var(--accent)' }}
        >
          {pt ? 'O convite' : 'The invitation'}
        </p>
        <span
          className="draw h-px w-10"
          style={{ background: 'var(--detail)', animationDelay: '0.3s' }}
        />
      </div>

      <h2
        className="font-display rise mt-8 max-w-2xl text-[2.3rem] leading-[1.1] font-normal sm:text-5xl sm:leading-[1.08]"
        style={{ animationDelay: '0.18s' }}
      >
        <Typewriter
          segments={pt ? [{ text: 'Se você acredita que ferramentas podem fazer o trabalho fluir, ' }, { text: 'vamos conversar.' , accent: true }] : [{ text: 'If you believe tools can make work flow better, ' }, { text: "let's talk.", accent: true }]}
          startDelay={400}
          startOnView
        />
      </h2>

      <div
        className="rise mt-14 flex flex-col items-center gap-10 sm:flex-row sm:gap-16"
        style={{ animationDelay: '0.32s' }}
      >
        <Channel
          href={GITHUB_URL}
          external
          label={pt ? 'O trabalho está aqui' : 'The work lives here'}
          reveal={GITHUB_HANDLE}
          icon={<TechIcon name="GitHub" className="h-4 w-4" />}
        />
        <Channel
          href={`mailto:${EMAIL}`}
          label={pt ? 'Inicie uma conversa' : 'Start a conversation'}
          reveal={EMAIL}
          icon={<MailIcon className="h-4 w-4" />}
        />
      </div>

      <a
        href={RESUME_URL}
        download
        className="rise group mt-10 inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm transition-colors duration-300"
        style={{
          animationDelay: '0.42s',
          border: '1px solid var(--hairline)',
          color: 'var(--text-soft)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--detail)'
          e.currentTarget.style.color = 'var(--text)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'var(--hairline)'
          e.currentTarget.style.color = 'var(--text-soft)'
        }}
      >
        <DownloadIcon className="h-4 w-4" />
        {pt ? 'Baixar meu currículo' : 'Download my resume'}
      </a>
    </section>
  )
}
