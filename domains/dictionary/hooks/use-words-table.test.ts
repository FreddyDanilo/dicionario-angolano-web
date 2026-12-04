import { renderHook, act } from "@testing-library/react";
import { useWordsTable } from "./use-words-table";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Word } from "@/domains/dictionary/domain/word";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
  useSearchParams: jest.fn(),
}));

const mockWords: any[] = [
  {
    word: "apple",
    author: ["John"],
    partOfSpeech: ["noun"],
    audio: "yes",
    examples: [{ angolan: "ex1", portuguese: "ex1", english: "ex1" }],
  },
  {
    word: "banana",
    author: ["Jane"],
    partOfSpeech: ["noun"],
    audio: "",
    examples: [],
  },
  {
    word: "run",
    author: ["John"],
    partOfSpeech: ["verb"],
    audio: "",
    examples: [{ angolan: "ex2", portuguese: "ex2", english: "ex2" }],
  },
];

describe("useWordsTable", () => {
  let mockRouterPush: jest.Mock;

  beforeEach(() => {
    mockRouterPush = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({ push: mockRouterPush });
    (usePathname as jest.Mock).mockReturnValue("/dashboard");
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams());
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should initialize with all words", () => {
    const { result } = renderHook(() => useWordsTable(mockWords as Word[]));
    expect(result.current.words.length).toBe(3);
    expect(result.current.totalWords).toBe(3);
    expect(result.current.partsOfSpeech).toEqual(["noun", "verb"]);
  });

  it("should filter words by search term", () => {
    (useSearchParams as jest.Mock).mockReturnValue(
      new URLSearchParams("?search=app"),
    );
    const { result } = renderHook(() => useWordsTable(mockWords as Word[]));

    expect(result.current.words.length).toBe(1);
    expect(result.current.words[0].word).toBe("apple");
  });

  it("should filter by part-of-speech class", () => {
    (useSearchParams as jest.Mock).mockReturnValue(
      new URLSearchParams("?class=verb"),
    );
    const { result } = renderHook(() => useWordsTable(mockWords as Word[]));

    expect(result.current.words.length).toBe(1);
    expect(result.current.words[0].word).toBe("run");
  });

  it("should call router push when sorting", () => {
    const { result } = renderHook(() => useWordsTable(mockWords as Word[]));

    act(() => {
      result.current.handlers.onSort("author");
    });

    expect(mockRouterPush).toHaveBeenCalledWith(
      "/dashboard?sort=author&order=asc&page=1",
    );
  });

  it("should sort correctly based on URL params", () => {
    (useSearchParams as jest.Mock).mockReturnValue(
      new URLSearchParams("?sort=word&order=desc"),
    );
    const { result } = renderHook(() => useWordsTable(mockWords as Word[]));

    expect(result.current.words[0].word).toBe("run");
    expect(result.current.words[2].word).toBe("apple");
  });

  it("should delete a word from local state", () => {
    const { result } = renderHook(() => useWordsTable(mockWords as Word[]));

    act(() => {
      result.current.handlers.onDeleteSuccess("banana");
    });

    expect(result.current.words.length).toBe(2);
    expect(
      result.current.words.find((w) => w.word === "banana"),
    ).toBeUndefined();
  });
});
