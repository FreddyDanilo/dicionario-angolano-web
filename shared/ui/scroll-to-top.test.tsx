import { render } from "@testing-library/react";
import { ScrollToTop } from "./scroll-to-top";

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

    render(<ScrollToTop />);

    expect(scrollTo).not.toHaveBeenCalled();
  });
});
