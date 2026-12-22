import { Habits, Agent } from './Patterns'
import { Shuffle, Play, Search } from 'lucide-react'
import type { ReactNode } from 'react'
import {
  Avatar,
  AvatarGroup,
  Button,
  IconButton,
  Input,
  Kbd,
  Label,
  Switch,
} from 'design-system-base'
import { Bar, Stage, type Act, type LookTokens } from '../kit'
import type { Resolved } from '../theme'

const LOOK: LookTokens = {
  '--ss-canvas': 'var(--bg-canvas)',
  '--ss-surface': 'var(--bg-surface)',
  '--ss-chrome': 'var(--bg-canvas)',
  '--ss-well': 'var(--bg-well)',
  '--ss-raised': 'var(--bg-raised)',
  '--ss-line': 'var(--border-default)',
  '--ss-text': 'var(--text-secondary)',
  '--ss-text-strong': 'var(--text-primary)',
  '--ss-text-faint': 'var(--text-tertiary)',
  '--ss-icon': 'var(--icon-default)',
  '--ss-icon-faint': 'var(--icon-faint)',
  '--ss-accent': 'var(--accent)',
  '--ss-font': 'var(--font-sans)',
}

const COL = 228
const H = 200

function Tile({ w, theme, span, children, script, initial }: { w: number; theme: Resolved; span?: 2; children: (s: { on: boolean }) => ReactNode; script?: (a: Act<{ on: boolean }>) => Promise<void>; initial?: { on: boolean } }) {
  return (
    <div className="ds-tile ql-elevate" data-span={span}>
      <Stage
        width={w}
        height={H}
        theme={theme}
        tokens={LOOK}
        initial={initial}
        poster={initial ? { on: true } : undefined}
        script={script}
        cursor={script ? { at: { at: 'rest', x: 0.5, y: 0.5 }, idle: 1800 } : undefined}
        className="ds-tile__stage"
      >
        {(s) => children(s as { on: boolean })}
      </Stage>
    </div>
  )
}

async function toggle(a: Act<{ on: boolean }>) {
  await a.wait(1100)
  await a.move({ at: 'switch', x: 0.5, y: 0.5 })
  await a.click()
  await a.set({ on: true })
  await a.wait(1800)
  await a.click()
  await a.set({ on: false })
  await a.wait(500)
  await a.move({ at: 'rest', x: 0.5, y: 0.5 })
  await a.wait(900)
}

export function Intro({ theme,name }: { theme: Resolved;name:string }) {
  return (
    <div className="ds-bento">
      <div className="ds-tile ql-elevate" data-span={2}><Habits compact /></div>

      <Tile w={COL} theme={theme}>
        {() => (
          <div className="it-type">
            <span className="it-type__glyph">Aa</span>
            <span className="it-type__name">Inter Variable · 510</span>
          </div>
        )}
      </Tile>

      <Tile w={COL} theme={theme}>
        {() => (
          <div className="it-center">
            <AvatarGroup names={['Mara Lindqvist', 'Theo Park', 'Ines Duarte', 'Sam Okafor', 'Ruth Abe', 'Kai Moreno']} size={32} max={4} />
          </div>
        )}
      </Tile>

      <Tile w={COL} theme={theme}>
        {() => (
          <div className="it-search">
            <Input size="lg" icon={<Search />} defaultValue="Kyoto" trailing={<Kbd size="sm">/</Kbd>} readOnly />
          </div>
        )}
      </Tile>

      <div className="ds-tile ds-tile--name ql-elevate" data-span={2}>
        <span className="ds-tile__name ql-editorial ql-deboss">{name}</span>
      </div>

      <Tile w={COL} theme={theme} initial={{ on: false }} script={toggle}>
        {(s) => (
          <div className="it-settings">
            <div className="it-setting">
              <span>Daily reminder</span>
              <span data-target="switch" className="it-setting__switch">
                <Switch checked={s.on} />
              </span>
            </div>
            <div className="it-setting" data-target="rest">
              <Bar w={92} h={6} tone={3} />
              <Switch checked={false} />
            </div>
          </div>
        )}
      </Tile>

      <Tile w={COL} theme={theme}>
        {() => (
          <div className="it-center it-buttons">
            <Button variant="primary" size="lg" icon={<Play />}>
              Play mix
            </Button>
            <IconButton label="Shuffle" variant="secondary" size="lg">
              <Shuffle />
            </IconButton>
          </div>
        )}
      </Tile>

      <Tile w={COL} theme={theme}>
        {() => (
          <div className="it-labels">
            <Label color="purple">Jazz</Label>
            <Label color="blue">Soul</Label>
            <Label color="orange">Acoustic</Label>
            <Label color="green">Folk</Label>
            <Label color="teal">Indie</Label>
            <Label color="gray">Pop</Label>
          </div>
        )}
      </Tile>

      <div className="ds-tile ql-elevate" data-span={2}><Agent /></div>
    </div>
  )
}
