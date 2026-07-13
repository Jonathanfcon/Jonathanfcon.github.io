import { useEffect, useState } from 'react'
import { goHome } from '../useRoute'
import { useLanguage } from '../useLanguage'
import { LiveDiff } from './LiveDiff'
import { KallamoEditorFrame } from './KallamoEditorFrame'
import {
  IcUser,
  IcMapPin,
  IcFlag,
  IcPackage,
  IcGhost,
  IcUsers,
  IcCalendarClock,
  IcBookOpen,
  IcGlobe,
  IcLink,
  IcSparkles,
  IcMore,
} from './KallamoIcons'

const GREEN = '#4ba06a'

const CASE_SECTIONS = [
  { id: 'premise', label: 'The promise' },
  { id: 'surface', label: 'Inside the manuscript' },
  { id: 'tension', label: 'Three things at stake' },
  { id: 'the-pen', label: 'A proposal, not a replacement' },
  { id: 'the-context', label: 'Context that keeps up' },
  { id: 'the-world', label: 'The world behind the words' },
  { id: 'after-shipping', label: 'The work continues after shipping' },
  { id: 'the-boundary', label: 'The boundary matters' },
  { id: 'result', label: 'The writer keeps the pen' },
]

const CASE_SECTIONS_PT = [
  { id: 'premise', label: 'A proposta' },
  { id: 'surface', label: 'Dentro do manuscrito' },
  { id: 'tension', label: 'Três coisas em jogo' },
  { id: 'the-pen', label: 'Uma proposta, não uma substituição' },
  { id: 'the-context', label: 'Contexto que acompanha' },
  { id: 'the-world', label: 'O mundo por trás das palavras' },
  { id: 'after-shipping', label: 'O trabalho continua depois do lançamento' },
  { id: 'the-boundary', label: 'Os limites importam' },
  { id: 'result', label: 'O escritor continua com a caneta' },
]

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs tracking-[0.22em] uppercase" style={{ color: 'var(--text-faint)' }}>
      <span aria-hidden className="inline-block h-3 w-px" style={{ background: 'var(--detail)' }} />
      {children}
    </p>
  )
}

function Beat({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 mx-auto max-w-3xl px-6 py-16 sm:px-10 sm:py-24">
      {children}
    </section>
  )
}

function HashStill({ pt }: { pt: boolean }) {
  const blocks = [
    { h: '4f9a', state: 'kept' },
    { h: 'a12c', state: 'kept' },
    { h: 'e77b', state: 'changed' },
    { h: 'b301', state: 'kept' },
    { h: '9de4', state: 'kept' },
  ]
  return (
    <div
      className="rounded-xl p-6"
      style={{ background: 'color-mix(in srgb, var(--text) 4%, transparent)', border: '1px solid var(--hairline)' }}
    >
      <div className="space-y-2">
        {blocks.map((b, i) => {
          const changed = b.state === 'changed'
          return (
            <div key={i} className="flex items-center gap-3">
              <span
                className="h-8 flex-1 rounded"
                style={{
                  background: changed
                    ? `color-mix(in srgb, ${GREEN} 16%, transparent)`
                    : 'color-mix(in srgb, var(--text) 6%, transparent)',
                  borderLeft: changed ? `2px solid ${GREEN}` : '2px solid var(--hairline)',
                }}
              />
              <code
                className="w-16 text-right text-xs tabular-nums"
                style={{ color: changed ? GREEN : 'var(--text-faint)' }}
              >
                {b.h}
              </code>
              <span className="w-24 text-xs" style={{ color: changed ? GREEN : 'var(--text-faint)' }}>
                {changed ? (pt ? 'novo embedding' : 're-embed') : (pt ? 'intacto' : 'untouched')}
              </span>
            </div>
          )
        })}
      </div>
      <p className="mt-5 text-sm" style={{ color: 'var(--text-soft)' }}>
        {pt ? 'Edite um parágrafo e somente aquele bloco recebe um novo embedding: ' : 'Edit one paragraph and only that block is re-embedded: '}
        <code style={{ color: 'var(--text)' }}>{pt ? '{ adicionados: 1, mantidos: 4, excluídos: 1 }' : '{ added: 1, kept: 4, deleted: 1 }'}</code>. {pt ? 'Uma inserção no meio do capítulo nunca invalida o restante.' : 'An insert mid-chapter never invalidates the tail.'}
      </p>
    </div>
  )
}

const WB_TYPES: Array<[string, (p: { size?: number }) => React.JSX.Element]> = [
  ['Character', IcUser],
  ['Location', IcMapPin],
  ['Faction', IcFlag],
  ['Item', IcPackage],
  ['Creature', IcGhost],
  ['Race', IcUsers],
  ['Event', IcCalendarClock],
  ['System / Concept', IcBookOpen],
]

function WorldStill() {
  return (
    <div className="mx-auto max-w-3xl">
      <KallamoEditorFrame words={271} chars="1.502">
        <p className="text-[1.05rem] leading-relaxed" style={{ color: '#1b1b1b' }}>
          Forty years since anyone had kept the light. Forty years since{' '}
          <span
            className="rounded px-1"
            style={{ background: 'rgba(234,196,53,0.5)' }}
          >
            Aldous Finn
          </span>{' '}
          had walked up this same path and simply not walked down. The village had its stories, but Mara
          had come for the deed and the sale, not the ghosts.
        </p>

        <div className="mt-4 flex items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium"
            style={{ background: '#eac435', color: '#04000f' }}
          >
            <IcSparkles size={15} /> Invoke AI
          </span>
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ background: '#152730', color: '#e2e8de' }}
          >
            <IcMore size={16} />
          </span>
        </div>

        <div
          className="mt-2 w-full max-w-sm rounded-xl p-3"
          style={{
            background: '#0f2029',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
          }}
        >
          <div className="flex items-center justify-between px-1 pb-2">
            <span
              className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em]"
              style={{ color: '#e2e8de' }}
            >
              <IcGlobe size={14} /> WORLDBUILD
            </span>
            <span className="text-xs italic" style={{ color: 'rgba(226,232,222,0.45)' }}>
              &ldquo;Aldous Finn&rdquo;
            </span>
          </div>
          <p className="px-1 pb-2 text-xs" style={{ color: 'rgba(226,232,222,0.45)' }}>
            Create entity as...
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {WB_TYPES.map(([label, Icon]) => (
              <span
                key={label}
                className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm"
                style={{ background: 'rgba(255,255,255,0.04)', color: '#dfe6dd' }}
              >
                <Icon size={15} />
                {label}
              </span>
            ))}
          </div>
          <div className="my-2 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
          <span
            className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm"
            style={{ color: '#dfe6dd' }}
          >
            <IcLink size={15} /> Link to existing...
          </span>
        </div>
      </KallamoEditorFrame>
    </div>
  )
}

export function CaseWritingDesk() {
  const { language } = useLanguage()
  const pt = language === 'pt-BR'
  const caseSections = pt ? CASE_SECTIONS_PT : CASE_SECTIONS
  const [activeSection, setActiveSection] = useState(CASE_SECTIONS[0].id)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const sections = caseSections.map(({ id }) => document.getElementById(id)).filter(
      (section): section is HTMLElement => section !== null,
    )
    let frame: number | undefined

    const updateActiveSection = () => {
      frame = undefined
      const readingLine = window.innerHeight * 0.35
      const current = [...sections].reverse().find((section) => section.getBoundingClientRect().top <= readingLine)
      setActiveSection((active) => current && active !== current.id ? current.id : active)
    }
    const onScroll = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }
  }, [caseSections])

  return (
    <main className="w-full">
      <div className="mx-auto max-w-3xl px-6 pt-24 sm:px-10">
        <button
          onClick={goHome}
          className="link-quiet inline-flex items-center gap-2 text-sm"
          style={{ color: 'var(--text-soft)' }}
        >
          <span aria-hidden>&larr;</span> {pt ? 'Voltar ao trabalho' : 'Back to the work'}
        </button>
      </div>

      <div className="mx-auto max-w-6xl xl:grid xl:grid-cols-[11rem_minmax(0,1fr)] xl:gap-14">
        <aside className="hidden xl:block">
          <nav className="sticky top-28 py-24" aria-label={pt ? 'Seções do estudo de caso' : 'Case study sections'}>
            <p
              className="mb-4 text-xs tracking-[0.18em] uppercase"
              style={{ color: 'var(--text-faint)' }}
            >
              {pt ? 'Nesta página' : 'On this page'}
            </p>
            <a
              href="https://kallamo.github.io"
              target="_blank"
              rel="noreferrer"
              className="mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium transition-colors duration-300 hover:border-[var(--detail)]"
              style={{ borderColor: 'var(--hairline)', color: 'var(--text-soft)' }}
            >
              {pt ? 'Conheça o Kallamo' : 'Visit Kallamo'} <span aria-hidden>↗</span>
            </a>
            <ol className="space-y-2 border-l pl-4" style={{ borderColor: 'var(--hairline)' }}>
              {caseSections.map((section) => {
                const active = section.id === activeSection
                return (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                      className="text-left text-sm transition-colors duration-300"
                      style={{ color: active ? 'var(--accent)' : 'var(--text-faint)' }}
                      aria-current={active ? 'location' : undefined}
                    >
                      {section.label}
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>
        </aside>

        <div>
          <Beat id="premise">
            <Eyebrow>{pt ? 'Estudo de caso · Kallamo Writing Desk' : 'Case study · Kallamo Writing Desk'}</Eyebrow>
            <h1 className="font-display mt-4 text-4xl leading-tight sm:text-5xl" style={{ color: 'var(--text)' }}>
              {pt ? 'Colocar a IA no documento sem que o escritor perca a caneta.' : 'Bring the AI into the document without the writer losing the pen.'}
            </h1>
            <p className="mt-6 text-lg leading-relaxed" style={{ color: 'var(--text-soft)' }}>
              {pt ? 'A maioria das ferramentas de escrita com IA reescreve por cima de você. Você cola um parágrafo, recebe outro, e sua versão, sua voz e seu julgamento desaparecem. Eu quis o oposto: um mecanismo que fica dentro do manuscrito e nunca toma uma decisão de quem está escrevendo.' : 'Most AI writing tools rewrite over you. You paste your paragraph, you get a new one, and your version, your voice, and your judgment are gone. I wanted the opposite: an engine that sits inside the manuscript and never takes a decision away from the person writing it.'}
            </p>
          </Beat>

      <Beat id="surface">
        <Eyebrow>{pt ? 'Dentro do manuscrito' : 'Inside the manuscript'}</Eyebrow>
        <p className="mt-4 text-lg leading-relaxed" style={{ color: 'var(--text-soft)' }}>
          {pt ? 'O Writing Desk é um editor completo que leva o mecanismo de orquestração do Kallamo para dentro do documento. Você escreve capítulos em um processador de texto de verdade, e os mesmos perfis de IA, memória e conhecimento local que alimentam um chat ficam disponíveis em qualquer trecho selecionado. Meu trabalho foi decidir como esse poder deveria ser sentido: presente quando convidado, invisível no resto do tempo.' : 'The Writing Desk is a full editor that carries Kallamo\'s orchestration engine inside the document. You write chapters in a real word processor, and the same AI profiles, memory, and local knowledge that power a chat are available on any span of text you select. My job was to decide how that power should feel: present when invited, invisible otherwise.'}
        </p>
      </Beat>

      <Beat id="tension">
        <Eyebrow>{pt ? 'Três coisas em jogo' : 'Three things at stake'}</Eyebrow>
        <p className="mt-4 text-lg leading-relaxed" style={{ color: 'var(--text-soft)' }}>
          {pt ? 'Levar uma IA para dentro de um manuscrito traz o risco de três perdas silenciosas. Cada decisão nesta página existe para evitar uma delas.' : 'Bringing an AI into a manuscript risks three quiet losses. Every decision on this page exists to prevent one of them.'}
        </p>
        <div className="mt-8 space-y-4">
          {(pt ? [
            ['A caneta', 'O escritor deixa de ser autor do próprio texto.'],
            ['O contexto', 'A IA edita um parágrafo e esquece o restante do livro.'],
            ['O mundo', 'Personagens e lugares viram palavras mortas que a ferramenta não enxerga.'],
          ] : [
            ['The pen', 'The writer stops being the author of their own text.'],
            ['The context', 'The AI edits one paragraph and forgets the rest of the book.'],
            ['The world', 'Characters and places become dead words the tool cannot see.'],
          ]).map(([t, d], i) => (
            <div key={t} className="flex gap-4">
              <span className="font-display text-2xl" style={{ color: 'var(--detail-text)' }}>
                {`0${i + 1}`}
              </span>
              <div>
                <h3 className="font-display text-xl" style={{ color: 'var(--text)' }}>
                  {t}
                </h3>
                <p className="mt-1" style={{ color: 'var(--text-soft)' }}>
                  {d}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Beat>

      <Beat id="the-pen">
        <Eyebrow>{pt ? 'Movimento I · Uma proposta, não uma substituição' : 'Movement I · A proposal, not a replacement'}</Eyebrow>
        <h2 className="font-display mt-4 text-3xl leading-snug sm:text-4xl" style={{ color: 'var(--text)' }}>
          {pt ? 'Uma reescrita é uma proposta, nunca uma substituição.' : 'A rewrite is a proposal, never a replacement.'}
        </h2>
        <p className="mt-6 mb-10 text-lg leading-relaxed" style={{ color: 'var(--text-soft)' }}>
          {pt ? 'Selecione um trecho, invoque um perfil e o resultado volta de forma não destrutiva: o original riscado em vermelho, a proposta em verde logo abaixo, com a diferença exata de caracteres e as ações Aceitar ou Rejeitar. Rejeitar descarta a sugestão. Aceitar a transforma em texto simples. Até lá, nada do que você escreveu mudou.' : 'Select a span, invoke a profile, and the result comes back non-destructively: the original struck in red, the proposal in green below it, with the exact character delta and an Accept or Reject. Reject discards it. Accept flattens it to plain text. Until then, nothing you wrote has changed.'}
        </p>

        <LiveDiff />

        <div className="mt-14">
          <h3 className="font-display text-xl" style={{ color: 'var(--text)' }}>
            {pt ? 'A decisão por trás da decisão' : 'The decision behind the decision'}
          </h3>
          <p className="mt-3 text-lg leading-relaxed" style={{ color: 'var(--text-soft)' }}>
            {pt ? 'Só uma sugestão pode ficar pendente por vez, e o capítulo fica bloqueado enquanto ela existe. Isso parece uma escolha de simplicidade. Na verdade, é uma escolha de correção: duas reescritas simultâneas criam dependências de contexto impossíveis, em que a segunda edição lê um texto que a primeira está apagando. O bloqueio não é uma limitação do recurso. É a garantia de que ele é confiável.' : 'Only one suggestion can be pending at a time, and the chapter locks while it is. That looks like a simplicity choice. It is really a correctness one: two rewrites running at once create impossible context dependencies, where the second edit reads text the first is halfway through deleting. The lock is not a limitation of the feature. It is the guarantee that the feature is trustworthy.'}
          </p>
        </div>

        <div className="mt-10">
          <h3 className="font-display text-xl" style={{ color: 'var(--text)' }}>
            {pt ? 'O que quebrou primeiro' : 'What broke first'}
          </h3>
          <div className="mt-4 space-y-4">
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-soft)' }}>
              {pt ? <><span style={{ color: 'var(--accent)' }}>Diffs em nível de palavra</span> se dessincronizavam nas fronteiras entre parágrafos, e uma reescrita limpa aparecia como fragmentos embaralhados. Levei o diff para blocos inteiros, onde o mapa de deslocamento permanece fiel.</> : <><span style={{ color: 'var(--accent)' }}>Word-level diffs</span> desynced across paragraph boundaries, so a clean rewrite rendered as scrambled fragments. I stepped the diff up to whole blocks, where the offset map stays honest.</>}
            </p>
            <p className="text-lg leading-relaxed" style={{ color: 'var(--text-soft)' }}>
              {pt ? <>O <span style={{ color: 'var(--accent)' }}>ícone de status do índice</span> vinha de uma flag armazenada, e cada troca de página a reiniciava, então ele mentia o tempo todo. Recalculei a partir da verdade na tela: os hashes atuais dos blocos contra os armazenados. O indicador virou um fato, não uma flag.</> : <>The <span style={{ color: 'var(--accent)' }}>index status icon</span> was derived from a stored flag, and every page switch reset it, so it lied constantly. I recomputed it from the truth on screen: the current block hashes versus the stored ones. The indicator became a fact, not a flag.</>}
            </p>
          </div>
        </div>
      </Beat>

      <Beat id="the-context">
        <Eyebrow>{pt ? 'Movimento II · Contexto que acompanha' : 'Movement II · Context that keeps up'}</Eyebrow>
        <h2 className="font-display mt-4 text-3xl leading-snug sm:text-4xl" style={{ color: 'var(--text)' }}>
          {pt ? 'A IA lê o livro inteiro e relê quase nada dele.' : 'The AI reads the whole book, and re-reads almost none of it.'}
        </h2>
        <p className="mt-6 mb-10 text-lg leading-relaxed" style={{ color: 'var(--text-soft)' }}>
          {pt ? 'Para que uma reescrita se encaixe na história, o mecanismo precisa dos capítulos ao redor. Gerar novos embeddings de um romance a cada edição seria lento e caro, então a indexação é incremental por hash de conteúdo: cada bloco recebe um hash, e somente os blocos cujo texto realmente mudou recebem novos embeddings. Os demais mantêm seus vetores intactos.' : 'For a rewrite to fit the story, the engine needs the surrounding chapters. Re-embedding a novel on every edit would be slow and expensive, so indexing is incremental by content hash: each block is hashed, and only the blocks whose text actually changed are re-embedded. The rest keep their vectors untouched.'}
        </p>
        <HashStill pt={pt} />
      </Beat>

      <Beat id="the-world">
        <Eyebrow>{pt ? 'Movimento III · O mundo por trás das palavras' : 'Movement III · The world behind the words'}</Eyebrow>
        <h2 className="font-display mt-4 text-3xl leading-snug sm:text-4xl" style={{ color: 'var(--text)' }}>
          {pt ? 'Um nome na prosa é uma porta para o mundo.' : 'A name in the prose is a door into the world.'}
        </h2>
        <p className="mt-6 mb-10 text-lg leading-relaxed" style={{ color: 'var(--text-soft)' }}>
          {pt ? <>Personagens e lugares não deveriam ser texto inerte. Selecione um nome e um menu discreto oferece transformá-lo em uma entidade real, vinculá-lo a uma existente ou abri-lo na visão Worldbuild, tudo sem sair da página. O vínculo também funciona como um <span style={{ color: 'var(--accent)' }}>alias</span>, para que a IA reconheça o nome na próxima passagem.</> : <>Characters and places should not be inert text. Select a name and a quiet menu offers to make it a real entity, link it to an existing one, or open it in the worldbuilding view, all without leaving the page. The link doubles as an <span style={{ color: 'var(--accent)' }}>alias</span>, so the AI recognizes the name on its next pass.</>}
        </p>
        <WorldStill />
      </Beat>

      <Beat id="after-shipping">
        <Eyebrow>{pt ? 'Depois do lançamento' : 'After shipping'}</Eyebrow>
        <h2 className="font-display mt-4 text-3xl leading-snug sm:text-4xl" style={{ color: 'var(--text)' }}>
          {pt ? 'O trabalho continua quando alguém encontra o que ainda falta.' : 'The work continues when someone finds what is still missing.'}
        </h2>
        <p className="mt-6 text-lg leading-relaxed" style={{ color: 'var(--text-soft)' }}>
          {pt ? 'Kallamo não termina quando uma versão é lançada. Relatos, dúvidas e sugestões de quem realmente usa o produto viram uma forma de ver o que a tela sozinha não revela. Meu trabalho é fechar esse ciclo: investigar o sinal, decidir o escopo certo, entregar a resposta e voltar para confirmar o resultado.' : 'Kallamo does not end when a version ships. Reports, questions, and suggestions from people actually using it reveal what a screen alone cannot. My work is to close that loop: investigate the signal, choose the right scope, ship the response, and come back to confirm the result.'}
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {(pt ? [
            ['Raciocínio local', 'Um relato sobre respostas sem separação de reasoning revelou uma lacuna no parsing. A correção saiu em beta e foi validada pela mesma pessoa.'],
            ['Streaming', 'Uma sugestão tornou visível uma fricção real em respostas longas. O recurso já existia no plano, mas ganhou prioridade e chegou na 1.1.2.'],
            ['Compatibilidade de provedor', 'O erro de uma pessoa nova ao conectar um modelo atual expôs um parâmetro obsoleto e outro problema no formulário de perfil.'],
          ] : [
            ['Local reasoning', 'A report about responses without separated reasoning exposed a parsing gap. The fix shipped in beta and was verified by the same person.'],
            ['Streaming', 'A suggestion made a real friction in long responses visible. The feature was already planned, but it gained priority and shipped in 1.1.2.'],
            ['Provider compatibility', 'A new user hitting an error while connecting a current model exposed a deprecated parameter and a second issue in the profile form.'],
          ]).map(([title, body], index) => (
            <div key={title} className="rounded-xl p-5" style={{ background: 'color-mix(in srgb, var(--text) 4%, transparent)', border: '1px solid var(--hairline)' }}>
              <span className="font-display text-xl" style={{ color: 'var(--detail-text)' }}>{`0${index + 1}`}</span>
              <h3 className="font-display mt-5 text-xl" style={{ color: 'var(--text)' }}>{title}</h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>{body}</p>
            </div>
          ))}
        </div>
      </Beat>

      <Beat id="the-boundary">
        <Eyebrow>{pt ? 'Os limites importam' : 'The boundary matters'}</Eyebrow>
        <h2 className="font-display mt-4 text-3xl leading-snug sm:text-4xl" style={{ color: 'var(--text)' }}>
          {pt ? 'Privado por arquitetura. Confiável por escolha.' : 'Private by architecture. Reliable by choice.'}
        </h2>
        <p className="mt-6 text-lg leading-relaxed" style={{ color: 'var(--text-soft)' }}>
          {pt ? 'Confiança não é um selo colocado no fim do produto. Ela aparece nos limites que o sistema mantém: onde uma chave pode existir, o que o editor pode alterar, quais arquivos uma tela pode ler e como dados são protegidos antes de uma restauração. São decisões discretas, mas elas definem se uma ferramenta merece guardar o trabalho de alguém.' : 'Trust is not a badge added at the end of a product. It lives in the boundaries the system keeps: where a key may exist, what the editor may change, which files a screen may read, and how data is protected before a restore. These are quiet decisions, but they decide whether a tool deserves to hold someone\'s work.'}
        </p>
        <div className="mt-10 space-y-4">
          {(pt ? [
            ['Uma ponte, não acesso total', 'O renderer é isolado do Node e fala com o sistema por uma ponte IPC explícita, em vez de receber poder nativo por padrão.'],
            ['Chaves pertencem ao sistema da pessoa', 'Credenciais ficam no dispositivo e usam o armazenamento seguro do sistema operacional quando ele está disponível. As requisições seguem apenas para o provedor que a pessoa escolheu.'],
            ['Recuperar sem destruir', 'Um backup consistente acontece antes da restauração. O banco importado é validado, preparado separadamente e só assume o lugar do atual após reiniciar.'],
          ] : [
            ['A bridge, not full access', 'The renderer is isolated from Node and talks to the system through an explicit IPC bridge instead of receiving native power by default.'],
            ['Keys belong to the person using the app', 'Credentials stay on-device and use operating-system secure storage where available. Requests go only to the provider the person chose.'],
            ['Recover without destroying', 'A consistent backup happens before restore. The imported database is validated, staged separately, and only takes the current database\'s place after restart.'],
          ]).map(([title, body]) => (
            <div key={title} className="grid gap-2 rounded-xl p-5 sm:grid-cols-[12rem_1fr] sm:gap-6" style={{ borderLeft: '2px solid var(--detail)', background: 'color-mix(in srgb, var(--text) 3%, transparent)' }}>
              <h3 className="font-display text-xl" style={{ color: 'var(--text)' }}>{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>{body}</p>
            </div>
          ))}
        </div>
      </Beat>

      <Beat id="result">
        <Eyebrow>{pt ? 'O escritor continua com a caneta' : 'The writer keeps the pen'}</Eyebrow>
        <p className="mt-4 text-lg leading-relaxed" style={{ color: 'var(--text-soft)' }}>
          {pt ? 'O mecanismo agora vive dentro do manuscrito. Ele vê os capítulos vizinhos, conhece o mundo e nunca sobrescreve uma palavra que o escritor não aprovou. A IA trabalha com o autor. Essa é a tese de tudo o que construo.' : 'The engine now lives inside the manuscript. It sees the neighbouring chapters, it knows the world, and it never once overwrites a word the writer did not approve. The AI works with the author, which is the whole thesis of everything I build.'}
        </p>
        <div className="mt-8 flex flex-col items-start gap-5">
          <a
            href="https://kallamo.github.io"
            target="_blank"
            rel="noreferrer"
            className="link-quiet inline-flex items-center gap-2 text-base"
            style={{ color: 'var(--accent)', ['--underline' as string]: 'var(--accent)' }}
          >
            {pt ? 'Conheça o Kallamo' : 'Visit Kallamo'} <span aria-hidden>↗</span>
          </a>
          <button
            onClick={goHome}
            className="link-quiet inline-flex items-center gap-2 text-base"
            style={{ color: 'var(--accent)', ['--underline' as string]: 'var(--accent)' }}
          >
            {pt ? 'Voltar ao trabalho' : 'Back to the work'} <span aria-hidden>&rarr;</span>
          </button>
        </div>
      </Beat>
        </div>
      </div>
    </main>
  )
}
