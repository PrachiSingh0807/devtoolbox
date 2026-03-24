import { Card } from '../../components/ui/Card'
import { CopyButton } from '../../components/ui/CopyButton'
import { FieldLabel, TextArea } from '../../components/ui/Field'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { decodeBase64, encodeBase64 } from '../../utils/encoding'
import { Button } from '../../components/ui/Button'

export function Base64Tool() {
  const [input, setInput] = useLocalStorage('devtoolbox.base64.input', '')
  const [output, setOutput] = useLocalStorage('devtoolbox.base64.output', '')
  const [error, setError] = useLocalStorage('devtoolbox.base64.error', '')
  const { copy, copiedKey } = useCopyToClipboard()

  const onEncode = () => {
    try {
      setOutput(encodeBase64(input))
      setError('')
    } catch {
      setError('Unable to encode input.')
    }
  }

  const onDecode = () => {
    try {
      setOutput(decodeBase64(input))
      setError('')
    } catch {
      setError('Invalid Base64 string.')
      setOutput('')
    }
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card title="Input" subtitle="Raw text or Base64 value">
        <FieldLabel text="Input" />
        <TextArea value={input} onChange={(event) => setInput(event.target.value)} />

        <div className="mt-3 flex flex-wrap gap-2">
          <Button onClick={onEncode}>Encode</Button>
          <Button onClick={onDecode} variant="ghost">
            Decode
          </Button>
        </div>
      </Card>

      <Card title="Output" subtitle="Result after transform">
        <FieldLabel text="Output" />
        <TextArea value={output} readOnly placeholder="Result appears here" />

        {error && <p className="mt-3 rounded-lg border border-rose-300/30 bg-rose-400/10 px-3 py-2 text-sm text-rose-200">{error}</p>}

        <div className="mt-3">
          <CopyButton
            onCopy={() => copy(output, 'base64-output')}
            copied={copiedKey === 'base64-output'}
            label="Copy output"
          />
        </div>
      </Card>
    </div>
  )
}
