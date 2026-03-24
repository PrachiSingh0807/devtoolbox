import { cn } from '../../utils/classNames'
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

interface LabelProps {
  text: string
  helperText?: string
}

export function FieldLabel({ text, helperText }: LabelProps) {
  return (
    <div className="mb-2 flex items-center justify-between gap-3">
      <label className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{text}</label>
      {helperText && <span className="text-xs text-slate-400">{helperText}</span>}
    </div>
  )
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        'min-h-40 w-full rounded-xl border border-white/10 bg-slate-950/70 p-3 font-mono text-sm text-slate-100 outline-none ring-cyan-300 transition focus:border-cyan-300/40 focus:ring',
        props.className,
      )}
    />
  )
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        'w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 outline-none ring-cyan-300 transition focus:border-cyan-300/40 focus:ring',
        props.className,
      )}
    />
  )
}
