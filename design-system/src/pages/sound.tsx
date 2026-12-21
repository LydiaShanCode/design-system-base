import { Play } from 'lucide-react'
import { useState } from 'react'
import { Button, SoundProvider, Switch, sounds, useSoundEnabled, useUISound, type SoundName } from 'design-system-base'
import { Example, PageHeader, SectionTitle, Specs } from '../docs/ui'

const LIBRARY = 'https://audio.raphaelsalaja.com/'

const USES: Record<SoundName, string> = {
  tap: 'Pressing a primary control that has no other result yet',
  toggleOn: 'A switch or checkbox turning on',
  toggleOff: 'A switch or checkbox turning off',
  open: 'A menu, popover or panel opening',
  close: 'A menu, popover or panel closing',
  success: 'An action finished: sent, saved, completed',
  error: 'An action failed and needs attention',
  notify: 'Something arrived that the user did not trigger',
}

const RULES: [string, string][] = [
  ['Library', 'Use @web-kits/audio for every sound. No <audio> elements, other libraries or raw Web Audio.'],
  ['Opt-in', 'Sound starts off. Give people a visible setting to turn it on, and keep the reduced-motion default.'],
  ['When', 'Only to confirm a deliberate action. Never on hover, focus, scroll, typing or page load.'],
  ['Never alone', 'Every sound pairs with a visible change, so nothing is lost with sound off.'],
  ['Size', 'Short and quiet: gain at or below 0.3, about 250 ms or less.'],
  ['New sounds', 'Only use published Raphael Salaja presets. Never compose custom sounds. Leave actions silent when no preset fits.'],
]

const SETUP = `import { SoundProvider, useUISound, Switch } from 'design-system-base'

function App() {
  const [sound, setSound] = useState(false) // off until the user opts in
  return (
    <SoundProvider enabled={sound}>
      <Switch label="Sound" checked={sound} onChange={setSound} />
      <SendButton />
    </SoundProvider>
  )
}

function SendButton() {
  const success = useUISound('success')
  return <Button onClick={() => { send(); success() }}>Send</Button>
}`

export function SoundOverview() {
  return (
    <>
      <PageHeader
        title="Sound UI"
        lead={
          <>
            Quiet sounds that confirm what just happened. Base uses Raphael Salaja’s Soft presets from{' '}
            <a href={LIBRARY} target="_blank" rel="noreferrer">
              @web-kits/audio
            </a>
            .
          </>
        }
      />
      <section className="ds-block">
        <SectionTitle>Rules</SectionTitle>
        <div className="ds-sound-rules">
          <Specs rows={RULES} />
        </div>
      </section>
      <section className="ds-block">
        <SectionTitle>Setup</SectionTitle>
        <p className="ds-prose">Wrap the app in SoundProvider, hold the on/off state yourself, and play named sounds with useUISound.</p>
        <pre className="ds-code ds-code--flush">
          <code>{SETUP}</code>
        </pre>
      </section>
    </>
  )
}

function SoundRow({ name }: { name: SoundName }) {
  const play = useUISound(name)
  return (
    <div className="ds-sound">
      <Button variant="secondary" size="sm" icon={<Play />} aria-label={`Play ${name}`} onClick={() => play()}>
        Play
      </Button>
      <span className="ds-sound__name">{name}</span>
      <span className="ds-sound__use">{USES[name]}</span>
    </div>
  )
}

export function SoundPalette() {
  const [enabled, setEnabled] = useState(false)
  const names = Object.keys(sounds) as SoundName[]
  return (
    <SoundProvider enabled={enabled}>
      <PageHeader title="Sounds" lead="Base's palette. Press play to hear each one; turn your volume down first." />
      <SoundBar enabled={enabled} setEnabled={setEnabled} />
      <div className="ds-sounds">
        {names.map((n) => (
          <SoundRow key={n} name={n} />
        ))}
      </div>
      <section className="ds-block">
        <Example title="Toggle with sound" code={`const on = useUISound('toggleOn')\nconst off = useUISound('toggleOff')\n\n<Switch checked={value} onChange={(v) => { setValue(v); (v ? on : off)() }} />`}>
          <ToggleDemo />
        </Example>
      </section>
    </SoundProvider>
  )
}

function SoundBar({ enabled, setEnabled }: { enabled: boolean; setEnabled: (v: boolean) => void }) {
  const live = useSoundEnabled()
  return (
    <div className="ds-sound-bar">
      <Switch label="Sound" checked={enabled} onChange={setEnabled} />
      <span className="ds-sound-bar__note">
        {enabled && !live ? 'Muted because your system asks for reduced motion.' : 'Stays off when your system asks for reduced motion.'}
      </span>
    </div>
  )
}

function ToggleDemo() {
  const [value, setValue] = useState(false)
  const on = useUISound('toggleOn')
  const off = useUISound('toggleOff')
  return (
    <Switch
      label="Notifications"
      checked={value}
      onChange={(v) => {
        setValue(v)
        ;(v ? on : off)()
      }}
    />
  )
}
