import { renderHook, act } from "@testing-library/react";
import { useEditWord } from "./use-edit-word";
import { editWord } from "@/domains/dictionary/actions/word.actions";
import { EditWord } from "@/domains/dictionary/domain/word.schema";

jest.mock("@/domains/dictionary/actions/word.actions");

describe("useEditWord", () => {
  const mockEditWord = editWord as jest.Mock;

  const validWordData: EditWord = {
    originalWord: "banana",
    word: "banana",
    syllables: "ba-na-na",
    author: ["admin"],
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
    description: "Optional description",
    isSensitive: false,
    synonyms: [],
    antonyms: [],
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should handle successful word edit", async () => {
    mockEditWord.mockResolvedValue({ success: true, message: "Success" });
    const { result } = renderHook(() => useEditWord());

    await act(async () => {
      const success = await result.current.handleEditWord(validWordData);
      expect(success).toBe(true);
    });

    expect(result.current.successMessage).toBe("Success");
    expect(result.current.errorMessage).toBeNull();
    expect(result.current.isLoading).toBe(false);
  });

  it("should handle failed word edit", async () => {
    mockEditWord.mockResolvedValue({ success: false, message: "Error" });
    const { result } = renderHook(() => useEditWord());

    await act(async () => {
      const success = await result.current.handleEditWord(validWordData);
      expect(success).toBe(false);
    });

    expect(result.current.errorMessage).toBe("Error");
    expect(result.current.successMessage).toBeNull();
  });

  it("should handle exceptions", async () => {
    mockEditWord.mockRejectedValue(new Error("Unexpected"));
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const { result } = renderHook(() => useEditWord());

    await act(async () => {
      const success = await result.current.handleEditWord(validWordData);
      expect(success).toBe(false);
    });

    expect(result.current.errorMessage).toBe(
      "Erro inesperado ao editar palavra",
    );
    consoleSpy.mockRestore();
  });

  it("should clear messages", () => {
    const { result } = renderHook(() => useEditWord());

    act(() => {
      result.current.clearMessages();
    });

    expect(result.current.successMessage).toBeNull();
    expect(result.current.errorMessage).toBeNull();
  });
});
