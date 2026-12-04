import { sendSuggestion, updateSuggestionStatus } from "./suggestion.actions";
import { createSuggestion, updateSuggestion } from "../data-access/suggestion.repository";

jest.mock("../data-access/suggestion.repository", () => ({
  createSuggestion: jest.fn(),
  updateSuggestion: jest.fn(),
}));
jest.mock("@/lib/auth-server", () => ({
  verifyRole: jest.fn().mockResolvedValue({ role: "EDITOR", userId: "u1" }),
}));
jest.mock("@/lib/rate-limit", () => ({ checkRateLimit: jest.fn() }));
jest.mock("next/cache", () => ({ revalidatePath: jest.fn() }));

describe("suggestions", () => {
  afterEach(() => jest.clearAllMocks());

  it("stores a valid suggestion", async () => {
    await sendSuggestion({
      word: "kuduro",
      name: "Ana",
      email: "ana@example.com",
      suggestion: "dança angolana muito popular nos musseques de luanda e arredores nos anos noventa",
    });

    expect(createSuggestion).toHaveBeenCalledWith({
      word: "kuduro",
      name: "Ana",
      email: "ana@example.com",
      suggestion: "dança angolana muito popular nos musseques de luanda e arredores nos anos noventa",
    });
  });

  it("rejects invalid payloads before writing", async () => {
    await expect(sendSuggestion({ word: "" })).rejects.toThrow("Dados inválidos");
    expect(createSuggestion).not.toHaveBeenCalled();
  });

  it("updates the moderation status", async () => {
    const result = await updateSuggestionStatus("s1", "APPROVED");

    expect(updateSuggestion).toHaveBeenCalledWith("s1", { status: "APPROVED" });
    expect(result.success).toBe(true);
  });
});
