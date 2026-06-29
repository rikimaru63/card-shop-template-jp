/**
 * isFeatureEnabled と setFeatureFlag の単体テスト。
 * prisma クライアントをモックして DB なしで動作確認する。
 *
 * vi.mock はファイル先頭にホイストされるため、ファクトリ内で vi.fn() を直接定義し、
 * モックインスタンス経由でアサーションを行う。
 */

import { describe, it, expect, vi, beforeEach } from "vitest"

// vi.mock はホイストされる。ファクトリ内で vi.fn() を直接記述すること。
vi.mock("@/lib/prisma", () => ({
  prisma: {
    siteSetting: {
      findUnique: vi.fn(),
      upsert: vi.fn(),
      findMany: vi.fn().mockResolvedValue([]),
    },
  },
}))

// モック後にインポート（型解決のため as でキャスト）
import { prisma } from "@/lib/prisma"
import {
  isFeatureEnabled,
  setFeatureFlag,
  clearFlagCache,
} from "@/lib/feature-flags"

// テスト用のヘルパー型
const mockFindUnique = vi.mocked(prisma.siteSetting.findUnique)
const mockUpsert = vi.mocked(prisma.siteSetting.upsert)

describe("isFeatureEnabled", () => {
  beforeEach(() => {
    clearFlagCache()
    vi.clearAllMocks()
  })

  it("キーが存在しない場合は false を返す", async () => {
    mockFindUnique.mockResolvedValueOnce(null)
    const result = await isFeatureEnabled("addon.A-01")
    expect(result).toBe(false)
    expect(mockFindUnique).toHaveBeenCalledTimes(1)
  })

  it("value が 'on' の場合は true を返す", async () => {
    mockFindUnique.mockResolvedValueOnce({
      id: "1",
      key: "addon.B-01",
      value: "on",
      updatedAt: new Date(),
    })
    const result = await isFeatureEnabled("addon.B-01")
    expect(result).toBe(true)
  })

  it("value が 'off' の場合は false を返す", async () => {
    mockFindUnique.mockResolvedValueOnce({
      id: "2",
      key: "addon.C-01",
      value: "off",
      updatedAt: new Date(),
    })
    const result = await isFeatureEnabled("addon.C-01")
    expect(result).toBe(false)
  })

  it("60 秒以内の連続呼び出しは DB クエリを 1 回のみ発行する（キャッシュ動作）", async () => {
    mockFindUnique.mockResolvedValueOnce({
      id: "3",
      key: "addon.D-01",
      value: "on",
      updatedAt: new Date(),
    })

    const first = await isFeatureEnabled("addon.D-01")
    const second = await isFeatureEnabled("addon.D-01")

    expect(first).toBe(true)
    expect(second).toBe(true)
    expect(mockFindUnique).toHaveBeenCalledTimes(1) // 2 回目はキャッシュヒット
  })

  it("DB 行は存在するが value が null の場合は false を返す", async () => {
    mockFindUnique.mockResolvedValueOnce({
      id: "5",
      key: "addon.F-01",
      value: null,
      updatedAt: new Date(),
    } as any)
    const result = await isFeatureEnabled("addon.F-01")
    expect(result).toBe(false)
  })

  it("setFeatureFlag 後はキャッシュが invalidate されて新しい値が反映される", async () => {
    // 最初の読み込みは off
    mockFindUnique.mockResolvedValueOnce({
      id: "4",
      key: "addon.E-01",
      value: "off",
      updatedAt: new Date(),
    })
    mockUpsert.mockResolvedValueOnce(undefined as any)
    // setFeatureFlag 後の再読み込みは on
    mockFindUnique.mockResolvedValueOnce({
      id: "4",
      key: "addon.E-01",
      value: "on",
      updatedAt: new Date(),
    })

    const before = await isFeatureEnabled("addon.E-01")
    expect(before).toBe(false)

    await setFeatureFlag("addon.E-01", true)

    const after = await isFeatureEnabled("addon.E-01")
    expect(after).toBe(true)
    // キャッシュが消えたので DB 再読み込みされた（合計 2 回）
    expect(mockFindUnique).toHaveBeenCalledTimes(2)
  })
})
