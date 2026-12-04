import { renderHook, act } from "@testing-library/react";
import { useWordForm } from "./use-word-form";
import { addWord } from "@/domains/dictionary/actions/word.actions";
import { AddWord } from "@/domains/dictionary/domain/word.schema";

jest.mock("@/domains/dictionary/actions/word.actions");

describe("useWordForm", () => {
  const mockAddWord = addWord as jest.Mock;

  const validWordData: AddWord = {
    word: "New Word",
    syllables: "new-word",
    author: ["Test Author"],
    partOfSpeech: ["noun"],
    meanings: ["A yellow fruit"],
    englishMeanings: ["Banana"],
    examples: [
      {
        angolan: "Gosto de banana",
        portuguese: "Gosto de fruta",
        english: "I like banana",
      },
    ],
    audio: "https://example.com/audio.mp3",
    description: "Desc",
    isSensitive: false,
    synonyms: [],
    antonyms: [],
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
