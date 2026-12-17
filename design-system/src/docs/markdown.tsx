import { Fragment, type ReactNode } from 'react'

// A small Markdown renderer for skill files: headings, paragraphs, lists, code, quotes, tables.
// It builds React elements, so nothing in a file is injected as HTML.

type Block =
  | { t: 'h'; level: number; text: string }
  | { t: 'p'; text: string }
  | { t: 'code'; lang: string; text: string }
  | { t: 'quote'; blocks: Block[] }
  | { t: 'list'; ordered: boolean; start: number; items: Block[][] }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'hr' }

const LIST = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/
const FENCE = /^\s*(```+|~~~+)\s*([\w+-]*)/
const HEADING = /^(#{1,6})\s+(.*?)\s*#*\s*$/
const RULE = /^\s*([-*_])(\s*\1){2,}\s*$/

const indent = (line: string) => line.match(/^\s*/)![0].replace(/\t/g, '  ').length

function dedent(lines: string[]) {
  const widths = lines.filter((l) => l.trim()).map(indent)
  const n = widths.length ? Math.min(...widths) : 0
  return lines.map((l) => l.replace(/\t/g, '  ').slice(n))
}

function cells(line: string) {
  const parts = line.replace(/\\\|/g, '\u0000').trim().replace(/^\|/, '').replace(/\|$/, '').split('|')
  return parts.map((c) => c.replace(/\u0000/g, '|').trim())
}

const isTable = (lines: string[], i: number) =>
  lines[i].includes('|') && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(lines[i + 1])

const startsBlock = (lines: string[], i: number) =>
  FENCE.test(lines[i]) || HEADING.test(lines[i]) || RULE.test(lines[i]) || /^\s*>/.test(lines[i]) || LIST.test(lines[i]) || isTable(lines, i)

export function parse(src: string): Block[] {
  return blocks(src.replace(/\r\n?/g, '\n').split('\n'))
}

function blocks(lines: string[]): Block[] {
  const out: Block[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i++
      continue
    }

    const fence = line.match(FENCE)
    if (fence) {
      const body: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith(fence[1])) body.push(lines[i++])
      i++
      out.push({ t: 'code', lang: fence[2], text: dedent(body).join('\n') })
      continue
    }

    const h = line.match(HEADING)
    if (h) {
      out.push({ t: 'h', level: h[1].length, text: h[2] })
      i++
      continue
    }

    if (RULE.test(line)) {
      out.push({ t: 'hr' })
      i++
      continue
    }

    if (/^\s*>/.test(line)) {
      const body: string[] = []
      while (i < lines.length && /^\s*>/.test(lines[i])) body.push(lines[i++].replace(/^\s*>\s?/, ''))
      out.push({ t: 'quote', blocks: blocks(body) })
      continue
    }

    if (isTable(lines, i)) {
      const head = cells(line)
      i += 2
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) rows.push(cells(lines[i++]))
      out.push({ t: 'table', head, rows })
      continue
    }

    const first = line.match(LIST)
    if (first) {
      const base = indent(line)
      const ordered = /\d/.test(first[2])
      const items: string[][] = []
      while (i < lines.length) {
        const l = lines[i]
        const m = l.match(LIST)
        if (m && indent(l) === base && /\d/.test(m[2]) === ordered) {
          items.push([m[3]])
          i++
          continue
        }
        if (!l.trim()) {
          let j = i + 1
          while (j < lines.length && !lines[j].trim()) j++
          const n = lines[j]
          const sibling = n !== undefined && LIST.test(n) && indent(n) === base
          if (n !== undefined && (indent(n) > base || sibling)) {
            items[items.length - 1].push('')
            i++
            continue
          }
          break
        }
        if (indent(l) > base) {
          items[items.length - 1].push(l)
          i++
          continue
        }
        const prevBlank = !lines[i - 1]?.trim()
        if (!prevBlank && !startsBlock(lines, i)) {
          items[items.length - 1].push(l)
          i++
          continue
        }
        break
      }
      out.push({
        t: 'list',
        ordered,
        start: ordered ? parseInt(first[2], 10) : 1,
        items: items.map(([head, ...rest]) => blocks([head, ...dedent(rest)])),
      })
      continue
    }

    const para: string[] = []
    while (i < lines.length && lines[i].trim() && (para.length === 0 || !startsBlock(lines, i))) para.push(lines[i++].trim())
    out.push({ t: 'p', text: para.join(' ') })
  }
  return out
}

export type LinkResolver = (href: string) => (() => void) | undefined

const INLINE =
  /(`+)([\s\S]*?[^`])\1(?!`)|\*\*([^*]+?)\*\*|__([^_]+?)__|\*([^*\s][^*]*?)\*|(?<![\w\\])_([^_\s][^_]*?)_(?!\w)|\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)|<(https?:\/\/[^>\s]+)>/g

function inline(text: string, resolve?: LinkResolver): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  let k = 0
  for (const m of text.matchAll(INLINE)) {
    const at = m.index ?? 0
    if (at > last) out.push(text.slice(last, at))
    last = at + m[0].length
    const key = k++
    if (m[1]) out.push(<code key={key}>{m[2].trim()}</code>)
    else if (m[3] ?? m[4]) out.push(<strong key={key}>{inline(m[3] ?? m[4], resolve)}</strong>)
    else if (m[5] ?? m[6]) out.push(<em key={key}>{inline(m[5] ?? m[6], resolve)}</em>)
    else if (m[7]) out.push(link(key, m[8], inline(m[7], resolve), resolve))
    else if (m[9]) out.push(link(key, m[9], m[9], resolve))
  }
  if (last < text.length) out.push(text.slice(last))
  return out.map((n) => (typeof n === 'string' ? n.replace(/\\([\\`*_{}[\]()#+\-.!|>])/g, '$1') : n))
}

function link(key: number, href: string, children: ReactNode, resolve?: LinkResolver) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a key={key} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    )
  }
  const open = resolve?.(href)
  if (open) {
    return (
      <a
        key={key}
        href="#"
        onClick={(e) => {
          e.preventDefault()
          open()
        }}
      >
        {children}
      </a>
    )
  }
  return <span key={key} className="ds-md__ref">{children}</span>
}

function render(list: Block[], resolve?: LinkResolver): ReactNode[] {
  return list.map((b, i) => {
    switch (b.t) {
      case 'h': {
        const Tag = `h${Math.min(b.level + 1, 6)}` as 'h2'
        return <Tag key={i}>{inline(b.text, resolve)}</Tag>
      }
      case 'p':
        return <p key={i}>{inline(b.text, resolve)}</p>
      case 'code':
        return (
          <pre key={i} className="ds-md__code" data-lang={b.lang || undefined}>
            <code>{b.text}</code>
          </pre>
        )
      case 'quote':
        return <blockquote key={i}>{render(b.blocks, resolve)}</blockquote>
      case 'hr':
        return <hr key={i} />
      case 'table':
        return (
          <div key={i} className="ds-md__table">
            <table>
              <thead>
                <tr>
                  {b.head.map((c, j) => (
                    <th key={j}>{inline(c, resolve)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, j) => (
                  <tr key={j}>
                    {b.head.map((_, n) => (
                      <td key={n}>{inline(r[n] ?? '', resolve)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      case 'list': {
        const items = b.items.map((item, j) => <li key={j}>{render(item, resolve)}</li>)
        return b.ordered ? (
          <ol key={i} start={b.start}>
            {items}
          </ol>
        ) : (
          <ul key={i}>{items}</ul>
        )
      }
    }
  })
}

export function Markdown({ source, resolve }: { source: string; resolve?: LinkResolver }) {
  return <div className="ds-md">{render(parse(source), resolve).map((n, i) => <Fragment key={i}>{n}</Fragment>)}</div>
}
