import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'hearher-accessibility'
const TEXT_SIZES = ['normal', 'large', 'xlarge']
const DEFAULTS = { textSize: 'normal', highContrast: false, readAloud: true }

// Read saved settings, ignoring anything missing or invalid.
function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    return {
      textSize: TEXT_SIZES.includes(saved.textSize) ? saved.textSize : DEFAULTS.textSize,
      highContrast:
        typeof saved.highContrast === 'boolean' ? saved.highContrast : DEFAULTS.highContrast,
      readAloud: typeof saved.readAloud === 'boolean' ? saved.readAloud : DEFAULTS.readAloud,
    }
  } catch {
    return DEFAULTS
  }
}

const AccessibilityContext = createContext(null)

export function AccessibilityProvider({ children }) {
  const [settings, setSettings] = useState(loadSettings)

  // Apply to <html> so CSS can restyle every screen, and save.
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-text-size', settings.textSize)
    root.setAttribute('data-contrast', settings.highContrast ? 'high' : 'normal')
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // Storage can be blocked (private mode); settings still apply this session.
    }
  }, [settings])

  const value = useMemo(
    () => ({
      ...settings,
      setTextSize: (textSize) => setSettings((s) => ({ ...s, textSize })),
      setHighContrast: (highContrast) => setSettings((s) => ({ ...s, highContrast })),
      setReadAloud: (readAloud) => setSettings((s) => ({ ...s, readAloud })),
    }),
    [settings],
  )

  return <AccessibilityContext.Provider value={value}>{children}</AccessibilityContext.Provider>
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext)
  if (!ctx) throw new Error('useAccessibility must be used inside <AccessibilityProvider>')
  return ctx
}