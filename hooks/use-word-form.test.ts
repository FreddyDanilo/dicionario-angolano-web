import { renderHook, act } from "@testing-library/react";
import { useWordForm } from "./use-word-form";
import { addWord } from "@/actions/add-word";
import { AddWord } from "@/schemas/add-word-schema";

jest.mock("@/actions/add-word");

describe("useWordForm", () => {
  const mockAddWord = addWord as jest.Mock;

  const validWordData: AddWord = {
    word: "New Word",
    syllables: "new-word",
    author: "Test Author",
    partOfSpeech: "Noun",
    means: ["Meaning 1"],
    englishMeanings: ["Meaning 1"],
    examples: [{ withKey: "Ex 1", withoutKey: "Ex 1", translation: "Trans 1" }],
    audio: "https://example.com/audio.mp3",
    description: "Desc",
    isSensitive: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should handle successful word addition", async () => {
    mockAddWord.mockResolvedValue({ success: true, message: "Added" });
    jest.useFakeTimers();

    const { result } = renderHook(() => useWordForm());

    await act(async () => {
      await result.current.handleWordFormSubmit(validWordData);
    });

    expect(result.current.successMessage).toBe("Added");
    expect(result.current.errorMessage).toBeNull();

    act(() => {
      jest.runAllTimers();
    });

    expect(result.current.successMessage).toBeNull();
    jest.useRealTimers();
  });

  it("should handle failure from action", async () => {
    mockAddWord.mockResolvedValue({ success: false, message: "Failed" });
    const { result } = renderHook(() => useWordForm());

    await act(async () => {
      await result.current.handleWordFormSubmit(validWordData);
    });

    expect(result.current.errorMessage).toBe("Failed");
  });

  it("should handle exception", async () => {
    mockAddWord.mockRejectedValue(new Error("Error"));
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const { result } = renderHook(() => useWordForm());

    await act(async () => {
      await result.current.handleWordFormSubmit(validWordData);
    });

    expect(result.current.errorMessage).toContain("Erro interno");
    consoleSpy.mockRestore();
  });
});
