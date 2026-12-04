import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { rewardBridge } from "@/lib/reward-bridge";
import {
  REWARD_COOKIE,
  REWARD_COOKIE_MAX_AGE,
  parseRewardCookie,
  sameOrigin,
} from "@/lib/reward-cookie";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return new NextResponse("Forbidden", { status: 403 });

  const store = await cookies();
  const parsed = parseRewardCookie(store.get(REWARD_COOKIE)?.value);
  if (!parsed) return NextResponse.json({ error: "invalid" }, { status: 401 });

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const tabId = String(body?.tabId ?? "");
  const visibleMsDelta = Number(body?.visibleMsDelta ?? 0);
  if (!tabId || !Number.isFinite(visibleMsDelta)) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  try {
    const result = (await rewardBridge.heartbeat(
      parsed.sid,
      parsed.sessionToken,
      tabId,
      Math.max(0, Math.min(visibleMsDelta, 30_000)),
    )) as { visibleMs: number; remainingMs: number; startedAt: number | null };
    const res = NextResponse.json({ ok: true, ...result });
    res.cookies.set(REWARD_COOKIE, `${parsed.sid}.${parsed.sessionToken}`, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: REWARD_COOKIE_MAX_AGE,
    });
    return res;
  } catch (e) {
    const err = e as { status?: number; reason?: string };
    return NextResponse.json({ error: err.reason ?? "internal" }, { status: err.status ?? 500 });
  }
}
