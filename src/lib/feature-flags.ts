/**
 * 機能フラグ（Feature Flags）
 *
 * 【env 系フラグ】
 * テンプレ展開先ごとに「扱う商品タイプ」「グレーディング機能の有無」を env で切り替える。
 * デフォルトは ON。env に `"false"` を明示設定したときだけ OFF になる。
 * → 設定しなければ従来挙動なので、本家テンプレや他のテンプレ展開先には影響なし。
 *
 * OFF 時は、UI から該当項目を完全に非表示にし、API 側でも値を拒否する（保険）。
 *
 * env 例:
 *   NEXT_PUBLIC_ENABLE_BOX="false"      // BOX商品（未開封パック・ボックス）非表示
 *   NEXT_PUBLIC_ENABLE_OTHER="false"    // OTHER カテゴリ非表示
 *   NEXT_PUBLIC_ENABLE_GRADING="false"  // PSA / グレーディング関連 全非表示
 *
 * 【DB 系フラグ (addon.* キー)】
 * SiteSetting テーブルに key="addon.X-YY", value="on"|"off" で保存。
 * isFeatureEnabled(key) で読み出し、60 秒間 in-memory キャッシュする。
 * webhook /api/internal/flag-set から setFeatureFlag() で書き込む。
 */

const isFalse = (v: string | undefined) => v === "false"

export const features = {
  /** BOX商品（未開封パック・ボックス）の取扱 */
  enableBox: !isFalse(process.env.NEXT_PUBLIC_ENABLE_BOX),
  /** OTHER カテゴリ商品の取扱 */
  enableOther: !isFalse(process.env.NEXT_PUBLIC_ENABLE_OTHER),
  /** グレーディング関連（PSA condition + graded/gradingCompany/grade フィールド + 鑑定品導線）*/
  enableGrading: !isFalse(process.env.NEXT_PUBLIC_ENABLE_GRADING),
}

/**
 * productType 配列から、無効化されているものを除外する
 * @example filterEnabledProductTypes([{code:"SINGLE"},{code:"BOX"}])
 *   → enableBox=false なら [{code:"SINGLE"}]
 */
export function filterEnabledProductTypes<T extends { code: string }>(items: T[]): T[] {
  return items.filter((t) => {
    if (t.code === "BOX" && !features.enableBox) return false
    if (t.code === "OTHER" && !features.enableOther) return false
    return true
  })
}

/**
 * condition 配列から、無効化されているものを除外する
 * PSA は enableGrading フラグで制御
 */
export function filterEnabledConditions<T extends { code: string }>(items: T[]): T[] {
  return items.filter((c) => {
    if (c.code === "PSA" && !features.enableGrading) return false
    return true
  })
}

/**
 * サーバ側ガード：受け取った productType が現在の env で許可されているかをチェック
 * 不正値ならエラーメッセージを返す（null なら OK）
 */
export function validateProductType(productType: string | null | undefined): string | null {
  if (!productType) return null
  if (productType === "BOX" && !features.enableBox) {
    return "BOX商品の登録は現在無効化されています"
  }
  if (productType === "OTHER" && !features.enableOther) {
    return "その他カテゴリの登録は現在無効化されています"
  }
  return null
}

/**
 * サーバ側ガード：受け取った condition と graded 関連が現在の env で許可されているかをチェック
 * graded は boolean / string "true" / number 1 のいずれでも正規化して判定する
 */
export function validateGradingFields(input: {
  condition?: unknown
  graded?: unknown
  gradingCompany?: unknown
  grade?: unknown
}): string | null {
  if (!features.enableGrading) {
    if (input.condition === "PSA") {
      return "PSA グレーディング商品の登録は現在無効化されています"
    }
    // boolean true / string "true" / number 1 をすべて graded=true として扱う
    const gradedNormalized = input.graded === true || input.graded === "true" || input.graded === 1
    if (gradedNormalized) {
      return "グレーディング情報の登録は現在無効化されています"
    }
    if (input.gradingCompany || input.grade) {
      return "グレーディング情報の登録は現在無効化されています"
    }
  }
  return null
}

/**
 * サーバ側ガード：category slug が現在の env で許可されているかをチェック
 * "other-cards" は enableOther=false の時に拒否する
 */
export function validateCategory(categorySlug: string | null | undefined): string | null {
  if (!categorySlug) return null
  if (categorySlug === "other-cards" && !features.enableOther) {
    return "その他カテゴリの登録は現在無効化されています"
  }
  return null
}

/**
 * サーバ側ガード：game 値が現在の env で許可されているかをチェック
 * "other" は enableOther=false の時に拒否する
 */
export function validateGame(game: string | null | undefined): string | null {
  if (!game) return null
  if (game === "other" && !features.enableOther) {
    return "その他ゲームカテゴリの登録は現在無効化されています"
  }
  return null
}

/**
 * サーバ側ガード：CSV cardType 値が現在の env で許可されているかをチェック
 * "other" は enableOther=false の時に拒否する
 */
export function validateCardType(cardType: string | null | undefined): string | null {
  if (!cardType) return null
  if (cardType === "other" && !features.enableOther) {
    return "その他カードタイプの登録は現在無効化されています"
  }
  return null
}

/**
 * 公開 API の WHERE 句に常時適用する機能フラグフィルタを返す
 * - enableBox=false → productType が BOX の商品を除外
 * - enableOther=false → productType が OTHER / category slug が other-cards の商品を除外
 * - enableGrading=false → condition が PSA の商品を除外
 *
 * 呼び出し側で `where.AND` にスプレッドまたは push して使う。
 * @example
 *   const where: Prisma.ProductWhereInput = { published: true, ...buildFeatureFlagWhere() }
 */
export function buildFeatureFlagWhere(): import("@prisma/client").Prisma.ProductWhereInput {
  const conditions: import("@prisma/client").Prisma.ProductWhereInput[] = []

  if (!features.enableBox) {
    conditions.push({ NOT: { productType: "BOX" } })
  }
  if (!features.enableOther) {
    conditions.push({ NOT: { productType: "OTHER" } })
    conditions.push({ NOT: { category: { slug: "other-cards" } } })
  }
  if (!features.enableGrading) {
    conditions.push({ NOT: { condition: "PSA" } })
  }

  if (conditions.length === 0) return {}
  return { AND: conditions }
}

// =============================================================================
// DB 系フラグ (addon.* キー) — INFRA-01
// =============================================================================

import { prisma } from "@/lib/prisma"

/** 60 秒間 in-memory キャッシュ。setFeatureFlag() 呼び出し時に即時 invalidate。 */
const _flagCache = new Map<string, { value: boolean; expires: number }>()
const _FLAG_TTL_MS = 60_000

/**
 * 指定キーのフラグが有効か (DB の SiteSetting.value === "on") を返す。
 * キーが存在しない場合・値が "on" 以外の場合はすべて false。
 * 60 秒間 in-memory キャッシュ。
 */
export async function isFeatureEnabled(key: string): Promise<boolean> {
  const now = Date.now()
  const cached = _flagCache.get(key)
  if (cached && cached.expires > now) return cached.value

  const row = await prisma.siteSetting.findUnique({ where: { key } })
  const enabled = row?.value === "on"
  _flagCache.set(key, { value: enabled, expires: now + _FLAG_TTL_MS })
  return enabled
}

/**
 * フラグを ON/OFF にセット。in-memory キャッシュを即時 invalidate。
 */
export async function setFeatureFlag(key: string, enabled: boolean): Promise<void> {
  await prisma.siteSetting.upsert({
    where: { key },
    update: { value: enabled ? "on" : "off" },
    create: { key, value: enabled ? "on" : "off" },
  })
  _flagCache.delete(key)
}

/**
 * 全フラグの現在状態を一括取得 (admin 画面用)。
 */
export async function getAllFeatureFlags(): Promise<Record<string, boolean>> {
  const rows = await prisma.siteSetting.findMany({
    where: { key: { startsWith: "addon." } },
  })
  const result: Record<string, boolean> = {}
  for (const row of rows) {
    result[row.key] = row.value === "on"
  }
  return result
}

/**
 * 全 in-memory キャッシュを invalidate (テスト・admin 画面用)。
 */
export function clearFlagCache(): void {
  _flagCache.clear()
}

/**
 * 72 件のフラグキー定数。タイポ防止のため、各機能はこの定数を使う。
 */
export const FLAG_KEYS = {
  // A. 集客・見栄え
  A_01: "addon.A-01",
  A_02: "addon.A-02",
  A_03: "addon.A-03",
  A_04: "addon.A-04",
  A_05: "addon.A-05",
  A_06: "addon.A-06",
  A_07: "addon.A-07",
  A_08: "addon.A-08",
  A_09: "addon.A-09",
  // B. 購買体験
  B_01: "addon.B-01",
  B_02: "addon.B-02",
  B_03: "addon.B-03",
  B_04: "addon.B-04",
  B_05: "addon.B-05",
  B_06: "addon.B-06",
  B_07: "addon.B-07",
  // BOX
  BOX_01: "addon.BOX-01",
  BOX_02: "addon.BOX-02",
  BOX_03: "addon.BOX-03",
  BOX_04: "addon.BOX-04",
  BOX_05: "addon.BOX-05",
  // C. 商品表示・検索
  C_01: "addon.C-01",
  C_02: "addon.C-02",
  C_03: "addon.C-03",
  C_05: "addon.C-05",
  C_06: "addon.C-06",
  C_07: "addon.C-07",
  C_08: "addon.C-08",
  C_09: "addon.C-09",
  // D. 商品管理
  D_01: "addon.D-01",
  D_02: "addon.D-02",
  D_03: "addon.D-03",
  D_04: "addon.D-04",
  D_05: "addon.D-05",
  D_06: "addon.D-06",
  D_07: "addon.D-07",
  // E. 注文管理
  E_01: "addon.E-01",
  E_02: "addon.E-02",
  E_03: "addon.E-03",
  E_04: "addon.E-04",
  E_05: "addon.E-05",
  // F. 決済
  F_01: "addon.F-01",
  // G. 配送・関税
  G_02: "addon.G-02",
  G_03: "addon.G-03",
  G_04: "addon.G-04",
  G_05: "addon.G-05",
  G_06: "addon.G-06",
  G_07: "addon.G-07",
  // H. 計測
  H_01: "addon.H-01",
  H_02: "addon.H-02",
  H_03: "addon.H-03",
  H_04: "addon.H-04",
  // I. 認証
  I_01: "addon.I-01",
  I_02: "addon.I-02",
  I_04: "addon.I-04",
  // J. インフラ
  J_01: "addon.J-01",
  J_02: "addon.J-02",
  J_03: "addon.J-03",
  J_04: "addon.J-04",
  J_06: "addon.J-06",
  // K. 管理ダッシュボード
  K_01: "addon.K-01",
  K_02: "addon.K-02",
  K_03: "addon.K-03",
  K_04: "addon.K-04",
  K_05: "addon.K-05",
  K_06: "addon.K-06",
  K_07: "addon.K-07",
  // L. ジャンル・データ
  L_01: "addon.L-01",
  L_03: "addon.L-03",
  L_04: "addon.L-04",
  L_05: "addon.L-05",
  L_06: "addon.L-06",
} as const

export type FlagKey = (typeof FLAG_KEYS)[keyof typeof FLAG_KEYS]
