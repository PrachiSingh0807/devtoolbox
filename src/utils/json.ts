export function formatJson(input: string) {
  const parsed = JSON.parse(input)
  return JSON.stringify(parsed, null, 2)
}

export function validateJson(input: string) {
  try {
    JSON.parse(input)
    return { isValid: true, error: '' }
  } catch (error) {
    return {
      isValid: false,
      error: error instanceof Error ? error.message : 'Invalid JSON payload',
    }
  }
}
