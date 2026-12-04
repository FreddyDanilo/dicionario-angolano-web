import { render, screen } from "@testing-library/react";
import { LoadingSpinner, PageLoading } from "./loading";

describe("Loading components", () => {
  describe("LoadingSpinner", () => {
    it("should render spinner with default classes", () => {
      const { container } = render(<LoadingSpinner />);
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
      expect(svg).toHaveClass("animate-spin");
    });

    it("should apply custom className when provided", () => {
      const { container } = render(<LoadingSpinner className="my-custom-class" />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass("my-custom-class");
    });
  });

  describe("PageLoading", () => {
    it("should render loading text and spinner", () => {
      render(<PageLoading />);
      expect(screen.getByText("Carregando...")).toBeInTheDocument();
    });
  });
});
