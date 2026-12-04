import { sharePage } from "./share-page";

describe("sharePage", () => {
  let openSpy: jest.SpyInstance;
  let alertSpy: jest.SpyInstance;

  beforeEach(() => {
    openSpy = jest.spyOn(window, "open").mockImplementation(() => null);
    alertSpy = jest.spyOn(window, "alert").mockImplementation(() => {});
    window.history.pushState({}, "Test", "http://localhost/page");
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("should open facebook share url", () => {
    sharePage("facebook", "Test Title");
    expect(openSpy).toHaveBeenCalledWith(
      "http://www.facebook.com/sharer.php?u=http://localhost/page&quote=Test%2520Title",
      "_blank",
    );
  });

  it("should open twitter share url", () => {
    sharePage("twitter", "Test Title");
    expect(openSpy).toHaveBeenCalledWith(
      "https://twitter.com/intent/tweet?url=http://localhost/page&text=Test%20Title",
      "_blank",
    );
  });

  it("should alert if unknown provider is passed", () => {
    sharePage("unknown", "Test Title");
    expect(alertSpy).toHaveBeenCalledWith(
      "Opps, ocorreu um erro ao partilhar!",
    );
    expect(openSpy).not.toHaveBeenCalled();
  });
});
