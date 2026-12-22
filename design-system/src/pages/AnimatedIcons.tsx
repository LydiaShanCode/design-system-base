import { useState } from 'react'
import { AnimatedIcon, IconButton, IconSwap, Pressable, type AnimatedIconName } from 'design-system-base'
import { Example, PageHeader, Specs } from '../docs/ui'
import './AnimatedIcons.css'

const icons = [
  ['add-card', 'Add new card'],
  ['download-card', 'Download card'],
  ['share', 'Share'],
] as const

function Specimen({ name, label }: { name: AnimatedIconName; label: string }) {
  const [take, replay] = useState(0)
  return <Pressable className="ds-icon-sample" aria-label={'Replay ' + label}
    onClick={() => replay(n => n + 1)}>
    <AnimatedIcon key={take} name={name} size={44} replay={take > 0} />
    <span>{label}</span>
  </Pressable>
}

const swapCode = `<IconButton label="Copy link" onClick={copyLink}>
  <IconSwap active={copied}
    from={<AnimatedIcon name="share" />}
    to={<AnimatedIcon name="check" />}
  />
</IconButton>`

export function AnimatedIconsPage() {
  const [done, setDone] = useState(false)
  return <>
    <PageHeader title="Animated icons" lead="Hover or focus an icon to see its gesture. Tap to replay." />
    <Example title="Card actions" code={icons.map(([name]) => `<AnimatedIcon name="${name}" />`).join('\n')}>
      <div className="ds-icon-samples">
        {icons.map(([name, label]) => <Specimen key={name} name={name} label={label} />)}
      </div>
    </Example>
    <Example title="Share to check" code={swapCode} stack>
      <IconButton className="ds-swap-demo" variant="secondary" size="lg" label="Preview share to check" aria-pressed={done}
        onClick={() => setDone(value => !value)}>
        <IconSwap active={done} from={<AnimatedIcon name="share" />} to={<AnimatedIcon name="check" />} />
      </IconButton>
      <span className="ds-swap-caption" role="status">{done ? 'Success · Tap to reset' : 'Tap to preview success'}</span>
    </Example>
    <Specs rows={[
      ['Gesture', 'A 460 ms movement hints at the action. Keep the resting shape recognizable.'],
      ['State change', 'Switch only when the action succeeds. Keep the same button, focus and accessible name.'],
      ['Transition', 'The arrowhead unfolds into a checkmark. Other pairs crossfade and scale in place.'],
      ['Reduced motion', 'Gestures stay still and state changes appear immediately.'],
    ]} />
  </>
}
