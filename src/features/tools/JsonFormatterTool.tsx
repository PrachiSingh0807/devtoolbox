import { Card } from '../../components/ui/Card'
import { CopyButton } from '../../components/ui/CopyButton'
import { FieldLabel, TextArea } from '../../components/ui/Field'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { formatJson, validateJson } from '../../utils/json'
import { Button } from '../../components/ui/Button'

export function JsonFormatterTool() {
  const [input, setInput] = useLocalStorage('devtoolbox.json.input', '{\n  "name": "DevToolbox"\n}')
  const [output, setOutput] = useLocalStorage('devtoolbox.json.output', '')
  const [error, setError] = useLocalStorage('devtoolbox.json.error', '')
  const { copy, copiedKey } = useCopyToClipboard()

  const onValidate = () => {
    const result = validateJson(input)
    setError(result.error)
    if (result.isValid) setOutput('JSON is valid and ready to format.')
  }

  const onFormat = () => {
    try {
      const formatted = formatJson(input)
      setOutput(formatted)
      setError('')
    } catch (caughtError) {
      setOutput('')
      setError(caughtError instanceof Error ? caughtError.message : 'Unable to format JSON')
    }
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card title="Input" subtitle="Paste any JSON object or array">
        <FieldLabel text="Raw JSON" helperText={`${input.length} chars`} />
        <TextArea value={input} onChange={(event) => setInput(event.target.value)} />

        <div className="mt-3 flex flex-wrap gap-2">
          <Button onClick={onValidate}>Validate</Button>
          <Button onClick={onFormat} variant="ghost">
            Format
          </Button>
        </div>
      </Card>

      <Card title="Result" subtitle="Formatted output and errors">
        <FieldLabel text="Output" />
        <TextArea readOnly value={error ? '' : output} placeholder="Output appears here" />

        {error && <p className="mt-3 rounded-lg border border-rose-300/30 bg-rose-400/10 px-3 py-2 text-sm text-rose-200">{error}</p>}

        <div className="mt-3">
          <CopyButton
            onCopy={() => copy(output, 'json-output')}
            copied={copiedKey === 'json-output'}
            label="Copy output"
          />
        </div>
      </Card>
    </div>
  )
}
