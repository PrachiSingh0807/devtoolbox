function toBase64Unicode(value: string) {
  return window.btoa(unescape(encodeURIComponent(value)))
}

function fromBase64Unicode(value: string) {
  return decodeURIComponent(escape(window.atob(value)))
}

export function encodeBase64(value: string) {
  return toBase64Unicode(value)
}

export function decodeBase64(value: string) {
  return fromBase64Unicode(value)
}

function normalizeBase64Url(input: string) {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/')
  const padding = normalized.length % 4
  return padding === 0 ? normalized : `${normalized}${'='.repeat(4 - padding)}`
}

export function decodeJwtPart(part: string) {
  const normalized = normalizeBase64Url(part)
  return JSON.parse(fromBase64Unicode(normalized))
}
