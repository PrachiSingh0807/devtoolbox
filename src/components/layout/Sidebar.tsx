import { Binary, Braces, Palette, Regex, ShieldCheck } from 'lucide-react'
import { toolDefinitions } from '../../features/tools'
import type { ToolId } from '../../types/tool'
import { cn } from '../../utils/classNames'

interface SidebarProps {
  activeToolId: ToolId
  onSelectTool: (id: ToolId) => void
}

const iconMap = {
  json: Braces,
  base64: Binary,
  regex: Regex,
  color: Palette,
  jwt: ShieldCheck,
}

export function Sidebar({ activeToolId, onSelectTool }: SidebarProps) {
  return (
    <aside className="w-full rounded-3xl border border-white/10 bg-slate-900/90 p-4 shadow-[0_18px_45px_rgba(2,6,23,.35)] lg:sticky lg:top-6 lg:h-fit lg:w-80">
      <div className="mb-5 flex items-center gap-3 border-b border-white/10 pb-4">
        <div className="h-10 w-10 rounded-xl bg-cyan-300/20 ring-1 ring-cyan-300/40" />
        <div>
          <h2 className="font-display text-lg text-white">DevToolbox</h2>
          <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Frontend utility suite</p>
        </div>
      </div>

      <nav className="grid gap-2 md:grid-cols-2 lg:grid-cols-1">
        {Object.values(toolDefinitions).map((tool) => {
          const Icon = iconMap[tool.id]
          const isActive = activeToolId === tool.id

          return (
            <button
              key={tool.id}
              onClick={() => onSelectTool(tool.id)}
              className={cn(
                'w-full rounded-xl border p-3 text-left transition',
                isActive
                  ? 'border-cyan-300/60 bg-cyan-300/15 shadow-[0_10px_30px_rgba(34,211,238,.2)]'
                  : 'border-white/10 bg-white/0 hover:border-white/25 hover:bg-white/5',
              )}
            >
              <div className="mb-2 flex items-center gap-2">
                <Icon className={cn('h-4 w-4', isActive ? 'text-cyan-200' : 'text-slate-300')} />
                <span className={cn('text-sm font-semibold', isActive ? 'text-white' : 'text-slate-100')}>
                  {tool.title}
                </span>
              </div>
              <p className="text-xs text-slate-400">{tool.subtitle}</p>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
