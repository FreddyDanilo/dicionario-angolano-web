import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { rewardBridge } from "@/lib/reward-bridge";
import { REWARD_COOKIE, parseRewardCookie, sameOrigin } from "@/lib/reward-cookie";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return new NextResponse("Forbidden", { status: 403 });

  const store = await cookies();
  const parsed = parseRewardCookie(store.get(REWARD_COOKIE)?.value);
  if (!parsed) return NextResponse.json({ error: "invalid" }, { status: 401 });

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const tabId = String(body?.tabId ?? "");
  const finalVisibleMsDelta = Number(body?.finalVisibleMsDelta ?? 0);
  if (!tabId || !Number.isFinite(finalVisibleMsDelta)) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  try {
    const result = (await rewardBridge.confirm(
      parsed.sid,
      parsed.sessionToken,
      tabId,
      Math.max(0, Math.min(finalVisibleMsDelta, 30_000)),
    )) as { credited: boolean; stars: number; returnUrl: string; reason?: string | null };

    const res = NextResponse.json({
      ok: true,
      credited: result.credited,
      stars: result.stars,
      returnUrl: result.returnUrl,
      reason: result.reason ?? null,
    });
    res.cookies.set(REWARD_COOKIE, "", {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
    return res;
  } catch (e) {
    const err = e as { status?: number; reason?: string };
    return NextResponse.json({ error: err.reason ?? "internal" }, { status: err.status ?? 500 });
  }
}
