import { verifyAuth, verifyRole } from "./auth-server";
import { cookies } from "next/headers";
import { verifyToken } from "./auth";
import { redirect } from "next/navigation";

jest.mock("./auth", () => ({
  verifyToken: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  redirect: jest.fn((url: string) => {
    const error = new Error(`NEXT_REDIRECT:${url}`);
    (error as any).digest = `NEXT_REDIRECT;replace;${url};307;;`;
    throw error;
  }),
}));

describe("auth-server", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("verifyAuth", () => {
    it("should redirect to /login when auth-token cookie is missing", async () => {
      (cookies as jest.Mock).mockResolvedValue({
        get: jest.fn().mockReturnValue(undefined),
      });

      await expect(verifyAuth()).rejects.toThrow("NEXT_REDIRECT:/login");
      expect(redirect).toHaveBeenCalledWith("/login");
    });

    it("should redirect to /login when token verification fails", async () => {
      (cookies as jest.Mock).mockResolvedValue({
        get: jest.fn().mockReturnValue({ value: "invalid-token" }),
      });
      (verifyToken as jest.Mock).mockResolvedValue(null);

      await expect(verifyAuth()).rejects.toThrow("NEXT_REDIRECT:/login");
      expect(redirect).toHaveBeenCalledWith("/login");
    });

    it("should return payload when token is valid", async () => {
      (cookies as jest.Mock).mockResolvedValue({
        get: jest.fn().mockReturnValue({ value: "valid-token" }),
      });
      const mockPayload = {
        sub: "user-1",
        userId: "user-1",
        email: "admin@test.com",
        role: "ADMIN",
      };
      (verifyToken as jest.Mock).mockResolvedValue(mockPayload);

      const result = await verifyAuth();
      expect(result).toEqual(mockPayload);
      expect(redirect).not.toHaveBeenCalled();
    });
  });

  describe("verifyRole", () => {
    it("should allow users with authorized roles", async () => {
      (cookies as jest.Mock).mockResolvedValue({
        get: jest.fn().mockReturnValue({ value: "valid-token" }),
      });
      (verifyToken as jest.Mock).mockResolvedValue({
        sub: "user-1",
        role: "ADMIN",
      });

      const payload = await verifyRole(["ADMIN", "SUPER_ADMIN"]);
      expect(payload.role).toBe("ADMIN");
    });

    it("should throw error when user does not have permission", async () => {
      (cookies as jest.Mock).mockResolvedValue({
        get: jest.fn().mockReturnValue({ value: "valid-token" }),
      });
      (verifyToken as jest.Mock).mockResolvedValue({
        sub: "user-1",
        role: "AUTHOR",
      });

      await expect(verifyRole(["ADMIN", "SUPER_ADMIN"])).rejects.toThrow(
        "Sem permissão",
      );
    });
  });
});
