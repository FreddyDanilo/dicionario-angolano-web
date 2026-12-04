import {
  signToken,
  verifyToken,
  isRole,
  hasMinimumRole,
  isAuthConfigured,
  ROLES,
} from "./auth";

const VALID_SECRET = "super-secret-jwt-key-with-at-least-32-chars-long!";

describe("auth library", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv, JWT_SECRET: VALID_SECRET };
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  describe("isRole", () => {
    it("should return true for valid roles", () => {
      for (const role of ROLES) {
        expect(isRole(role)).toBe(true);
      }
    });

    it("should return false for invalid roles or non-strings", () => {
      expect(isRole("GUEST")).toBe(false);
      expect(isRole("")).toBe(false);
      expect(isRole(null)).toBe(false);
      expect(isRole(123)).toBe(false);
    });
  });

  describe("hasMinimumRole", () => {
    it("should correctly compare role hierarchy", () => {
      expect(hasMinimumRole("SUPER_ADMIN", "ADMIN")).toBe(true);
      expect(hasMinimumRole("ADMIN", "ADMIN")).toBe(true);
      expect(hasMinimumRole("EDITOR", "ADMIN")).toBe(false);
      expect(hasMinimumRole("AUTHOR", "EDITOR")).toBe(false);
      expect(hasMinimumRole("SUPER_ADMIN", "AUTHOR")).toBe(true);
    });

    it("should return false if either role is invalid", () => {
      expect(hasMinimumRole("INVALID" as any, "ADMIN")).toBe(false);
      expect(hasMinimumRole("ADMIN", "INVALID" as any)).toBe(false);
    });
  });

  describe("isAuthConfigured", () => {
    it("should return true when JWT_SECRET is at least 32 characters", () => {
      process.env.JWT_SECRET = VALID_SECRET;
      expect(isAuthConfigured()).toBe(true);
    });

    it("should return false when JWT_SECRET is missing or short", () => {
      delete process.env.JWT_SECRET;
      expect(isAuthConfigured()).toBe(false);

      process.env.JWT_SECRET = "too-short";
      expect(isAuthConfigured()).toBe(false);
    });
  });

  describe("signToken & verifyToken", () => {
    it("should sign a token and verify it correctly", async () => {
      const input = {
        sub: "user-123",
        email: "admin@dicionarioangolano.com",
        role: "ADMIN" as const,
      };

      const token = await signToken(input, "1h");
      expect(typeof token).toBe("string");

      const payload = await verifyToken(token);
      expect(payload).not.toBeNull();
      expect(payload?.sub).toBe("user-123");
      expect(payload?.userId).toBe("user-123");
      expect(payload?.email).toBe("admin@dicionarioangolano.com");
      expect(payload?.role).toBe("ADMIN");
    });

    it("should throw when trying to sign with a weak or missing secret", async () => {
      process.env.JWT_SECRET = "short";

      await expect(
        signToken({
          sub: "user-123",
          email: "test@example.com",
          role: "ADMIN",
        }),
      ).rejects.toThrow(/JWT_SECRET is missing or too short/);
    });

    it("should throw when signing without a subject", async () => {
      await expect(
        signToken({
          sub: "",
          email: "test@example.com",
          role: "ADMIN",
        }),
      ).rejects.toThrow(/refusing to sign a token without a subject/);
    });

    it("should throw when signing with an unknown role", async () => {
      await expect(
        signToken({
          sub: "user-123",
          email: "test@example.com",
          role: "INVALID_ROLE" as any,
        }),
      ).rejects.toThrow(/refusing to sign a token with an unknown role/);
    });

    it("should return null when verifying an empty, invalid, or tampered token", async () => {
      expect(await verifyToken("")).toBeNull();
      expect(await verifyToken("invalid.token.structure")).toBeNull();

      const validToken = await signToken({
        sub: "user-1",
        email: "user@test.com",
        role: "EDITOR",
      });

      // Tamper with the payload
      const parts = validToken.split(".");
      parts[1] = Buffer.from(JSON.stringify({ sub: "hacked" })).toString("base64url");
      const tampered = parts.join(".");

      expect(await verifyToken(tampered)).toBeNull();
    });
  });
});
