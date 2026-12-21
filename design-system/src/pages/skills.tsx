import { Check, Copy } from 'lucide-react'
import { useState, type ComponentType } from 'react'
import { Badge, Button, Dropdown, Tabs } from 'design-system-base'
import { Markdown } from '../docs/markdown'
import { PageHeader, SectionTitle, useCopy } from '../docs/ui'

// Skills are read straight from .agents/skills, the folder coding agents load them from.
// Add, edit or remove a skill there and this section follows.
const raw = import.meta.glob(['../../../.agents/skills/*/*.md', '../../../.agents/skills/*/references/*.md'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const SKIP = new Set(['NOTICE.md', 'LICENSE.md', 'CHANGELOG.md'])

export type SkillFile = { path: string; body: string }
export type Skill = {
  name: string
  description: string
  folder?: string
  manual: boolean
  version?: string
  files: SkillFile[]
}

function unquote(v: string) {
  const s = v.trim()
  return /^(['"]).*\1$/.test(s) ? s.slice(1, -1) : s
}

function frontmatter(src: string) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  const meta: Record<string, string> = {}
  if (!m) return { meta, body: src }
  let block = ''
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^\s*([\w-]+):\s*(.*)$/)
    if (block && /^\s+\S/.test(line)) {
      meta[block] = (meta[block] ? meta[block] + ' ' : '') + line.trim()
      continue
    }
    block = ''
    if (!kv) continue
    const [, key, value] = kv
    if (/^[>|][+-]?$/.test(value.trim())) {
      block = key
      meta[key] = ''
    } else if (!(key in meta)) {
      meta[key] = unquote(value)
    }
  }
  return { meta, body: src.slice(m[0].length) }
}

function order(path: string) {
  if (path === 'SKILL.md') return 0
  if (!path.includes('/')) return 1
  return 2
}

function load(): Skill[] {
  const byName = new Map<string, Map<string, string>>()
  for (const [key, source] of Object.entries(raw)) {
    const rel = key.split('/.agents/skills/')[1]
    if (!rel) continue
    const [name, ...rest] = rel.split('/')
    const path = rest.join('/')
    if (SKIP.has(path)) continue
    if (!byName.has(name)) byName.set(name, new Map())
    byName.get(name)!.set(path, source)
  }
  const skills: Skill[] = []
  for (const [folder, files] of byName) {
    const main = files.get('SKILL.md')
    if (main === undefined) continue
    const { meta } = frontmatter(main)
    skills.push({
      name: meta.name || folder,
      description: meta.description ?? '',
      folder: meta.folder || meta.category,
      manual: meta['disable-model-invocation'] === 'true',
      version: meta.version,
      files: [...files.entries()]
        .map(([path, source]) => ({ path, body: frontmatter(source).body }))
        .sort((a, b) => order(a.path) - order(b.path) || a.path.localeCompare(b.path)),
    })
  }
  return skills.sort((a, b) => a.name.localeCompare(b.name))
}

export const SKILLS = load()

const INSTALL = 'npx skills@latest add <source>'

// Folders on the overview. A skill can choose its own with `folder:` in its frontmatter;
// otherwise it goes where this map puts it, and anything new lands in "More skills".
type FolderTint = 'lilac' | 'peach' | 'mint' | 'sky'
const FOLDERS: { title: string; tint: FolderTint; skills: string[] }[] = [
  { title: 'Motion', tint: 'lilac', skills: ['animate', 'choreograph', 'gestures', 'animation-performance'] },
  { title: 'Review', tint: 'peach', skills: ['review-animations', 'find-animation-opportunities', 'animation-vocabulary'] },
  { title: 'Craft', tint: 'mint', skills: ['emil-design-eng', 'stageshow'] },
  {
    title: 'Taste',
    tint: 'sky',
    skills: [
      'impeccable',
      'web-design-guidelines',
      'anti-ui-slop',
      'make-interfaces-feel-better',
      'design-taste-frontend',
      'affectui',
      'ux-writing',
    ],
  },
]

function folders() {
  const placed = new Set<string>()
  const out = FOLDERS.map((f) => ({ ...f, items: [] as Skill[] }))
  for (const s of SKILLS) {
    const own = s.folder && out.find((f) => f.title.toLowerCase() === s.folder!.toLowerCase())
    const home = own || out.find((f) => f.skills.includes(s.name))
    if (home) {
      home.items.push(s)
      placed.add(s.name)
    } else if (s.folder) {
      out.push({ title: s.folder, tint: 'sky', skills: [], items: [s] })
      placed.add(s.name)
    }
  }
  const rest = SKILLS.filter((s) => !placed.has(s.name))
  if (rest.length) out.push({ title: 'More skills', tint: 'sky', skills: [], items: rest })
  return out
    .filter((f) => f.items.length)
    .map((f) => ({ ...f, items: f.items.sort((a, b) => f.skills.indexOf(a.name) - f.skills.indexOf(b.name)) }))
}

// Show at most this many files sticking out of a folder; the count on the front stays true.
const PEEK = 4

function Folder({ title, tint, items }: { title: string; tint: FolderTint; items: Skill[] }) {
  const shown = items.slice(0, PEEK)
  const id = `ds-folder-${title.toLowerCase().replace(/\W+/g, '-')}`
  return (
    <article className="ds-folder" data-tint={tint} aria-labelledby={id} style={{ ['--files' as string]: shown.length }}>
      <ol className="ds-folder__files">
        {shown.map((s, i) => (
          <li key={s.name} className="ds-folder__file" style={{ ['--i' as string]: i, ['--from-front' as string]: shown.length - 1 - i }}>
            <a className="ds-file" href={`#/skills/${s.name}`} title={s.description}>
              <span className="ds-file__name">
                {s.name}
                {s.manual && <span className="ds-file__tag">Manual</span>}
              </span>
              <span className="ds-file__source">
                SKILL.md <span aria-hidden="true">→</span>
              </span>
            </a>
          </li>
        ))}
      </ol>
      <div className="ds-folder__front">
        <h3 id={id} className="ds-folder__name">
          {title}
        </h3>
        <span className="ds-folder__count">
          {items.length} {items.length === 1 ? 'skill' : 'skills'}
        </span>
      </div>
    </article>
  )
}

export function SkillsOverview() {
  const { copied, copy } = useCopy()
  return (
    <>
      <PageHeader
        title="Skills"
        lead="Instructions that teach coding agents how to work in this design system. Each one lives in .agents/skills, where agents load it from, and this section renders the same files."
      />
      {SKILLS.length ? (
        <div className="ds-folders">
          {folders().map((f) => (
            <Folder key={f.title} {...f} />
          ))}
        </div>
      ) : (
        <p className="ds-prose">No skills yet. Add one to .agents/skills/&lt;name&gt;/SKILL.md.</p>
      )}
      <section className="ds-block">
        <SectionTitle>All skills</SectionTitle>
        <div className="ds-skills">
          {SKILLS.map((s) => (
            <a key={s.name} href={`#/skills/${s.name}`} className="ds-skill">
              <span className="ds-skill__name">
                {s.name}
                {s.manual && <Badge>Manual</Badge>}
              </span>
              <span className="ds-skill__desc">{s.description}</span>
            </a>
          ))}
        </div>
      </section>
      <section className="ds-block">
        <SectionTitle>Add a skill</SectionTitle>
        <p className="ds-prose">
          Install from a repository or a site with the skills CLI and choose the project scope, so the files land in .agents/skills. They appear here on the next reload. Add folder: &lt;name&gt; to a skill's frontmatter to file it.
        </p>
        <div className="ds-skill-install">
          <code>{INSTALL}</code>
          <Button variant="ghost" size="sm" onClick={() => copy(INSTALL)} icon={copied === INSTALL ? <Check /> : <Copy />}>
            {copied === INSTALL ? 'Copied' : 'Copy'}
          </Button>
        </div>
      </section>
    </>
  )
}

function label(path: string) {
  return path.replace(/^references\//, '').replace(/\.md$/, '')
}

function SkillPage({ skill }: { skill: Skill }) {
  const [path, setPath] = useState(skill.files[0]?.path ?? 'SKILL.md')
  const file = skill.files.find((f) => f.path === path) ?? skill.files[0]
  const options = Object.fromEntries(skill.files.map((f) => [f.path, f.path === 'SKILL.md' ? 'Skill' : label(f.path)]))

  const resolve = (href: string) => {
    const clean = href.replace(/^\.\//, '').split('#')[0]
    const hit = skill.files.find((f) => f.path === clean || f.path === `references/${clean}`)
    if (hit) return () => setPath(hit.path)
    const other = SKILLS.find((s) => clean === `../${s.name}/SKILL.md` || clean === `../${s.name}`)
    if (other) return () => (window.location.hash = `#/skills/${other.name}`)
    return undefined
  }

  return (
    <>
      <PageHeader title={skill.name} lead={skill.description} />
      <div className="ds-skill-meta">
        <span>
          <span className="ds-skill-meta__key">Folder</span>
          <code>.agents/skills/{skill.name}</code>
        </span>
        <span>
          <span className="ds-skill-meta__key">Runs</span>
          {skill.manual ? 'When called by name' : 'Automatically when a task matches'}
        </span>
        {skill.version && (
          <span>
            <span className="ds-skill-meta__key">Version</span>
            {skill.version}
          </span>
        )}
      </div>
      {skill.files.length > 1 && (
        <div className="ds-skill-files">
          {skill.files.length <= 4 ? (
            <Tabs value={file.path} onChange={setPath} items={skill.files.map((f) => ({ value: f.path, label: options[f.path] }))} />
          ) : (
            <Dropdown label="File" value={file.path} options={options} onChange={setPath} />
          )}
        </div>
      )}
      <article className="ds-skill-doc">{file && <Markdown key={file.path} source={file.body} resolve={resolve} />}</article>
    </>
  )
}

export const SKILL_PAGES: { slug: string; title: string; Component: ComponentType }[] = SKILLS.map((skill) => ({
  slug: `skills/${skill.name}`,
  title: skill.name,
  Component: () => <SkillPage skill={skill} />,
}))
