import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

// Raw controls belong in shared primitives, including controls in documentation examples.
const root = 'design-system/src'
for (const name of readdirSync(root, { recursive: true })) {
  if (!/\.[jt]sx$/.test(name)) continue
  const source = readFileSync(join(root, name), 'utf8')
  if (/<(?:button|input|select|textarea)(?=[\s/>])/.test(source)) {
    console.error(`${name}: use a shared control from design-system-base or add a new primitive.`)
    process.exitCode = 1
  }
}
