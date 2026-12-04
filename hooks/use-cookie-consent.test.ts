import { renderHook, act } from "@testing-library/react";
import { useCookieConsent } from "./use-cookie-consent";

describe("useCookieConsent", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should set isCookieOpen to true if cookies are not accepted", () => {
    const { result } = renderHook(() => useCookieConsent());

    expect(result.current.isCookieOpen).toBe(true);
  });

  it("should set isCookieOpen to false if cookies are already accepted", () => {
    localStorage.setItem("cookiesAccepted", "true");

    const { result } = renderHook(() => useCookieConsent());

    expect(result.current.isCookieOpen).toBe(false);
  });

  it("should update isCookieOpen to false and set localStorage when handleAcceptCookieClick is called", () => {
    const { result } = renderHook(() => useCookieConsent());

    expect(result.current.isCookieOpen).toBe(true);

    act(() => {
      result.current.handleAcceptCookieClick();
    });

    expect(result.current.isCookieOpen).toBe(false);

    expect(localStorage.getItem("cookiesAccepted")).toBe("true");
  });
});
