import { useMemo, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

// Coloration utilisant exclusivement les variables CSS du thème actif
function highlight(code) {
  let html = escapeHtml(code)

  html = html.replace(
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/g,
    '<span style="color: var(--muted-foreground); font-style: italic">$1</span>'
  )
  html = html.replace(
    /(&quot;.*?&quot;|&#39;.*?&#39;|"[^"\n]*"|'[^'\n]*'|`[^`]*`)/g,
    '<span style="color: var(--accent)">$1</span>'
  )
  html = html.replace(
    /(&lt;\/?)([A-Za-z][\w.-]*)/g,
    '$1<span style="color: var(--primary); font-weight: 600">$2</span>'
  )
  html = html.replace(
    /\s([a-zA-Z_:][\w:.-]*)(?==)/g,
    ' <span style="color: var(--foreground); opacity: 0.85">$1</span>'
  )
  html = html.replace(
    /\b(import|from|export|default|function|const|let|var|return|if|else|for|while|switch|case|break|new|useState|useEffect|useMemo|useRef|useCallback|true|false|null|undefined|class|extends|type|interface)\b/g,
    '<span style="color: var(--primary); font-weight: 500">$1</span>'
  )
  html = html.replace(
    /\b(\d+(?:\.\d+)?)\b/g,
    '<span style="color: var(--accent); opacity: 0.9">$1</span>'
  )

  return html
}

export default function CodeViewer({ files }) {
  const [active, setActive] = useState(files[0]?.name)
  const [copied, setCopied] = useState(false)
  const current = files.find(f => f.name === active) || files[0]

  const lines = useMemo(() => (current?.content || '').split('\n'), [current])
  const highlighted = useMemo(() => highlight(current?.content || ''), [current])

  async function copy() {
    try {
      await navigator.clipboard.writeText(current.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {}
  }

  return (
    <Card className="overflow-hidden border-border bg-card text-card-foreground">
      <CardHeader className="flex-row items-center justify-between space-y-0 border-b border-border bg-muted/40 px-3 py-2">
        <Tabs value={active} onValueChange={setActive}>
          <TabsList className="h-8">
            {files.map(f => (
              <TabsTrigger key={f.name} value={f.name} className="text-xs">
                {f.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-2">
          <span className="hidden text-[11px] text-muted-foreground sm:inline">
            {lines.length} lignes
          </span>
          <Button variant="ghost" size="sm" onClick={copy}>
            {copied ? (
              <Check className="mr-1.5 h-3.5 w-3.5" />
            ) : (
              <Copy className="mr-1.5 h-3.5 w-3.5" />
            )}
            {copied ? 'Copié' : 'Copier'}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <ScrollArea className="h-[520px] w-full">
          <div className="flex font-mono text-xs leading-6">
            <div className="select-none border-r border-border bg-muted/30 px-3 py-4 text-right text-muted-foreground">
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <pre className="min-w-max flex-1 p-4 text-card-foreground">
              <code dangerouslySetInnerHTML={{ __html: highlighted }} />
            </pre>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}