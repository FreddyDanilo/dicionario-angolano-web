import { renderHook } from "@testing-library/react";
import { useRouter } from "next/navigation";
import { useSearch } from "./use-search";
import { FormEvent } from "react";
import { ROUTES } from "@/constants/urls";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

describe("useSearch", () => {
  const mockPush = jest.fn();
  const mockOnSearchSubmit = jest.fn();

  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should call onSearchSubmit and redirect to the correct route when query length is >= 2", () => {
    const { result } = renderHook(() =>
      useSearch({ onSearchSubmit: mockOnSearchSubmit }),
    );

    const form = document.createElement("form");
    const input = document.createElement("input");
    input.name = "query";
    input.value = "test";
    form.appendChild(input);

    const event = {
      preventDefault: jest.fn(),
      target: form,
    } as unknown as FormEvent;

    result.current.handleSearchFormSubmit(event);

    expect(event.preventDefault).toHaveBeenCalled();

    expect(mockOnSearchSubmit).toHaveBeenCalled();

    expect(input.value).toBe("");

    expect(mockPush).toHaveBeenCalledWith(ROUTES.word + `?query=test`);
  });

  it("should not call onSearchSubmit or redirect when query length is < 2", () => {
    const { result } = renderHook(() =>
      useSearch({ onSearchSubmit: mockOnSearchSubmit }),
    );

    const form = document.createElement("form");
    const input = document.createElement("input");
    input.name = "query";
    form.appendChild(input);

    const event = {
      preventDefault: jest.fn(),
      target: form,
    } as unknown as FormEvent;

    result.current.handleSearchFormSubmit(event);

    expect(event.preventDefault).toHaveBeenCalled();

    expect(mockOnSearchSubmit).not.toHaveBeenCalled();

    expect(mockPush).not.toHaveBeenCalled();
  });
});
