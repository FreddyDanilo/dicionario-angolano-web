import { act, renderHook } from "@testing-library/react";
import { usePathname, useRouter } from "next/navigation";
import { useSearch } from "./use-search";
import { FormEvent } from "react";
import { ROUTES } from "@/shared/constants/urls";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
}));

jest.mock("./use-search-suggestions", () => ({
  useSearchSuggestions: () => ({ suggestions: [], isLoading: false }),
}));

describe("useSearch", () => {
  const mockPush = jest.fn();
  const mockOnSearchSubmit = jest.fn();

  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    });
    (usePathname as jest.Mock).mockReturnValue("/pt/word/kuia");
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const submit = (query: string) => {
    const { result } = renderHook(() =>
      useSearch({ onSearchSubmit: mockOnSearchSubmit }),
    );

    act(() => {
      result.current.setQuery(query);
    });

    const event = {
      preventDefault: jest.fn(),
      target: document.createElement("form"),
    } as unknown as FormEvent;

    act(() => {
      result.current.handleSearchFormSubmit(event);
    });

    return { event, result };
  };

  it("should call onSearchSubmit and redirect to the correct route when query length is >= 2", () => {
    // `query` is controlled React state, so it must be set through the hook -
    // a bare DOM <input> is not what the hook reads.
    const { event } = submit("test");

    expect(event.preventDefault).toHaveBeenCalled();
    expect(mockOnSearchSubmit).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith(ROUTES.word + `?query=test`);
  });

  it("should not call onSearchSubmit or redirect when query length is < 2", () => {
    const { event } = submit("a");

    expect(event.preventDefault).toHaveBeenCalled();
    expect(mockOnSearchSubmit).not.toHaveBeenCalled();
    expect(mockPush).not.toHaveBeenCalled();
  });

  describe("inside the blog", () => {
    beforeEach(() => {
      (usePathname as jest.Mock).mockReturnValue("/pt/blog/kixikila");
    });

    it("should search blog posts instead of dictionary words", () => {
      const { result } = submit("mwangole");

      expect(mockPush).toHaveBeenCalledWith(
        `${ROUTES.blog}/search?query=mwangole`,
      );
      expect(result.current.isBlogContext).toBe(true);
    });

    it("should detect nested blog routes and encode the query", () => {
      (usePathname as jest.Mock).mockReturnValue(
        "/en/blog/categories/historia/page/2",
      );

      const { result } = submit("kwanza & cultura");

      expect(result.current.isBlogContext).toBe(true);
      expect(mockPush).toHaveBeenCalledWith(
        `${ROUTES.blog}/search?query=kwanza%20%26%20cultura`,
      );
    });

    it("should keep the searched term in the field", () => {
      const { result } = submit("mwangole");

      expect(result.current.query).toBe("mwangole");
    });

    it("should prefill the field from ?query= on the results page", () => {
      window.history.replaceState(
        {},
        "",
        "/pt/blog/search?query=kuia%20ya%20mukua",
      );

      const { result } = renderHook(() => useSearch({}));

      expect(result.current.query).toBe("kuia ya mukua");
    });

    it("should not treat a dictionary route that merely mentions blog as the blog", () => {
      (usePathname as jest.Mock).mockReturnValue("/pt/words/blogging");

      const { result } = submit("kuia");

      expect(result.current.isBlogContext).toBe(false);
      expect(mockPush).toHaveBeenCalledWith(ROUTES.word + `?query=kuia`);
    });
  });
});
