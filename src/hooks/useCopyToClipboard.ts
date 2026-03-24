import { useState } from 'react'

export function useCopyToClipboard() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const copy = async (value: string, key = 'default') => {
    if (!value) return false

    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey((current) => (current === key ? null : current)), 1500)
      return true
    } catch {
      return false
    }
  }

  return { copy, copiedKey }
}
