import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { defineSound, type SoundDefinition, type SoundPatch } from '@web-kits/audio'

import soft from './audio/soft.json'

// Unmodified presets from https://audio.raphaelsalaja.com/library/soft
const presets = soft.sounds as Record<keyof typeof soft.sounds, SoundDefinition>
export const sounds = {
  tap: presets.tap,
  toggleOn: presets['toggle-on'],
  toggleOff: presets['toggle-off'],
  open: presets.expand,
  close: presets.collapse,
  success: presets.success,
  error: presets.error,
  notify: presets.notification,
}

export type SoundName = keyof typeof sounds

export const basePatch: SoundPatch = {
  name: 'base',
  author: soft.author,
  version: '0.1.0',
  description: 'Calm UI sounds for Base',
  sounds,
}

const players = Object.fromEntries(
  (Object.keys(sounds) as SoundName[]).map((name) => [name, defineSound(sounds[name])]),
) as Record<SoundName, ReturnType<typeof defineSound>>

type SoundState = { enabled: boolean; volume: number }
const SoundContext = createContext<SoundState>({ enabled: false, volume: 0.8 })

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (typeof matchMedia === 'undefined') return
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(query.matches)
    query.addEventListener('change', on)
    return () => query.removeEventListener('change', on)
  }, [])
  return reduced
}

/**
 * Holds whether sound is on and how loud it is. Controlled: you own the state (settings, localStorage).
 * Sound stays off when the system asks for reduced motion.
 * Base's own provider, because @web-kits/audio/react's provider needs React 19.
 */
export function SoundProvider({ enabled = false, volume = 0.8, children }: { enabled?: boolean; volume?: number; children?: ReactNode }) {
  const reduced = useReducedMotion()
  const value = useMemo(() => ({ enabled: enabled && !reduced, volume }), [enabled, reduced, volume])
  return createElement(SoundContext.Provider, { value }, children)
}

/** Returns a stable function that plays one of Base's sounds, or does nothing while sound is off. */
export function useUISound(name: SoundName) {
  const state = useContext(SoundContext)
  const ref = useRef(state)
  ref.current = state
  return useCallback(() => (ref.current.enabled ? players[name]({ volume: Math.min(0.3, ref.current.volume) }) : undefined), [name])
}

/** Whether sound is currently on, after the reduced-motion check. */
export function useSoundEnabled() {
  return useContext(SoundContext).enabled
}
