import { timingSafeEqual } from "crypto"
import { NextRequest, NextResponse } from "next/server"
import { setFeatureFlag, FLAG_KEYS } from "@/lib/feature-flags"

const ALLOWED_KEYS = new Set(Object.values(FLAG_KEYS))

/**
 * POST /api/internal/flag-set
 *
 * wego-shop 中央管制からフラグを ON/OFF にするための内部 webhook エンドポイント。
 *
 * 認証: ヘッダー X-Internal-Token が env INTERNAL_API_TOKEN と一致すること。
 * トークン比較はタイミング攻撃対策のため crypto.timingSafeEqual を使用。
 * INTERNAL_API_TOKEN 未設定時は 500 を返す（未設定でも通過させない）。
 *
 * リクエスト Body: { key: string, enabled: boolean }
 * 成功レスポンス: 200 { success: true }
 * 認証失敗: 401 { error: "Unauthorized" }
 * バリデーション失敗: 400 { error: "Invalid input" | "Unknown flag key" }
 * サーバー設定不備: 500 { error: "Server misconfigured" }
 */
export async function POST(request: NextRequest) {
  // env トークン未設定チェック（未設定のまま認証を通過させない）
  const envToken = process.env.INTERNAL_API_TOKEN
  if (!envToken) {
    return NextResponse.json({ error: "Server misconfigured" }, { status: 500 })
  }

  // 認証（タイミング攻撃対策: timingSafeEqual で定数時間比較）
  // Buffer.byteLength 基準で比較 → 多バイト文字を含む token でも RangeError にならない
  const token = request.headers.get("X-Internal-Token")
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  const tokenBuf = Buffer.from(token)
  const envBuf = Buffer.from(envToken)
  if (tokenBuf.byteLength !== envBuf.byteLength) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  const authorized = timingSafeEqual(tokenBuf, envBuf)
  if (!authorized) {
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
  try {
    await setFeatureFlag(key, enabled)
  } catch (err) {
    console.error("[flag-set] setFeatureFlag failed:", err)
    return NextResponse.json({ error: "Internal error" }, { status: 500 })
  }
  return NextResponse.json({ success: true })
}
