"use client"

import { useEffect, useState, useCallback } from "react"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { toast } from "@/hooks/use-toast"
import { FEATURE_CATALOG, CATEGORY_ORDER, CATEGORY_LABELS, type FeatureCatalogEntry } from "@/lib/feature-catalog"

export const dynamic = "force-dynamic"

// カテゴリ別にエントリを振り分け
const ENTRIES_BY_CATEGORY: Record<string, FeatureCatalogEntry[]> = {}
for (const prefix of CATEGORY_ORDER) {
  ENTRIES_BY_CATEGORY[prefix] = FEATURE_CATALOG.filter((e) => e.categoryPrefix === prefix)
}

export default function AdminFeaturesPage() {
  const [flags, setFlags] = useState<Record<string, boolean>>({})
  const [loading, setLoading] = useState(true)
  const [toggling, setToggling] = useState<Set<string>>(new Set())

  const fetchFlags = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/admin/features")
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data: Record<string, boolean> = await res.json()
      setFlags(data)
    } catch {
      toast({ title: "エラー", description: "フラグ一覧の取得に失敗しました", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchFlags()
  }, [fetchFlags])

  const toggle = useCallback(
    async (key: string, current: boolean) => {
      if (toggling.has(key)) return
      // optimistic update
      setFlags((prev) => ({ ...prev, [key]: !current }))
      setToggling((prev) => new Set(prev).add(key))

      try {
        const res = await fetch("/api/admin/features", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ key, enabled: !current }),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        toast({
          title: "保存しました",
          description: current ? `${key} を OFF にしました` : `${key} を ON にしました`,
        })
      } catch {
        // rollback
        setFlags((prev) => ({ ...prev, [key]: current }))
        toast({ title: "エラー", description: "変更に失敗しました。再度お試しください。", variant: "destructive" })
      } finally {
        setToggling((prev) => {
          const next = new Set(prev)
          next.delete(key)
          return next
        })
      }
    },
    [toggling]
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48 text-muted-foreground">
        読み込み中...
      </div>
    )
  }

  return (
    <div>
      {/* ページヘッダー */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">機能管理（フィーチャーフラグ）</h1>
        <p className="text-sm text-muted-foreground mt-1">
          各機能の ON / OFF をタブで切り替えて管理します。スイッチを操作すると即時保存されます。
        </p>
      </div>

      <Tabs defaultValue="A">
        <TabsList className="flex flex-wrap gap-1 h-auto mb-4">
          {CATEGORY_ORDER.map((prefix) => {
            const entries = ENTRIES_BY_CATEGORY[prefix] ?? []
            const onCount = entries.filter((e) => flags[e.flagKey]).length
            return (
              <TabsTrigger key={prefix} value={prefix} className="text-xs px-3 py-1.5">
                {prefix}
                {onCount > 0 && (
                  <span className="ml-1.5 bg-primary text-primary-foreground rounded-full text-[10px] px-1.5 py-0.5 leading-none">
                    {onCount}
                  </span>
                )}
              </TabsTrigger>
            )
          })}
        </TabsList>

        {CATEGORY_ORDER.map((prefix) => {
          const entries = ENTRIES_BY_CATEGORY[prefix] ?? []
          const onCount = entries.filter((e) => flags[e.flagKey]).length
          return (
            <TabsContent key={prefix} value={prefix}>
              {/* カテゴリヘッダー */}
              <div className="bg-white rounded-lg border mb-4">
                <div className="px-4 py-3 border-b flex items-center justify-between">
                  <div>
                    <h2 className="font-semibold text-sm">{CATEGORY_LABELS[prefix]}</h2>
                    <p className="text-xs text-muted-foreground">{entries.length} 件中 {onCount} 件が ON</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        onCount === entries.length
                          ? "bg-green-100 text-green-800"
                          : onCount === 0
                          ? "bg-gray-100 text-gray-500"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {onCount === entries.length ? "全ON" : onCount === 0 ? "全OFF" : `${onCount}/${entries.length} ON`}
                    </span>
                  </div>
                </div>

                {/* フラグ行一覧 */}
                <div className="divide-y">
                  {entries.map((entry) => {
                    const isOn = flags[entry.flagKey] ?? false
                    const isToggling = toggling.has(entry.flagKey)
                    return (
                      <div
                        key={entry.id}
                        className={`flex items-center justify-between px-4 py-3 transition-colors ${
                          isOn ? "bg-green-50/40" : ""
                        }`}
                      >
                        <div className="flex-1 min-w-0 mr-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-gray-400 shrink-0">{entry.id}</span>
                            <span className="font-medium text-sm truncate">{entry.name}</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{entry.scene}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`text-xs font-medium ${isOn ? "text-green-700" : "text-gray-400"}`}>
                            {isOn ? "ON" : "OFF"}
                          </span>
                          <Switch
                            checked={isOn}
                            disabled={isToggling}
                            onCheckedChange={() => toggle(entry.flagKey, isOn)}
                            aria-label={`${entry.name} を${isOn ? "OFF" : "ON"}にする`}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </TabsContent>
          )
        })}
      </Tabs>
    </div>
  )
}
