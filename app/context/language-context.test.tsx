import { render, screen, fireEvent, renderHook, act } from "@testing-library/react";
import { LanguageProvider, useLanguage } from "./language-context";
import { useRouter, usePathname } from "next/navigation";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
}));

describe("LanguageContext", () => {
  let mockPush: jest.Mock;
  let mockRefresh: jest.Mock;

  beforeEach(() => {
    mockPush = jest.fn();
    mockRefresh = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
      refresh: mockRefresh,
    });
    (usePathname as jest.Mock).mockReturnValue("/pt/palavras");
    document.cookie = "";
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should throw error if useLanguage is called outside of LanguageProvider", () => {
    const consoleErrorSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    expect(() => renderHook(() => useLanguage())).toThrow(
      "useLanguage must be used within a LanguageProvider",
    );

    consoleErrorSpy.mockRestore();
  });

  it("should provide current language and translations", () => {
    function TestConsumer() {
      const { language, t } = useLanguage();
      return (
        <div>
          <span data-testid="lang">{language}</span>
          <span data-testid="translated">{t("menu.home")}</span>
        </div>
      );
    }

    render(
      <LanguageProvider initialLanguage="pt">
        <TestConsumer />
      </LanguageProvider>,
    );

    expect(screen.getByTestId("lang").textContent).toBe("pt");
    expect(screen.getByTestId("translated").textContent).toBeTruthy();
  });

  it("should warn and return key when translation is not found", () => {
    const consoleWarnSpy = jest
      .spyOn(console, "warn")
      .mockImplementation(() => {});

    function TestConsumer() {
      const { t } = useLanguage();
      return <span data-testid="missing">{t("non.existent.key")}</span>;
    }

    render(
      <LanguageProvider initialLanguage="pt">
        <TestConsumer />
      </LanguageProvider>,
    );

    expect(screen.getByTestId("missing").textContent).toBe("non.existent.key");
    expect(consoleWarnSpy).toHaveBeenCalledWith(
      "Translation key not found: non.existent.key",
    );

    consoleWarnSpy.mockRestore();
  });

  it("should change language, set cookie, and update url pathname", () => {
    function TestConsumer() {
      const { language, setLanguage } = useLanguage();
      return (
        <div>
          <span data-testid="current-lang">{language}</span>
          <button onClick={() => setLanguage("en")}>Switch to EN</button>
        </div>
      );
    }

    render(
      <LanguageProvider initialLanguage="pt">
        <TestConsumer />
      </LanguageProvider>,
    );

    fireEvent.click(screen.getByText("Switch to EN"));

    expect(document.cookie).toContain("NEXT_LOCALE=en");
    expect(mockPush).toHaveBeenCalledWith("/en/palavras");
    expect(mockRefresh).toHaveBeenCalled();
  });
});
