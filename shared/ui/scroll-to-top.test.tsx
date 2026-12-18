import { render } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { ScrollToTop } from "./scroll-to-top";

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
}));

const mockUsePathname = usePathname as jest.Mock;

/** Pretend the document was opened by a given navigation type. */
function mockNavigationType(type: PerformanceNavigationTiming["type"]) {
  // jsdom has no Performance Timeline, so the method has to be defined.
  Object.defineProperty(performance, "getEntriesByType", {
    configurable: true,
    value: () => [{ type }],
  });
}

describe("ScrollToTop", () => {
  let scrollTo: jest.SpyInstance;

  beforeEach(() => {
    scrollTo = jest.spyOn(window, "scrollTo").mockImplementation(() => {});
    window.history.replaceState(null, "", "/pt");
    mockUsePathname.mockReturnValue("/pt");
    document.body.innerHTML = "";
  });

  afterEach(() => {
    jest.restoreAllMocks();
    Reflect.deleteProperty(performance, "getEntriesByType");
  });

  it("puts a reloaded page back at the top", () => {
    mockNavigationType("reload");

    render(<ScrollToTop />);

    expect(scrollTo).toHaveBeenCalledWith(0, 0);
  });

  it("does not fight the offset the browser restored on back/forward", () => {
    mockNavigationType("back_forward");

    render(<ScrollToTop />);

    expect(scrollTo).not.toHaveBeenCalled();
  });

  it("keeps a fragment deep link at its anchor", () => {
    mockNavigationType("navigate");
    window.history.replaceState(null, "", "/pt#about-heading");
    document.body.innerHTML = '<div id="about-heading"></div>';

    render(<ScrollToTop />);

    expect(scrollTo).not.toHaveBeenCalled();
  });

  it("ignores the AdSense vignette hash and still scrolls to the top", () => {
    mockNavigationType("reload");
    window.history.replaceState(null, "", "/pt#google_vignette");

    render(<ScrollToTop />);

    expect(scrollTo).toHaveBeenCalledWith(0, 0);
  });

  it("scrolls to the top when the pathname changes", () => {
    mockNavigationType("navigate");

    const { rerender } = render(<ScrollToTop />);

    scrollTo.mockClear();
    mockUsePathname.mockReturnValue("/pt/word/Broca");
    rerender(<ScrollToTop />);

    expect(scrollTo).toHaveBeenCalledWith(0, 0);
  });

  it("does not override an anchor when navigating to another page", () => {
    mockNavigationType("navigate");

    const { rerender } = render(<ScrollToTop />);

    scrollTo.mockClear();
    window.history.replaceState(null, "", "/pt/word/Broca#about-heading");
    document.body.innerHTML = '<div id="about-heading"></div>';
    mockUsePathname.mockReturnValue("/pt/word/Broca");
    rerender(<ScrollToTop />);

    expect(scrollTo).not.toHaveBeenCalled();
  });
});
