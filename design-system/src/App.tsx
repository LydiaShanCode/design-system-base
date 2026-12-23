import { Workspace } from './pages/Workspace'
import { DashboardLab } from './pages/DashboardLab'
import { ArrowLeft, ArrowRight, ChevronDown, Github, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Button, Input, Kbd, Tabs, Menu, MenuItem, type BrandName, brands, useBrand } from 'design-system-base'
import { useSelectionTravel } from '../../src/components/useSelectionTravel'
import { brandSlug, groupsForBrand } from './nav'
import { Intro } from './pages/Intro'
import { useTheme, type ThemePref } from './theme'

const REPO = 'https://github.com/LydiaShanCode/design-system-base'

function useRoute() {
  const read = () => window.location.hash.replace(/^#\/?/, '')
  const [slug, setSlug] = useState(read)
  useEffect(() => {
    const on = () => {
      setSlug(read())
      document.querySelector('.ds-main')?.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return slug
}

function Navigation({ children, reveal }: { children: React.ReactNode; reveal: string }) {
  const selection = useSelectionTravel<HTMLElement>()

  // Deep links and the pager can select a page that sits outside the visible part of the list.
  // Move only the list: scrollIntoView would also scroll the page around it.
  useEffect(() => {
    const list = selection.current
    const link = list?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!list?.clientHeight || !link) return
    const view = list.getBoundingClientRect()
    const item = link.getBoundingClientRect()
    const middle = item.top + item.height / 2
    if (middle > view.top && middle < view.bottom) return
    list.scrollTop += middle - view.top - view.height / 2
  }, [reveal, selection])

  return <nav ref={selection} className="ds-nav" aria-label="Design system pages">{children}</nav>
}

export function App() {
  const slug = useRoute()
  const pattern = /^(?:patterns\/)?(habit-tracker|agent-ide|agent-chat|inventory|payments|canvas|video-editor)$/.exec(slug)?.[1]
  const lab = slug === 'letterpress/dashboard'
  const choice = useBrand()
  const name = brands[choice.brand]
  const [expanded, expand] = useState(false)
  const { pref, setPref, resolved } = useTheme()
  const [query, setQuery] = useState('')
  const search = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (pattern) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (matchMedia('(max-width: 959px)').matches) expand(true)
        requestAnimationFrame(() => {
          search.current?.focus()
          search.current?.select()
        })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pattern])

  const available = useMemo(() => groupsForBrand(choice.brand), [choice.brand])
  const pages = available.flatMap(group => group.pages)
  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return available
    return available
      .map((group) => {
        if (group.title.toLowerCase().includes(q)) return group
        const pages = group.pages.filter(({ title, slug }) =>
          [title, slug.replace(/[-/]/g, ' ')].some((text) => text.toLowerCase().includes(q)),
        )
        return { ...group, pages }
      })
      .filter((group) => group.pages.length)
  }, [query, available])

  const index = Math.max(
    0,
    pages.findIndex((p) => p.slug === slug),
  )
  const page = pages[index]
  const prev = pages[index - 1]
  const next = pages[index + 1]
  const Page = page.Component

  useEffect(() => {
    if (pattern === 'agent-chat') return window.location.replace('#/patterns/agent-ide')
    if (pattern === 'video-editor') return window.location.replace('#/patterns/canvas')
    if (pattern || page.slug === slug) return
    if (slug === 'animated-icons') return window.location.replace('#/icons')
    if (slug === 'quiet-luxury') window.location.replace('#/letterpress')
    else if (slug === 'letterpress' || slug === 'letterpress/elevation' || lab) choice.setBrand('quiet-luxury')
    else if (slug === 'aero') choice.setBrand('aero')
    else window.location.replace('#/')
  }, [slug, page.slug, choice.setBrand])

  useEffect(() => {
    document.title = pattern ? `Patterns · ${name}` : lab ? 'Dashboard playground · Letterpress' : page.slug ? `${page.title} · ${name}` : `${name} design system`
  }, [page, name, lab, pattern])

  if (pattern) return <Workspace pattern={pattern} />
  if (lab) return <DashboardLab />

  return (
    <div className="ds-app">
      <aside className="ds-sidebar" data-expanded={expanded}>
        <div className="ds-heading">
          <a href="#/" className="ds-brandlink" onClick={() => expand(false)}>Design system</a>
          <Menu
            label="Brand"
            align="end"
            width={172}
            trigger={
              <Button variant="ghost" size="sm" aria-label={`Brand: ${name}`} trailing={<ChevronDown size={14} />}>
                {name}
              </Button>
            }
          >
            {(Object.keys(brands) as BrandName[]).map(key => (
              <MenuItem
                key={key}
                role="menuitemradio"
                tabIndex={-1}
                aria-checked={choice.brand === key}
                active={choice.brand === key}
                checked={choice.brand === key}
                onSelect={() => {
                  if (slug === 'aero' || slug === 'letterpress' || slug === 'letterpress/elevation') {
                    window.location.hash = key === 'base' ? '#/' : '#/' + brandSlug(key)
                  }
                  choice.setBrand(key)
                }}
              >
                {brands[key]}
              </MenuItem>
            ))}
          </Menu>
        </div>
        <Button variant="ghost" className="ds-browse" aria-expanded={expanded} onClick={() => expand(!expanded)}>
          {expanded ? 'Close' : 'Menu'}
        </Button>
        <div className="ds-search">
          <Input
            ref={search}
            icon={<Search />}
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setQuery('')
                e.currentTarget.blur()
              }
              if (e.key === 'Enter' && groups[0]?.pages[0]) {
                window.location.hash = `#/${groups[0].pages[0].slug}`
                setQuery('')
                e.currentTarget.blur()
              }
            }}
            trailing={<Kbd size="sm">⌘K</Kbd>}
          />
        </div>

        <Navigation reveal={`${choice.brand}/${page.slug}/${expanded}`}>
          {groups.map((g) => (
            <div key={g.title} className="ds-nav__group">
              {g.title !== 'Introduction' && <div className="ds-nav__title">{g.title}</div>}
              {g.pages.map((p) => (
                <a
                  key={p.slug}
                  href={`#/${p.slug}`}
                  onClick={() => expand(false)}
                  className="ds-nav__link"
                  aria-current={p.slug === page.slug ? 'page' : undefined}
                  data-active={p.slug === page.slug || undefined}
                >
                  <span aria-hidden="true" className="b-selection" />
                  {p.title}
                </a>
              ))}
            </div>
          ))}
          {!groups.length && <div className="ds-nav__empty">No pages match “{query}”</div>}
        </Navigation>

        <a className="ds-brandlink pattern-launch" href="#/patterns/habit-tracker" onClick={() => expand(false)}>
          Open Patterns <ArrowRight size={14} />
        </a>
        <div className="ds-sidebar__foot">
          <Tabs
            value={pref}
            onChange={(v) => setPref(v as ThemePref)}
            items={[
              { value: 'system', label: 'System' },
              { value: 'light', label: 'Light' },
              { value: 'dark', label: 'Dark' },
            ]}
          />
          <a className="ds-open" aria-label="Open GitHub" title="Open GitHub" href={REPO} target="_blank" rel="noreferrer">
            <Github size={16} strokeWidth={1.75} />
          </a>
        </div>
      </aside>

      <main className="ds-main">
        <div className="ds-page" data-wide={!Page || undefined}>
          {Page ? <Page /> : <Intro theme={resolved} name={name} />}
          {Page && (
            <footer className="ds-pager">
              {prev ? (
                <a href={`#/${prev.slug}`} className="ds-pager__link">
                  <span className="ds-pager__dir">
                    <ArrowLeft size={14} strokeWidth={1.75} />
                    Previous
                  </span>
                  <span className="ds-pager__name">{prev.title}</span>
                </a>
              ) : (
                <span />
              )}
              {next && (
                <a href={`#/${next.slug}`} className="ds-pager__link" data-next>
                  <span className="ds-pager__dir">
                    Next
                    <ArrowRight size={14} strokeWidth={1.75} />
                  </span>
                  <span className="ds-pager__name">{next.title}</span>
                </a>
              )}
            </footer>
          )}
        </div>
      </main>
    </div>
  )
}
