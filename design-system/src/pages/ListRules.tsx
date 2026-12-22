import './ListRules.css'

const rules = [
  ['Use depth selectively', 'When the list is the main task, let typography group summary figures. Raise the summary when it deserves attention first.', 'Summary figures in a raised card compared with the same figures directly on the page.'],
  ['Distinguish interaction states', 'Keep resting rows flat. Use a faint hover, a brief inset on press and a persistent inset for selection. Outline keyboard focus so it remains visible even on a selected row.', 'Identical gray fills for every interaction compared with distinct hover, press, selection and focus cues.'],
  ['Separate rounded rows', 'Start with 2–4px between interactive rows. Check the gap while hovering next to a selected row.', 'Touching rounded rows compared with rows separated by 4px.'],
  ['Check badges on recessed surfaces', 'On a darker selection, a translucent badge can disappear into the row. Lighten the recess and give the badge its own paper fill there. Keep the default badge elsewhere.', 'A Low badge blending into dark gray compared with a light badge on a softer recess.'],
  ['Make names easy to scan', 'Give the product name more weight than the SKU and bin location. Keep both readable.', 'Equal emphasis on name and SKU compared with a stronger name and quieter SKU.'],
  ['Match status cues', 'Use the same warning color family for a low stock meter and its badge. Keep the count and label visible so color is optional.', 'A green meter beside a red Low badge compared with a matching red meter and badge.'],
  ['Keep dividers straight', 'Draw separators independently of rounded controls. Inset the line to align with the content and omit it beside a selected surface.', 'A divider curving up at both ends compared with a straight inset line.'],
]

export function RuleImage({ index }: { index: number }) {
  return <a className="rule-shot" href={`/rules/row-${index}.jpg`} target="_blank" rel="noreferrer">
    <img loading="lazy" width="700" height="156" src={`/rules/row-${index}.jpg`} alt={rules[index][2]} />
  </a>
}

export function ListRules() {
  return <details className="list-rules">
    <summary>List hierarchy and interaction states · 7 examples</summary>
    {rules.map(([title, copy], index) => <section key={title}>
      <h3>{title}</h3>
      <p className="ds-prose">{copy}</p>
      <RuleImage index={index} />
    </section>)}
  </details>
}
