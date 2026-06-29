import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

/**
 * GET /api/health
 *
 * 死活監視エンドポイント。DB接続も確認する。
 * - 正常時: 200 { status: "ok", db: "ok", ... }
 * - DB不通時: 503 { status: "error", db: "error", ... }
 *
 * UptimeRobot などの外部監視サービスがポーリングする想定。
 * SELECT 1 相当の軽量クエリで DB コネクションが生きているかをチェック。
 */
export async function GET() {
  let dbOk = true

  try {
    await prisma.$queryRaw`SELECT 1`
  } catch {
    dbOk = false
  }

  const httpStatus = dbOk ? 200 : 503

  return NextResponse.json(
    {
      status: dbOk ? 'ok' : 'error',
      db: dbOk ? 'ok' : 'error',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV,
    },
    { status: httpStatus }
  )
}