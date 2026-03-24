import { useState } from 'react'
import { Card } from '../../components/ui/Card'
import { CopyButton } from '../../components/ui/CopyButton'
import { FieldLabel, TextInput } from '../../components/ui/Field'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { hexToRgb, hslToRgb, rgbToHex, rgbToHsl } from '../../utils/colors'

export function ColorConverterTool() {
  const [hex, setHex] = useLocalStorage('devtoolbox.color.hex', '#22D3EE')
  const [rgb, setRgb] = useLocalStorage('devtoolbox.color.rgb', '34,211,238')
  const [hsl, setHsl] = useLocalStorage('devtoolbox.color.hsl', '188,85,53')
  const [error, setError] = useState('')
  const { copy, copiedKey } = useCopyToClipboard()

  const onHexChange = (value: string) => {
    setHex(value)
    try {
      const { r, g, b } = hexToRgb(value)
      const convertedHsl = rgbToHsl(r, g, b)
      setRgb(`${r},${g},${b}`)
      setHsl(`${convertedHsl.h},${convertedHsl.s},${convertedHsl.l}`)
      setError('')
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'Invalid HEX value')
    }
  }

  const onRgbChange = (value: string) => {
    setRgb(value)
    try {
      const convertedHex = rgbToHex(value)
      const { r, g, b } = hexToRgb(convertedHex)
      const convertedHsl = rgbToHsl(r, g, b)
      setHex(convertedHex)
      setHsl(`${convertedHsl.h},${convertedHsl.s},${convertedHsl.l}`)
      setError('')
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'Invalid RGB value')
    }
  }

  const onHslChange = (value: string) => {
    setHsl(value)
    try {
      const { r, g, b } = hslToRgb(value)
      const convertedHex = rgbToHex(`${r},${g},${b}`)
      setHex(convertedHex)
      setRgb(`${r},${g},${b}`)
      setError('')
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'Invalid HSL value')
    }
  }

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card title="Color Inputs" subtitle="HEX, RGB and HSL stay in sync">
        <div className="space-y-3">
          <div>
            <FieldLabel text="HEX" helperText="#RRGGBB" />
            <TextInput value={hex} onChange={(event) => onHexChange(event.target.value)} />
          </div>
          <div>
            <FieldLabel text="RGB" helperText="r,g,b" />
            <TextInput value={rgb} onChange={(event) => onRgbChange(event.target.value)} />
          </div>
          <div>
            <FieldLabel text="HSL" helperText="h,s,l" />
            <TextInput value={hsl} onChange={(event) => onHslChange(event.target.value)} />
          </div>
        </div>

        {error && <p className="mt-3 rounded-lg border border-rose-300/30 bg-rose-400/10 px-3 py-2 text-sm text-rose-200">{error}</p>}
      </Card>

      <Card title="Preview" subtitle="Color chip and copy values">
        <div className="mb-4 h-36 rounded-2xl border border-white/10" style={{ backgroundColor: hex }} />

        <div className="space-y-2 text-sm text-slate-200">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
            <span>HEX: {hex}</span>
            <CopyButton onCopy={() => copy(hex, 'hex')} copied={copiedKey === 'hex'} label="Copy" />
          </div>
          <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
            <span>RGB: {rgb}</span>
            <CopyButton onCopy={() => copy(rgb, 'rgb')} copied={copiedKey === 'rgb'} label="Copy" />
          </div>
          <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
            <span>HSL: {hsl}</span>
            <CopyButton onCopy={() => copy(hsl, 'hsl')} copied={copiedKey === 'hsl'} label="Copy" />
          </div>
        </div>
      </Card>
    </div>
  )
}
