import { Card } from '../../components/ui/Card'
import { CopyButton } from '../../components/ui/CopyButton'
import { FieldLabel, TextArea } from '../../components/ui/Field'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { decodeJwtPart } from '../../utils/encoding'

interface JwtDecoded {
  header: unknown
  payload: unknown
  signature: string
}

export function JwtDecoderTool() {
  const [token, setToken] = useLocalStorage('devtoolbox.jwt.token', '')
  const [decoded, setDecoded] = useLocalStorage<JwtDecoded | null>('devtoolbox.jwt.decoded', null)
  const [error, setError] = useLocalStorage('devtoolbox.jwt.error', '')
  const { copy, copiedKey } = useCopyToClipboard()

  const decodeToken = () => {
    try {
      const [header, payload, signature = ''] = token.split('.')
      if (!header || !payload) {
        throw new Error('JWT must contain header and payload parts.')
      }

      setDecoded({
        header: decodeJwtPart(header),
        payload: decodeJwtPart(payload),
        signature,
      })
      setError('')
    } catch (caughtError) {
      setDecoded(null)
      setError(caughtError instanceof Error ? caughtError.message : 'Invalid token format')
    }
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card title="Token Input" subtitle="Paste a JWT for local decode">
        <FieldLabel text="JWT" />
        <TextArea value={token} onChange={(event) => setToken(event.target.value)} placeholder="eyJ..." />

        <button
          className="mt-3 inline-flex rounded-lg bg-cyan-300 px-3 py-2 text-sm font-semibold text-slate-950"
          onClick={decodeToken}
          type="button"
        >
          Decode token
        </button>

        {error && <p className="mt-3 rounded-lg border border-rose-300/30 bg-rose-400/10 px-3 py-2 text-sm text-rose-200">{error}</p>}
      </Card>

      <Card title="Decoded Payload" subtitle="No backend required">
        <div className="space-y-3">
          <div>
            <FieldLabel text="Header" />
            <TextArea readOnly value={decoded ? JSON.stringify(decoded.header, null, 2) : ''} placeholder="Decoded header" />
            <div className="mt-2">
              <CopyButton
                onCopy={() => copy(decoded ? JSON.stringify(decoded.header, null, 2) : '', 'jwt-header')}
                copied={copiedKey === 'jwt-header'}
                label="Copy header"
              />
            </div>
          </div>
          <div>
            <FieldLabel text="Payload" />
            <TextArea readOnly value={decoded ? JSON.stringify(decoded.payload, null, 2) : ''} placeholder="Decoded payload" />
            <div className="mt-2">
              <CopyButton
                onCopy={() => copy(decoded ? JSON.stringify(decoded.payload, null, 2) : '', 'jwt-payload')}
                copied={copiedKey === 'jwt-payload'}
                label="Copy payload"
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
