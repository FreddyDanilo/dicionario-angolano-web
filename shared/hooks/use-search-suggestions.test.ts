import { renderHook, act } from "@testing-library/react";
import { useSearchSuggestions } from "./use-search-suggestions";
import { getSearchSuggestions } from "@/domains/dictionary/actions/word.actions";

jest.mock("@/domains/dictionary/actions/word.actions");

describe("useSearchSuggestions", () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should return empty suggestions if query is less than 2 characters", () => {
    const { result } = renderHook(() => useSearchSuggestions("a"));

    expect(result.current.suggestions).toEqual([]);
    expect(result.current.isLoading).toBe(false);

    act(() => {
      jest.advanceTimersByTime(300);
    });

    expect(getSearchSuggestions).not.toHaveBeenCalled();
  });

  it("should fetch suggestions after debounce if query is valid", async () => {
    (getSearchSuggestions as jest.Mock).mockResolvedValue(["apple", "applet"]);

    const { result } = renderHook(() => useSearchSuggestions("app"));

    expect(result.current.isLoading).toBe(false);

    act(() => {
      jest.advanceTimersByTime(300);
    });

    expect(getSearchSuggestions).toHaveBeenCalledWith("app");

    await act(async () => {
      await Promise.resolve();
    });

    expect(result.current.suggestions).toEqual(["apple", "applet"]);
    expect(result.current.isLoading).toBe(false);
  });

  it("should handle API errors gracefully", async () => {
    (getSearchSuggestions as jest.Mock).mockRejectedValue(
      new Error("API Error"),
    );

    const { result } = renderHook(() => useSearchSuggestions("app"));

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await act(async () => {
      await Promise.resolve();
    });

    expect(result.current.suggestions).toEqual([]);
    expect(result.current.isLoading).toBe(false);
  });

  it("should not fetch suggestions when disabled", () => {
    const { result } = renderHook(() => useSearchSuggestions("app", false));

    act(() => {
      jest.advanceTimersByTime(300);
    });

    expect(getSearchSuggestions).not.toHaveBeenCalled();
    expect(result.current.suggestions).toEqual([]);
    expect(result.current.isLoading).toBe(false);
  });
});
