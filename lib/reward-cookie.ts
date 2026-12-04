export const REWARD_COOKIE = "__Host-dp_reward";
export const REWARD_COOKIE_MAX_AGE = 900;

/** `sid.sessionToken` — ambos opacos; o browser nunca os lê por JS (HttpOnly). */
export function parseRewardCookie(
  value: string | undefined,
): { sid: string; sessionToken: string } | null {
  if (!value) return null;
  const idx = value.indexOf(".");
  if (idx <= 0 || idx === value.length - 1) return null;
  const sid = value.slice(0, idx);
  const sessionToken = value.slice(idx + 1);
  if (sid.length > 64 || sessionToken.length > 96) return null;
  if (!/^[0-9a-f-]+$/.test(sid)) return null;
  return { sid, sessionToken };
}

/** Heartbeat/complete só aceitam pedidos do próprio dicionário. */
export function sameOrigin(req: Request): boolean {
  const fs = req.headers.get("sec-fetch-site");
  if (fs === "same-origin" || fs === "none") return true;
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host) return true; // server-to-server / curl
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
