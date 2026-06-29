import { NextRequest, NextResponse } from "next/server"
import { isAdminAuthorized } from "@/lib/admin-auth"
import { getAllFeatureFlags, setFeatureFlag, FLAG_KEYS } from "@/lib/feature-flags"

const ALLOWED_KEYS = new Set(Object.values(FLAG_KEYS))

/**
 * GET /api/admin/features
 *
 * 全フラグの現在状態を返す。
 * レスポンス例: { "addon.A-01": true, "addon.A-02": false, ... }
 */
export async function GET(request: NextRequest) {
  if (!(await isAdminAuthorized(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const flags = await getAllFeatureFlags()
  return NextResponse.json(flags)
}

/**
 * POST /api/admin/features
 *
 * 指定したフラグを ON/OFF に切り替える。
 * リクエスト Body: { key: string, enabled: boolean }
 */
export async function POST(request: NextRequest) {
  if (!(await isAdminAuthorized(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  let body: { key?: unknown; enabled?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const { key, enabled } = body

  if (typeof key !== "string" || typeof enabled !== "boolean") {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 })
  }
  if (!ALLOWED_KEYS.has(key as (typeof FLAG_KEYS)[keyof typeof FLAG_KEYS])) {
    return NextResponse.json({ error: "Unknown flag key" }, { status: 400 })
  }

  try {
    await setFeatureFlag(key, enabled)
  } catch (err) {
    console.error("[admin/features] setFeatureFlag failed:", err)
    return NextResponse.json({ error: "Internal error" }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
