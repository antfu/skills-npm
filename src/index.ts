import type { CommandOptions } from './types'

export * from './agents'
export * from './field'
export * from './lock'
export * from './remote'
export * from './resolve'
export * from './scan'
export * from './symlink'
export type * from './types'
export * from './utils/index'

/**
 * @deprecated `skills-npm` is deprecated and has been merged into the `skills` CLI as `skills sync`.
 * Run `npx skills-npm migrate` to switch your project over.
 */
export function defineConfig(config: Partial<CommandOptions>): Partial<CommandOptions> {
  return config
}
