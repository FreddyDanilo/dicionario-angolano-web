import crypto from "node:crypto";
import { shouldUseMockStore } from "@/lib/mocks/demo-mode";

const BRIDGE_URL =
  process.env.DUDOPOST_BRIDGE_URL || "https://dudopost.app/api/internal/rewards";

const mockSessions = new Map<string, { visibleMs: number; requiredMs: number; completed: boolean }>();

function isMockBridge(): boolean {
  return !process.env.REWARD_BRIDGE_SECRET && shouldUseMockStore();
}

function mockPost<T>(endpoint: string, payload: Record<string, unknown>): T {
  const requiredMs = 60_000;

  if (endpoint === "/claim") {
    const sid = `demo-sid-${crypto.randomUUID().slice(0, 8)}`;
    const sessionToken = `demo-token-${crypto.randomUUID().slice(0, 8)}`;
    mockSessions.set(sid, { visibleMs: 0, requiredMs, completed: false });
    return {
      sid,
      sessionToken,
      requiredMs,
      visibleMs: 0,
      status: "active",
      returnUrl: process.env.NEXT_PUBLIC_URL || "http://localhost:3000",
    } as T;
  }

  const sid = String(payload.sid ?? "");
  const session = mockSessions.get(sid) ?? { visibleMs: 0, requiredMs, completed: false };

  if (endpoint === "/heartbeat") {
    const delta = Math.max(0, Number(payload.visibleMsDelta ?? 0));
    session.visibleMs = Math.min(session.requiredMs, session.visibleMs + delta);
    mockSessions.set(sid, session);
    return {
      visibleMs: session.visibleMs,
      requiredMs: session.requiredMs,
      remainingMs: Math.max(0, session.requiredMs - session.visibleMs),
      status: session.completed ? "completed" : "active",
    } as T;
  }

  if (endpoint === "/confirm") {
    session.completed = true;
    session.visibleMs = session.requiredMs;
    mockSessions.set(sid, session);
    return {
      ok: true,
      starsAwarded: 1,
      status: "completed",
      returnUrl: process.env.NEXT_PUBLIC_URL || "http://localhost:3000",
    } as T;
  }

  return {
    visibleMs: session.visibleMs,
    requiredMs: session.requiredMs,
    remainingMs: Math.max(0, session.requiredMs - session.visibleMs),
    status: session.completed ? "completed" : "active",
  } as T;
}

function secret(): string {
  const s = process.env.REWARD_BRIDGE_SECRET;
  if (!s || s.length < 32) {
    throw new Error("[reward-bridge] REWARD_BRIDGE_SECRET ausente ou curta (mín. 32).");
  }
  return s;
}

function hmacHex(key: string, data: string): string {
  return crypto.createHmac("sha256", key).update(data, "utf8").digest("hex");
}

/** Assina e chama o bridge do DudoPost (servidor-a-servidor). */
async function post<T>(endpoint: string, payload: Record<string, unknown>): Promise<T> {
  if (isMockBridge()) {
    return mockPost<T>(endpoint, payload);
  }
  const basePath = new URL(BRIDGE_URL).pathname.replace(/\/$/, "");
  const path = `${basePath}${endpoint}`;
  const body = JSON.stringify(payload);
  const timestamp = String(Date.now());
  const nonce = crypto.randomBytes(16).toString("base64url");
  const bodyHex = crypto.createHash("sha256").update(body, "utf8").digest("hex");
  const canonical = ["v1", "POST", path, timestamp, nonce, bodyHex].join("\n");
  const signature = hmacHex(secret(), canonical);

  const res = await fetch(`${BRIDGE_URL}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-dudo-key-id": "v1",
      "x-dudo-timestamp": timestamp,
      "x-dudo-nonce": nonce,
      "x-dudo-signature": signature,
    },
    body,
    signal: AbortSignal.timeout(3000),
  });

  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    const err = new Error(String(data.error ?? "internal")) as Error & {
      status?: number;
      reason?: string;
    };
    err.status = res.status;
    err.reason = String(data.error ?? "internal");
    throw err;
  }
  return data as T;
}

export const rewardBridge = {
  claim: (token: string) => post("/claim", { token }),
  status: (sid: string, sessionToken: string) => post("/status", { sid, sessionToken }),
  heartbeat: (sid: string, sessionToken: string, tabId: string, visibleMsDelta: number) =>
    post("/heartbeat", { sid, sessionToken, tabId, visibleMsDelta }),
  confirm: (sid: string, sessionToken: string, tabId: string, finalVisibleMsDelta: number) =>
    post("/confirm", { sid, sessionToken, tabId, finalVisibleMsDelta }),
};
