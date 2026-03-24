import { Check, Copy } from 'lucide-react'
import { Button } from './Button'

interface CopyButtonProps {
  onCopy: () => Promise<boolean>
  copied: boolean
  label?: string
}

export function CopyButton({ onCopy, copied, label = 'Copy' }: CopyButtonProps) {
  return (
    <Button type="button" variant="ghost" onClick={onCopy} className="gap-2">
      {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
      {copied ? 'Copied' : label}
    </Button>
  )
}
