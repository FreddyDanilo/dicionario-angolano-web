import { renderHook, act } from "@testing-library/react";
import { useNewsletterForm } from "./use-newsletter-form";
import { subscribeToNewsletter } from "@/domains/newsletter/actions/newsletter.actions";
import { NewsletterFormData } from "@/domains/newsletter/domain/newsletter-schema";

jest.mock("@/domains/newsletter/actions/newsletter.actions");

describe("useNewsletterForm", () => {
  const mockSubscribe = subscribeToNewsletter as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const validData: NewsletterFormData = {
    email: "john@test.com",
  };

  it("should handle successful subscription", async () => {
    mockSubscribe.mockResolvedValue({ success: true });
    const { result } = renderHook(() => useNewsletterForm());

    await act(async () => {
      await result.current.handleSubscribe(validData);
    });

    expect(mockSubscribe).toHaveBeenCalledWith(validData);
    expect(result.current.isSubscribed).toBe(true);
    expect(result.current.isSuccess).toBe(true);
    expect(result.current.isError).toBe(false);
    expect(result.current.isLoading).toBe(false);
  });

  it("should handle subscription error", async () => {
    mockSubscribe.mockRejectedValue(new Error("Fail"));
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const { result } = renderHook(() => useNewsletterForm());

    await act(async () => {
      await result.current.handleSubscribe(validData);
    });

    expect(result.current.isError).toBe(true);
    expect(result.current.isSuccess).toBe(false);
    expect(result.current.isSubscribed).toBe(false);

    consoleSpy.mockRestore();
  });
});
