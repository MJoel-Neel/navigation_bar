import { useMemo, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

// … highlight() inchangé, mais on utilise les classes du thème :
// text-muted-foreground, text-primary, etc. au lieu de #hex codés en dur.

export default function CodeViewer({ files }) {
  const [active, setActive] = useState(files[0]?.name)
  const [copied, setCopied] = useState(false)
  const current = files.find(f => f.name === active) || files[0]
  const lines = useMemo(() => (current?.content || '').split('\n'), [current])

  async function copy() {
    await navigator.clipboard.writeText(current.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-center justify-between space-y-0 border-b bg-muted/40 px-3 py-2">
        <Tabs value={active} onValueChange={setActive}>
          <TabsList className="h-8">
            {files.map(f => (
              <TabsTrigger key={f.name} value={f.name} className="text-xs">{f.name}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <Button variant="ghost" size="sm" onClick={copy}>
          {copied ? <Check className="mr-1.5 h-3.5 w-3.5" /> : <Copy className="mr-1.5 h-3.5 w-3.5" />}
          {copied ? 'Copié' : 'Copier'}
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="max-h-[560px] overflow-auto bg-background font-mono text-xs leading-6">
          <div className="flex">
            <div className="select-none border-r bg-muted/30 px-3 py-4 text-right text-muted-foreground">
              {lines.map((_, i) => <div key={i}>{i + 1}</div>)}
            </div>
            <pre className="flex-1 overflow-x-auto p-4"><code>{current.content}</code></pre>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}