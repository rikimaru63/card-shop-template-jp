/**
 * 機能フラグ（Feature Flags）
 *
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
