import onboardingBg from '../assets/onboarding-bg.svg'
import { Logotype } from './Logotype'
import { useLanguage } from '../useLanguage'

const SAFFRON = '#eac435'
const IVORY = '#f5f9e9'
const PERIWINKLE = '#9381ff'

/*
  Kallamo keeps its own night palette because this is an excerpt of the product,
  not a portfolio skin applied to it. Letting the surrounding site change while
  this frame stays fixed makes it read as a piece of the project's identity
  placed inside the portfolio.
*/
export function FeaturedWork() {
  const { language } = useLanguage()
  const pt = language === 'pt-BR'
  return (
    <section id="featured" className="w-full px-4 pt-2 pb-12 sm:px-6 sm:pt-4 sm:pb-16">
      <div
        className="relative min-h-[38rem] w-full overflow-hidden rounded-2xl"
        style={{ border: `1px solid ${PERIWINKLE}33` }}
      >
        <img
          src={onboardingBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: 'right top' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(3,21,29,0) 35%, rgba(3,21,29,0.55) 75%)',
          }}
        />

        <a
          href="https://kallamo.github.io"
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-12 left-[28%] z-10 hidden items-center gap-2 rounded-full border border-[#9381ff]/80 bg-[#03151d]/70 px-4 py-2 text-sm text-[#f5f9e9] transition-[background,color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#eac435] hover:bg-[#eac435] hover:text-[#04000f] sm:inline-flex"
        >
          {pt ? 'Conheça o Kallamo' : 'Visit Kallamo'} <span aria-hidden>{'↗'}</span>
        </a>

        <div className="relative flex min-h-[38rem] items-center justify-end px-6 sm:px-14">
          <div className="max-w-md">
            <p
              className="text-xs tracking-[0.22em] uppercase"
              style={{ color: SAFFRON }}
            >
              {pt ? 'Trabalho em destaque' : 'Featured work'}
            </p>

            <h2 className="mt-2">
              <Logotype className="h-16 w-auto sm:h-20" fill={SAFFRON} />
            </h2>
            <p
              className="font-display mt-3 text-2xl leading-snug sm:text-[1.7rem]"
              style={{ color: IVORY }}
            >
              {pt ? 'Um estúdio de IA onde você cria as mentes, as ancora no seu mundo e continua com a caneta.' : 'An AI studio where you build the minds, ground them in your world, and keep the pen.'}
            </p>

            <div
              className="mt-4 space-y-2 text-[0.95rem] leading-relaxed"
              style={{ color: `${IVORY}c2` }}
            >
              <p>
                {pt ? 'Eu o projetei e construí de ponta a ponta. Crie perfis de IA para qualquer papel, alimente-os com seus próprios documentos por meio de um mecanismo RAG local e conecte-os em fluxos de várias etapas.' : 'I designed and built it end to end. Build AI profiles for any role, feed them your own documents through a local RAG engine, and chain them into multi-step workflows.'}
              </p>
              <p>
                {pt ? 'Escreva um romance, conduza uma campanha de RPG de mesa, construa um mundo ou revise uma pilha de documentos.' : 'Write a novel, run a tabletop campaign, build a world, or review a stack of documents.'}
              </p>
              <p>{pt ? 'Tudo funciona na sua máquina, com a sua própria chave.' : 'Everything runs on your machine, with your own key.'}</p>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2">
              {(pt ? ['Perfis de IA', 'RAG local', 'Fluxos encadeados', 'Privado e local'] : ['AI Profiles', 'Local RAG', 'Workflow chaining', 'Private & local']).map((chip) => (
                <li
                  key={chip}
                  className="rounded-full px-3 py-1 text-xs"
                  style={{ border: `1px solid ${PERIWINKLE}80`, color: PERIWINKLE }}
                >
                  {chip}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href="#writing-desk"
                className="link-quiet group inline-flex items-center gap-2 text-[0.95rem]"
                style={{ color: SAFFRON, ['--underline' as string]: SAFFRON }}
              >
                {pt ? 'Explore o estudo de caso' : 'Explore the case study'}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </a>

              <a
                href="https://kallamo.github.io"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#9381ff]/80 bg-[#03151d]/70 px-3.5 py-1.5 text-sm text-[#f5f9e9] transition-[background,color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#eac435] hover:bg-[#eac435] hover:text-[#04000f] sm:hidden"
              >
                {pt ? 'Conheça o Kallamo' : 'Visit Kallamo'} <span aria-hidden>{'↗'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
