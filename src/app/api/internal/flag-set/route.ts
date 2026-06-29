import { NextRequest, NextResponse } from "next/server"
import { setFeatureFlag, FLAG_KEYS } from "@/lib/feature-flags"

const ALLOWED_KEYS = new Set(Object.values(FLAG_KEYS))

/**
 * POST /api/internal/flag-set
 *
 * wego-shop 中央管制からフラグを ON/OFF にするための内部 webhook エンドポイント。
 *
 * 認証: ヘッダー X-Internal-Token が env INTERNAL_API_TOKEN と一致すること。
 *
 * リクエスト Body: { key: string, enabled: boolean }
 * 成功レスポンス: 200 { success: true }
 * 認証失敗: 401 { error: "Unauthorized" }
 * バリデーション失敗: 400 { error: "Invalid input" | "Unknown flag key" }
 */
export async function POST(request: NextRequest) {
  // 認証
  const token = request.headers.get("X-Internal-Token")
  if (!token || token !== process.env.INTERNAL_API_TOKEN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // JSON パース
  let body: { key?: unknown; enabled?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const { key, enabled } = body

  // バリデーション
  if (typeof key !== "string" || typeof enabled !== "boolean") {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 })
  }
  if (!ALLOWED_KEYS.has(key as (typeof FLAG_KEYS)[keyof typeof FLAG_KEYS])) {
    return NextResponse.json({ error: "Unknown flag key" }, { status: 400 })
  }

  // フラグ更新 (DB upsert + キャッシュ invalidate)
  await setFeatureFlag(key, enabled)
  return NextResponse.json({ success: true })
}
