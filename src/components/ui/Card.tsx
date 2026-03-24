import { cn } from '../../utils/classNames'
import type { PropsWithChildren } from 'react'

interface CardProps {
  className?: string
  title?: string
  subtitle?: string
}

export function Card({ className, title, subtitle, children }: PropsWithChildren<CardProps>) {
  return (
    <section className={cn('rounded-2xl border border-white/10 bg-slate-900/60 p-4 md:p-5', className)}>
      {(title || subtitle) && (
        <header className="mb-4 border-b border-white/10 pb-3">
          {title && <h2 className="font-display text-lg text-white">{title}</h2>}
          {subtitle && <p className="mt-1 text-sm text-slate-300">{subtitle}</p>}
        </header>
      )}
      {children}
    </section>
  )
}
