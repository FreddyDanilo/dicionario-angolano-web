import { NextResponse } from "next/server";
import { rewardBridge } from "@/lib/reward-bridge";
import { REWARD_COOKIE, REWARD_COOKIE_MAX_AGE } from "@/lib/reward-cookie";
import { rateLimit } from "@/lib/rate-limit";
import { i18n } from "@/i18n.config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TOKEN_RE = /^[0-9a-f-]{36}\.[A-Za-z0-9_-]{43}$/;
const ALLOWED_ORIGIN = process.env.DUDOPOST_APP_URL || "https://dudopost.app";

function originOf(value: string): string | null {
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  const requestOrigin =
    originOf(req.headers.get("origin") ?? "") ?? originOf(req.headers.get("referer") ?? "");
  if (requestOrigin !== ALLOWED_ORIGIN) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  const rl = await rateLimit("reward-claim", { limit: 10, windowMs: 60_000 });
  if (!rl.ok) {
    return NextResponse.redirect(new URL(`/pt/recompensa?estado=invalido`, req.url), 303);
  }

  const form = await req.formData().catch(() => null);
  const token = form?.get("t");
  const rawLang = form?.get("lang");
  const lang = rawLang === "en" || rawLang === "pt" ? String(rawLang) : i18n.defaultLocale;

  if (typeof token !== "string" || !TOKEN_RE.test(token)) {
    return NextResponse.redirect(new URL(`/${lang}/recompensa?estado=invalido`, req.url), 303);
  }

  try {
    const claim = (await rewardBridge.claim(token)) as {
      sid: string;
      sessionToken: string;
    };
    const res = NextResponse.redirect(new URL(`/${lang}/recompensa`, req.url), 303);
    res.cookies.set(REWARD_COOKIE, `${claim.sid}.${claim.sessionToken}`, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: REWARD_COOKIE_MAX_AGE,
    });
    return res;
  } catch (e) {
    const status = (e as { status?: number }).status ?? 500;
    const estado = status === 410 ? "expirado" : "invalido";
    return NextResponse.redirect(new URL(`/${lang}/recompensa?estado=${estado}`, req.url), 303);
  }
}
