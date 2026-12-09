import { sql } from "drizzle-orm";
import { connection, type NextRequest } from "next/server";
import { getDb } from "@/lib/server/db";

/*
 * For the uptime monitor (playbook: Monitoring, "Uptime").
 *
 * Plain /api/health only says the app is serving and never touches Postgres.
 * Neon's free compute sleeps after 5 idle minutes; a 5-minute monitor that ran
 * a query kept it awake around the clock and spent the month's compute quota
 * in 18 days (outage of 2026-11-19).
 *
 * /api/health?db=1 also runs `select 1` and answers 503 when Postgres can't be
 * reached. Point a slow monitor (hourly) at it, never a 5-minute one.
 */
export async function GET(request: NextRequest) {
  await connection();
  const headers = { "Cache-Control": "no-store" };
  if (request.nextUrl.searchParams.get("db") !== "1") return Response.json({ ok: true }, { headers });

  const started = Date.now();
  try {
    await Promise.race([getDb().execute(sql`select 1`), new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 5000))]);
    return Response.json({ ok: true, db: "up", ms: Date.now() - started }, { headers });
  } catch {
    return Response.json({ ok: false, db: "down", ms: Date.now() - started }, { status: 503, headers });
  }
}
