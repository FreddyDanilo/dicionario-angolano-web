import { buildSecurityHeaders } from "./security-headers.mjs";

describe("buildSecurityHeaders", () => {
  it("should return the standard security headers for production", () => {
    const headers = buildSecurityHeaders({ isDev: false });
    const headerMap = Object.fromEntries(headers.map((h) => [h.key, h.value]));

    expect(headerMap["X-Content-Type-Options"]).toBe("nosniff");
    expect(headerMap["X-Frame-Options"]).toBe("DENY");
    expect(headerMap["Referrer-Policy"]).toBe("strict-origin-when-cross-origin");
    expect(headerMap["Strict-Transport-Security"]).toContain("max-age=63072000");
    expect(headerMap["Cross-Origin-Opener-Policy"]).toBe("same-origin-allow-popups");
    expect(headerMap["Cross-Origin-Resource-Policy"]).toBe("same-site");
    expect(headerMap["X-DNS-Prefetch-Control"]).toBe("on");
    expect(headerMap["Permissions-Policy"]).toContain("camera=()");
    expect(headerMap["Permissions-Policy"]).toContain("microphone=(self)");
  });

  it("should configure strict CSP for production without unsafe-eval or localhost", () => {
    const headers = buildSecurityHeaders({ isDev: false });
    const csp = headers.find((h) => h.key === "Content-Security-Policy")?.value;

    expect(csp).toBeDefined();
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).not.toContain("'unsafe-eval'");
    expect(csp).not.toContain("localhost");
  });

  it("should allow unsafe-eval and localhost web-sockets in development mode", () => {
    const headers = buildSecurityHeaders({ isDev: true });
    const csp = headers.find((h) => h.key === "Content-Security-Policy")?.value;

    expect(csp).toBeDefined();
    expect(csp).toContain("'unsafe-eval'");
    expect(csp).toContain("ws:");
    expect(csp).toContain("http://localhost:*");
  });
});
