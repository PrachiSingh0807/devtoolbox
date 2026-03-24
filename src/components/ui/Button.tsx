import { cn } from '../../utils/classNames'
import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'danger'
}

export function Button({ variant = 'primary', className, children, ...props }: PropsWithChildren<ButtonProps>) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-semibold transition duration-150 disabled:cursor-not-allowed disabled:opacity-50',
        variant === 'primary' &&
          'bg-cyan-300 text-slate-950 shadow-[0_10px_25px_rgba(103,232,249,.28)] hover:bg-cyan-200',
        variant === 'ghost' && 'border border-white/15 bg-white/5 text-slate-100 hover:bg-white/10',
        variant === 'danger' && 'bg-rose-300 text-rose-950 hover:bg-rose-200',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
