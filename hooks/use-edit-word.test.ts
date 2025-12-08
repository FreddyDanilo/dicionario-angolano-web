import { renderHook, act } from "@testing-library/react";
import { useEditWord } from "./use-edit-word";
import { editWord } from "@/actions/edit-word";
import { EditWord } from "@/schemas/edit-word-schema";

jest.mock("@/actions/edit-word");

describe("useEditWord", () => {
  const mockEditWord = editWord as jest.Mock;

  const validWordData: EditWord = {
    originalWord: "banana",
    word: "banana",
    syllables: "ba-na-na",
    author: "admin",
    "part-of-speech": "noun",
    means: ["A yellow fruit"],
    "english-meanings": ["Banana"],
    examples: [
      {
        withKey: "Gosto de banana",
        withoutKey: "Gosto de fruta",
        translation: "I like banana",
      },
    ],
    audio: "https://example.com/audio.mp3",
    description: "Optional description",
    isSensitive: false,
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
