import { useState } from 'react'
import './index.css'
import logo from './assets/logo.svg'

const NPM = 'https://www.npmjs.com/package/@kinetnode/versioner'
const NPM_CLI = 'https://www.npmjs.com/package/@kinetnode/versioner-cli'
const GITHUB = 'https://github.com/Carlos-iso/versioner'

const NAV = [
  ['#comecar', 'Começar'],
  ['#versao', 'Versão'],
  ['#comandos', 'Comandos'],
  ['#cli', 'CLI interativo'],
]

const STEPS = [
  ['Instale o CLI', 'npm install -g @kinetnode/versioner'],
  ['Na pasta do projeto, inicialize', 'versioner init'],
  ['Publique a primeira release', 'versioner build "primeira release"'],
]

const COMMAND_GROUPS = [
  {
    title: 'Release',
    items: [
      { cmd: 'build "msg"', alias: 'b', desc: 'Incrementa a build e publica', example: 'versioner build "Corrige login"' },
      { cmd: 'minor "msg"', alias: 'm', desc: 'Incrementa minor e build', example: 'versioner minor "Adiciona filtros na busca"' },
      { cmd: 'major "msg"', alias: 'M', desc: 'Incrementa major, zera minor', example: 'versioner major "Nova arquitetura" --tag' },
    ],
  },
  {
    title: 'Branches',
    items: [
      { cmd: 'branch [nome]', alias: 'br', desc: 'Lista, ou cria e troca', example: 'versioner branch feature/login --push', isNew: true },
      { cmd: 'merge <branch>', desc: 'Traz uma branch para a atual', example: 'versioner merge feature/login' },
      { cmd: 'pull', alias: 'p', desc: 'Atualiza do remoto com rebase', example: 'versioner pull --merge' },
    ],
  },
  {
    title: 'Projeto',
    items: [
      { cmd: 'init', alias: 'i', desc: 'Prepara o projeto', example: 'versioner init --yes' },
      { cmd: 'status', alias: 's', desc: 'Versão e estado do Git', example: 'versioner status' },
      { cmd: 'version', alias: 'v', desc: 'Versão atual', example: 'versioner version' },
      { cmd: 'sync', alias: 'sy', desc: 'Reaplica a versão nos arquivos', example: 'versioner sync --ws=all' },
      { cmd: 'log', alias: 'lg', desc: 'Commits recentes', example: 'versioner log --limit=30' },
      { cmd: 'changelog', alias: 'cl', desc: 'Gera o CHANGELOG.md', example: 'versioner changelog' },
      { cmd: 'help', alias: 'h', desc: 'Ajuda de um comando', example: 'versioner help branch' },
    ],
  },
]

const FLAGS = [
  { flag: '--branch=nome', desc: 'Faz a release na branch informada, criando se não existir', example: 'versioner build "msg" --branch=feature/login', isNew: true },
  { flag: '--dry-run', desc: 'Simula tudo sem gravar', example: 'versioner build "msg" --dry-run' },
  { flag: '--no-push', desc: 'Faz o commit e não envia', example: 'versioner build "msg" --no-push' },
  { flag: '--force-push', desc: 'Push forçado depois de um reset manual', example: 'versioner build "msg" --force-push' },
  { flag: '--no-git', desc: 'Só altera os arquivos', example: 'versioner build "msg" --no-git' },
  { flag: '--no-version', desc: 'Commit e push sem mudar a versão', example: 'versioner build "Docs" --no-version' },
  { flag: '--changelog', desc: 'Gera o CHANGELOG.md antes do commit', example: 'versioner build "msg" --changelog' },
  { flag: '--tag', desc: 'Cria a tag Git da release', example: 'versioner build "msg" --tag' },
]

const VERSION_ROWS = [
  { cmd: 'build', parts: ['1', '4', '273'], changed: [2], desc: 'Sobe em toda release e nunca zera. É o total de releases do projeto.' },
  { cmd: 'minor', parts: ['1', '5', '273'], changed: [1, 2], desc: 'Pequenas evoluções. Volta a zero quando sai um major.' },
  { cmd: 'major', parts: ['2', '0', '273'], changed: [0, 1, 2], desc: 'Marcos: primeira versão pública, reescrita, nova arquitetura.' },
]

const CLI_ITEMS = [
  ['Build', 'Incrementa a build e publica'],
  ['Minor', 'Incrementa minor + build'],
  ['Major', 'Incrementa major, zera minor'],
  ['Status', 'Versão e estado do Git'],
  ['Version', 'Mostra a versão atual'],
  ['Changelog', 'Gera o CHANGELOG.md'],
]

function Copy({ text }) {
  const [state, setState] = useState('copiar')

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text)
      setState('copiado')
    } catch {
      setState('não copiou')
    }
    setTimeout(() => setState('copiar'), 1500)
  }

  return (
    <div className="flex max-w-full items-stretch rounded-sm border border-line font-mono text-[13px]">
      <code className="min-w-0 flex-1 cursor-text select-all break-words px-4 py-3">{text}</code>
      <button type="button" onClick={handleCopy} aria-live="polite" className="shrink-0 border-l border-line px-3 text-muted hover:text-accent">
        {state}
      </button>
    </div>
  )
}

function Example({ text, children }) {
  return (
    <span className="group relative inline-block" tabIndex={0}>
      {children}
      <span role="tooltip" className="pointer-events-none invisible absolute bottom-full left-0 z-20 mb-2 w-max max-w-[min(22rem,80vw)] border border-line bg-raised px-3 py-2 font-mono text-xs text-ink group-hover:visible group-focus:visible">
        <span className="text-muted">$ </span>{text}
      </span>
    </span>
  )
}

function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="border-t border-line py-20">
      <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
          {intro && <p className="mt-3 leading-relaxed text-muted">{intro}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

function New() {
  return <span className="ml-2 font-mono text-xs text-accent">novo</span>
}

function Out({ children }) {
  return <div className="text-muted"><span aria-hidden="true">✔ </span>{children}</div>
}

function Terminal() {
  return (
    <div className="border border-line bg-raised font-mono text-[13px] leading-7">
      <div className="border-b border-line px-5 py-2 text-muted">~/meu-app (main)</div>
      <div className="cursor-text overflow-x-auto whitespace-nowrap px-5 py-4">
        <div><span className="text-muted">$ </span>versioner build "Corrige login"</div>
        <div className="mt-3">▌ Versioner · build</div>
        <Out>Configuração carregada.</Out>
        <Out>Versão 1.4.272 → <span className="text-accent">1.4.273</span></Out>
        <Out>&nbsp;&nbsp;package.json → version</Out>
        <Out>&nbsp;&nbsp;git add .</Out>
        <Out>&nbsp;&nbsp;git commit -m "v1.4.273 - Corrige login"</Out>
        <Out>&nbsp;&nbsp;git push</Out>
        <div className="mt-3"><span className="text-muted">$ </span><span className="cursor-blink" aria-hidden="true" /></div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
        <a href="#" className="flex items-center gap-3 font-mono font-semibold">
          <img src={logo} alt="" className="h-8 w-8" />
          versioner
        </a>
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
          {NAV.map(([href, label]) => (
            <a key={href} href={href} className="hover:text-ink">{label}</a>
          ))}
          <a href={NPM} target="_blank" rel="noreferrer" className="hover:text-ink">npm ↗</a>
          <a href={GITHUB} target="_blank" rel="noreferrer" className="hover:text-ink">GitHub ↗</a>
        </nav>
      </header>

      <main>
        <div className="grid items-center gap-12 py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-24">
          <div className="min-w-0">
            <h1 className="text-balance text-4xl font-semibold leading-[1.15] tracking-tight xl:text-5xl">
              Versione, faça o commit e envie com um comando.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              O Versioner atualiza a versão nos arquivos do projeto e cuida do Git, na branch em que você está.
            </p>
            <div className="mt-8">
              <Copy text="npm install -g @kinetnode/versioner" />
            </div>
            <p className="mt-3 text-sm text-muted">Node.js 18 ou superior e Git. Sem dependências externas.</p>
          </div>
          <div className="min-w-0"><Terminal /></div>
        </div>

        <Section id="comecar" title="Começar" intro="Do zero à primeira release.">
          <ol className="space-y-8">
            {STEPS.map(([label, cmd], index) => (
              <li key={cmd}>
                <p className="mb-3"><span className="mr-3 font-mono text-muted">{index + 1}</span>{label}</p>
                <Copy text={cmd} />
              </li>
            ))}
          </ol>
          <p className="mt-8 leading-relaxed text-muted">
            Sem o Versioner, cada release é editar o <code>package.json</code> e o <code>app.json</code> à mão e depois rodar <code>git add</code>, <code>git commit</code> e <code>git push</code>.
          </p>
        </Section>

        <Section id="versao" title="O número da versão" intro="Partindo de 1.4.272, cada comando muda uma parte diferente.">
          <dl>
            {VERSION_ROWS.map(({ cmd, parts, changed, desc }) => (
              <div key={cmd} className="grid gap-2 border-b border-line py-6 first:pt-0 sm:grid-cols-[5rem_10rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                <dt className="font-mono">{cmd}</dt>
                <dd className="font-mono text-3xl tabular-nums">
                  {parts.map((part, i) => (
                    <span key={i}>
                      {i > 0 && <span className="text-muted">.</span>}
                      <span className={changed.includes(i) ? 'text-accent' : 'text-muted'}>{part}</span>
                    </span>
                  ))}
                </dd>
                <dd className="leading-relaxed text-muted">{desc}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            O formato continua válido como <code>x.y.z</code>. Para seguir o SemVer, use <code>"semver": true</code> na configuração.
          </p>
        </Section>

        <Section id="comandos" title="Comandos" intro="Passe o mouse ou use Tab sobre um comando para ver um exemplo.">
          <div className="space-y-12">
            {COMMAND_GROUPS.map(({ title, items }) => (
              <div key={title}>
                <h3 className="mb-2 font-semibold">{title}</h3>
                <ul>
                  {items.map(({ cmd, alias, desc, example, isNew }) => (
                    <li key={cmd} className="grid grid-cols-[minmax(0,1fr)_2.5rem] gap-x-4 gap-y-1 border-b border-line py-3 text-sm sm:grid-cols-[15rem_minmax(0,1fr)_2.5rem]">
                      <div>
                        <Example text={example}>
                          <code>versioner {cmd}</code>
                        </Example>
                      </div>
                      <p className="order-3 col-span-2 text-muted sm:order-none sm:col-span-1">{desc}{isNew && <New />}</p>
                      <code className="text-right text-muted" title={alias ? 'alias' : undefined}>{alias}</code>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="mb-2 font-semibold">Flags de release</h3>
              <ul>
                {FLAGS.map(({ flag, desc, example, isNew }) => (
                  <li key={flag} className="grid gap-x-4 gap-y-1 border-b border-line py-3 text-sm sm:grid-cols-[15rem_minmax(0,1fr)]">
                    <div>
                      <Example text={example}><code>{flag}</code></Example>
                    </div>
                    <p className="text-muted">{desc}{isNew && <New />}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="cli" title="CLI interativo" intro="O versioner-cli abre um menu no terminal, feito com o cliplay. Você escolhe com as setas em vez de digitar o comando.">
          <div className="border border-line bg-raised font-mono text-[13px]">
            <div className="overflow-x-auto whitespace-nowrap px-5 py-4">
              <div>▌ Versioner Cli <span className="text-muted">v0.0.2</span></div>
              <ul className="my-3 border-y border-line py-2 leading-7">
                {CLI_ITEMS.map(([label, desc], index) => (
                  <li key={label} className={index === 0 ? 'text-accent' : ''}>
                    <span className="inline-block w-5" aria-hidden="true">{index === 0 ? '❯' : ''}</span>
                    <span className="inline-block w-28">{label}</span>
                    <span className="text-muted">{desc}</span>
                  </li>
                ))}
              </ul>
              <div className="text-muted">↑↓ navegar · enter selecionar · / filtrar · r recarregar · q sair</div>
            </div>
          </div>
          <div className="mt-6">
            <Copy text="npm install -g @kinetnode/versioner-cli" />
          </div>
          <a href={NPM_CLI} target="_blank" rel="noreferrer" className="mt-4 inline-block underline underline-offset-4 hover:text-accent">
            versioner-cli no npm ↗
          </a>
        </Section>
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-8 text-sm text-muted">
        <span className="font-mono">@kinetnode/versioner · MIT</span>
        <div className="flex gap-6">
          <a href={NPM} target="_blank" rel="noreferrer" className="hover:text-ink">npm ↗</a>
          <a href={GITHUB} target="_blank" rel="noreferrer" className="hover:text-ink">GitHub ↗</a>
        </div>
      </footer>
    </div>
  )
}
