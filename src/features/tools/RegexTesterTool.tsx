import { useMemo } from 'react'
import { Card } from '../../components/ui/Card'
import { FieldLabel, TextArea, TextInput } from '../../components/ui/Field'
import { useLocalStorage } from '../../hooks/useLocalStorage'

function escapeForRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function RegexTesterTool() {
  const [pattern, setPattern] = useLocalStorage('devtoolbox.regex.pattern', '(dev|tool)')
  const [flags, setFlags] = useLocalStorage('devtoolbox.regex.flags', 'gi')
  const [text, setText] = useLocalStorage(
    'devtoolbox.regex.text',
    'DevToolbox helps developers validate regex, encode text, and inspect JWT tokens quickly.',
  )

  const result = useMemo(() => {
    try {
      const regex = new RegExp(pattern, flags)
      const matches = [...text.matchAll(regex)]
      return {
        regex,
        matches,
        error: '',
      }
    } catch (error) {
      return {
        regex: null,
        matches: [],
        error: error instanceof Error ? error.message : 'Invalid regular expression',
      }
    }
  }, [pattern, flags, text])

  const highlighted = useMemo(() => {
    if (!result.regex || result.matches.length === 0) {
      return text
    }

    const matchValues = result.matches.map((match) => match[0]).filter(Boolean)
    if (matchValues.length === 0) return text

    const splitRegex = new RegExp(`(${matchValues.map(escapeForRegExp).join('|')})`, 'g')
    return text.split(splitRegex)
  }, [result.matches, result.regex, text])

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Card title="Regex Setup" subtitle="Pattern and test text">
        <div className="mb-3 grid grid-cols-[1fr_auto] gap-3">
          <div>
            <FieldLabel text="Pattern" />
            <TextInput value={pattern} onChange={(event) => setPattern(event.target.value)} placeholder="(foo|bar)" />
          </div>
          <div className="w-20">
            <FieldLabel text="Flags" />
            <TextInput value={flags} onChange={(event) => setFlags(event.target.value)} placeholder="gi" />
          </div>
        </div>

        <FieldLabel text="Test text" />
        <TextArea value={text} onChange={(event) => setText(event.target.value)} />

        {result.error && <p className="mt-3 rounded-lg border border-rose-300/30 bg-rose-400/10 px-3 py-2 text-sm text-rose-200">{result.error}</p>}
      </Card>

      <Card title="Live Result" subtitle={`${result.matches.length} matches`}>
        <div className="min-h-48 rounded-xl border border-white/10 bg-slate-950/70 p-3 text-sm text-slate-100">
          {Array.isArray(highlighted)
            ? highlighted.map((segment, index) => {
                const isMatch = result.matches.some((match) => match[0] === segment)
                return isMatch ? (
                  <mark key={`${segment}-${index}`} className="rounded bg-amber-300/70 px-1 text-slate-950">
                    {segment}
                  </mark>
                ) : (
                  <span key={`${segment}-${index}`}>{segment}</span>
                )
              })
            : highlighted}
        </div>

        {!result.error && (
          <div className="mt-3 rounded-xl border border-white/10 bg-slate-950/70 p-3 text-xs text-slate-300">
            {result.matches.slice(0, 8).map((match, index) => (
              <p key={`${match[0]}-${index}`}>#{index + 1}: {match[0]}</p>
            ))}
            {result.matches.length === 0 && <p>No matches found.</p>}
          </div>
        )}
      </Card>
    </div>
  )
}
