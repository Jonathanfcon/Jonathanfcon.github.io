import onboardingBg from '../assets/onboarding-bg.svg'
import {
  IcSearch,
  IcDatabase,
  IcImport,
  IcExport,
  IcPalette,
  IcChevronDown,
  IcAlignLeft,
  IcAlignCenter,
  IcAlignRight,
} from './KallamoIcons'

const SAFFRON = '#eac435'
const BAR = '#0c161a'
const FAINT = 'rgba(226,232,222,0.45)'
const LIGHT = 'rgba(226,232,222,0.82)'

function ToolBtn({
  children,
  active,
}: {
  children: React.ReactNode
  active?: boolean
}) {
  return (
    <span
      className="flex h-8 items-center justify-center rounded-md px-1.5"
      style={{
        color: active ? '#04000f' : LIGHT,
        background: active ? SAFFRON : 'transparent',
        fontWeight: active ? 700 : 500,
      }}
    >
      {children}
    </span>
  )
}

function Field({ label }: { label: string }) {
  return (
    <span
      className="flex h-8 shrink-0 items-center gap-2 rounded-md px-2.5 text-sm whitespace-nowrap"
      style={{ background: 'rgba(255,255,255,0.05)', color: LIGHT }}
    >
      {label}
      <IcChevronDown size={14} className="opacity-60" />
    </span>
  )
}

function Sep() {
  return <span className="mx-1 h-5 w-px" style={{ background: 'rgba(255,255,255,0.1)' }} />
}

export function KallamoEditorFrame({
  children,
  words,
  chars,
}: {
  children: React.ReactNode
  words?: number
  chars?: string
}) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl"
      style={{ border: `1px solid ${SAFFRON}22`, background: '#081114' }}
    >
      <img
        src={onboardingBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70"
        style={{ objectPosition: 'left center' }}
      />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'rgba(6,12,15,0.35)' }} />

      <div className="relative">
        <div
          className="flex items-center justify-between px-4 py-2.5 sm:px-5"
          style={{ background: BAR, borderBottom: '1px solid rgba(255,255,255,0.07)' }}
        >
          <span className="text-sm font-semibold" style={{ color: '#f3f5ef' }}>
            Chapter One
          </span>
          <div className="flex items-center gap-3" style={{ color: FAINT }}>
            <span className="hidden text-xs sm:inline">~1 pages</span>
            <span
              className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs"
              style={{ border: '1px solid rgba(255,255,255,0.15)' }}
            >
              <IcDatabase size={13} />
              Not indexed
            </span>
            <IcSearch size={16} />
            <IcImport size={16} className="hidden sm:block" />
            <IcExport size={16} className="hidden sm:block" />
          </div>
        </div>

        <div
          className="flex items-center gap-1 overflow-hidden px-3 py-2"
          style={{ background: 'rgba(10,20,23,0.7)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <ToolBtn>
            <span className="font-bold">B</span>
          </ToolBtn>
          <ToolBtn>
            <span className="italic">I</span>
          </ToolBtn>
          <ToolBtn>
            <span className="underline">U</span>
          </ToolBtn>
          <ToolBtn>
            <span className="line-through">S</span>
          </ToolBtn>
          <ToolBtn>
            <IcPalette size={17} />
          </ToolBtn>
          <Sep />
          <Field label="Arial" />
          <Field label="21 pt" />
          <Field label="1.6" />
          <Sep />
          <ToolBtn active>H1</ToolBtn>
          <ToolBtn>H2</ToolBtn>
          <ToolBtn>H3</ToolBtn>
          <Sep />
          <ToolBtn active>
            <IcAlignLeft size={17} />
          </ToolBtn>
          <ToolBtn>
            <IcAlignCenter size={17} />
          </ToolBtn>
          <ToolBtn>
            <IcAlignRight size={17} />
          </ToolBtn>
        </div>

        <div className="px-4 py-6 sm:px-10 sm:py-10">
          <div
            className="relative mx-auto max-w-xl rounded-md px-6 py-7 sm:px-10 sm:py-9"
            style={{
              background: '#faf9f4',
              color: '#1b1b1b',
              boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
            }}
          >
            {children}
          </div>
        </div>

        <div
          className="flex items-center justify-between px-4 py-2 text-xs sm:px-5"
          style={{ background: BAR, borderTop: '1px solid rgba(255,255,255,0.07)', color: FAINT }}
        >
          <span>
            {words ?? 265} words &nbsp; {chars ?? '1.468'} chars
          </span>
          <span>Goal 0</span>
        </div>
      </div>
    </div>
  )
}
