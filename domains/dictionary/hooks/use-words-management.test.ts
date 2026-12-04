import { renderHook, act } from "@testing-library/react";
import { useWordsManagement } from "./use-words-management";
import { deleteWord } from "@/domains/dictionary/actions/word.actions";
import { reloadPage } from "@/shared/helpers/navigation";

jest.mock("@/domains/dictionary/actions/word.actions");
jest.mock("@/shared/helpers/navigation");

describe("useWordsManagement", () => {
  const mockDeleteWord = deleteWord as jest.Mock;
  const mockReloadPage = reloadPage as jest.Mock;
  const originalConfirm = window.confirm;

  afterAll(() => {
    window.confirm = originalConfirm;
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should not delete if confirm is cancelled", async () => {
    window.confirm = jest.fn(() => false);
    const { result } = renderHook(() => useWordsManagement());

    await act(async () => {
      const res = await result.current.handleDeleteWord("Word");
      expect(res).toBe(false);
    });

    expect(mockDeleteWord).not.toHaveBeenCalled();
  });

  it("should delete successfully and reload", async () => {
    window.confirm = jest.fn(() => true);
    mockDeleteWord.mockResolvedValue({ success: true, message: "Deleted" });
    jest.useFakeTimers();

    const { result } = renderHook(() => useWordsManagement());

    await act(async () => {
      const res = await result.current.handleDeleteWord("Word");
      expect(res).toBe(true);
    });

    expect(mockDeleteWord).toHaveBeenCalledWith("Word");
    expect(result.current.successMessage).toBe("Deleted");

    act(() => {
      jest.runAllTimers();
    });

    expect(mockReloadPage).toHaveBeenCalled();
    jest.useRealTimers();
  });

  it("should handle delete failure", async () => {
    window.confirm = jest.fn(() => true);
    mockDeleteWord.mockResolvedValue({ success: false, message: "Failed" });
    const { result } = renderHook(() => useWordsManagement());

    await act(async () => {
      const res = await result.current.handleDeleteWord("Word");
      expect(res).toBe(false);
    });

    expect(result.current.errorMessage).toBe("Failed");
  });

  it("should handle exception", async () => {
    window.confirm = jest.fn(() => true);
    mockDeleteWord.mockRejectedValue(new Error("Error"));
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const { result } = renderHook(() => useWordsManagement());

    await act(async () => {
      const res = await result.current.handleDeleteWord("Word");
      expect(res).toBe(false);
    });

    expect(result.current.errorMessage).toContain("Erro inesperado");
    consoleSpy.mockRestore();
  });
});
