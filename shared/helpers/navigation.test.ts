import { reloadPage, navigateTo } from "./navigation";

describe("navigation helpers", () => {
  it("should execute reloadPage without error in browser environment", () => {
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
    expect(() => reloadPage()).not.toThrow();
    errorSpy.mockRestore();
  });

  it("should update window.location.href when navigateTo is called with a hash change", () => {
    navigateTo("#section-test");
    expect(window.location.hash).toBe("#section-test");
  });
});
