import { Code2, WandSparkles } from 'lucide-react'
import { useMemo } from 'react'
import { Sidebar } from './components/layout/Sidebar'
import { toolDefinitions } from './features/tools'
import { useLocalStorage } from './hooks/useLocalStorage'
import type { ToolId } from './types/tool'

const toolComponentMap = {
  json: toolDefinitions.json.component,
  base64: toolDefinitions.base64.component,
  regex: toolDefinitions.regex.component,
  color: toolDefinitions.color.component,
  jwt: toolDefinitions.jwt.component,
}

function App() {
  const [activeToolId, setActiveToolId] = useLocalStorage<ToolId>('devtoolbox.active-tool', 'json')

  const activeTool = useMemo(() => toolDefinitions[activeToolId], [activeToolId])
  const ActiveToolComponent = toolComponentMap[activeToolId]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-4 pb-10 pt-6 md:px-8 lg:flex-row lg:gap-8">
        <Sidebar activeToolId={activeToolId} onSelectTool={setActiveToolId} />

        <main className="w-full animate-in rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/90 via-slate-900 to-slate-950 p-4 shadow-[0_24px_80px_rgba(2,6,23,.45)] backdrop-blur md:p-8">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                <Code2 className="h-3.5 w-3.5" />
                Developer Utilities
              </p>
              <h1 className="font-display text-3xl text-white md:text-4xl">{activeTool.title}</h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-300 md:text-base">{activeTool.description}</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300">
              <WandSparkles className="h-4 w-4 text-cyan-300" />
              Local-first and privacy safe
            </div>
          </header>

          <ActiveToolComponent />
        </main>
      </div>
    </div>
  )
}

export default App
