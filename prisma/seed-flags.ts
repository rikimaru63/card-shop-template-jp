/**
 * 72 件のフィーチャーフラグキーを SiteSetting に初期値 OFF で投入するシードスクリプト。
 *
 * 既存の値は UPDATE: {} で触らない（一度 ON にしたフラグを上書きしない）。
 * 新規顧客デプロイ時や CI の DB 初期化時に実行する。
 *
 * 実行: npx tsx prisma/seed-flags.ts
 */

import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

const FLAG_KEYS = [
  // A. 集客・見栄え
  "addon.A-01", "addon.A-02", "addon.A-03", "addon.A-04",
  "addon.A-05", "addon.A-06", "addon.A-07", "addon.A-08", "addon.A-09",
  // B. 購買体験
  "addon.B-01", "addon.B-02", "addon.B-03", "addon.B-04",
  "addon.B-05", "addon.B-06", "addon.B-07",
  // BOX
  "addon.BOX-01", "addon.BOX-02", "addon.BOX-03", "addon.BOX-04", "addon.BOX-05",
  // C. 商品表示・検索
  "addon.C-01", "addon.C-02", "addon.C-03", "addon.C-05",
  "addon.C-06", "addon.C-07", "addon.C-08", "addon.C-09",
  // D. 商品管理
  "addon.D-01", "addon.D-02", "addon.D-03", "addon.D-04",
  "addon.D-05", "addon.D-06", "addon.D-07",
  // E. 注文管理
  "addon.E-01", "addon.E-02", "addon.E-03", "addon.E-04", "addon.E-05",
  // F. 決済
  "addon.F-01",
  // G. 配送・関税
  "addon.G-02", "addon.G-03", "addon.G-04", "addon.G-05", "addon.G-06", "addon.G-07",
  // H. 計測
  "addon.H-01", "addon.H-02", "addon.H-03", "addon.H-04",
  // I. 認証
  "addon.I-01", "addon.I-02", "addon.I-04",
  // J. インフラ
  "addon.J-01", "addon.J-02", "addon.J-03", "addon.J-04", "addon.J-06",
  // K. 管理ダッシュボード
  "addon.K-01", "addon.K-02", "addon.K-03", "addon.K-04",
  "addon.K-05", "addon.K-06", "addon.K-07",
  // L. ジャンル・データ
  "addon.L-01", "addon.L-03", "addon.L-04", "addon.L-05", "addon.L-06",
]

async function main() {
  for (const key of FLAG_KEYS) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: {},           // 既存値は触らない
      create: { key, value: "off" }, // 初期値 OFF
    })
  }
  console.log(`Seeded ${FLAG_KEYS.length} flag keys (default OFF)`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
