import { fireEvent, render, screen } from "@testing-library/react";
import { usePathname, useRouter } from "next/navigation";
import { SearchItem } from "./search-item";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
}));

jest.mock("@/app/context/language-context", () => ({
  useLanguage: () => ({
    t: (key: string) =>
      ({
        "blog.search_placeholder": "Buscar no blog",
        "blog.search_label": "Buscar postagens no blog",
        "blog.search_field_aria": "Campo de busca do blog",
        "menu.search.placeholder": "Buscar no dicionário",
        "menu.search.label": "Buscar palavras no dicionário",
        "menu.search.submit": "Buscar",
        "menu.search.field_aria": "Campo de busca",
      })[key] ?? key,
  }),
}));

// Suggestions reach a server action; irrelevant to the routing behaviour under
// test and mocked away so the suite stays a pure unit test.
jest.mock("@/shared/hooks/use-search-suggestions", () => ({
  useSearchSuggestions: () => ({ suggestions: [], isLoading: false }),
}));

describe("SearchItem", () => {
  const mockPush = jest.fn();

  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const submitQuery = (value: string) => {
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value } });
    fireEvent.submit(input.closest("form")!);
  };

  it("searches dictionary entries outside the blog", () => {
    (usePathname as jest.Mock).mockReturnValue("/pt/word/kuia");
    render(<SearchItem />);

    expect(screen.getByRole("textbox")).toHaveAttribute(
      "placeholder",
      "Buscar no dicionário",
    );

    submitQuery("kuia");

    expect(mockPush).toHaveBeenCalledWith("/word?query=kuia");
  });

  it("searches blog posts inside the blog", () => {
    (usePathname as jest.Mock).mockReturnValue("/pt/blog/categories/history");
    render(<SearchItem />);

    expect(screen.getByRole("textbox")).toHaveAttribute(
      "placeholder",
      "Buscar no blog",
    );
    expect(screen.getByRole("search")).toHaveAttribute(
      "aria-label",
      "Buscar postagens no blog",
    );

    submitQuery("kwanza");

    expect(mockPush).toHaveBeenCalledWith("/blog/search?query=kwanza");
  });
});
