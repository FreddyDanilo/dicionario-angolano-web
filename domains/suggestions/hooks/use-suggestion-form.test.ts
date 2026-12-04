import { renderHook, act } from "@testing-library/react";
import { useSuggestionForm } from "./use-suggestion-form";
import { sendSuggestion } from "@/domains/suggestions/actions/suggestion.actions";

jest.mock("@/domains/suggestions/actions/suggestion.actions");

describe("useSuggestionForm", () => {
  const mockSend = sendSuggestion as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should send suggestion successfully and reset form", async () => {
    mockSend.mockResolvedValue({ success: true });
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    const { result } = renderHook(() => useSuggestionForm("default"));

    await act(async () => {
      await result.current.handleSuggestionSubmit({
        word: "Word",
        email: "test@test.com",
        name: "Name",
        suggestion: "Sugg",
      });
    });

    expect(mockSend).toHaveBeenCalled();
    expect(consoleSpy).toHaveBeenCalledWith("Sugestão enviada com sucesso");
    expect(result.current.isPending).toBe(false);

    consoleSpy.mockRestore();
  });

  it("should handle error", async () => {
    mockSend.mockRejectedValue(new Error("Fail"));
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const { result } = renderHook(() => useSuggestionForm("default"));

    await expect(
      act(async () => {
        await result.current.handleSuggestionSubmit({
          word: "Word",
          email: "test@test.com",
          name: "Name",
          suggestion: "Sugg",
        });
      }),
    ).rejects.toThrow("Fail");

    expect(result.current.isPending).toBe(false);
    consoleSpy.mockRestore();
  });
});
