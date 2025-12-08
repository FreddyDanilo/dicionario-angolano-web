import { renderHook, act } from "@testing-library/react";
import { useContactForm } from "./use-contact-form";
import { navigateTo } from "@/helpers/navigation";

jest.mock("@/helpers/navigation");

describe("useContactForm", () => {
  const mockNavigateTo = navigateTo as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should navigate to correct mailto link", () => {
    const { result } = renderHook(() => useContactForm());

    const formData = {
      name: "John Doe",
      email: "john@example.com",
      message: "Hello there",
    };

    act(() => {
      result.current.handleContactFormSubmit(formData);
    });

    const expectedSubject = encodeURIComponent(
      "Contato do Usuário- Dicionário angolano",
    );
    const expectedBody = encodeURIComponent(
      "Nome: John Doe\nE-mail: john@example.com\nMensagem: Hello there",
    );

    expect(mockNavigateTo).toHaveBeenCalledWith(
      `mailto:freddydanilo2001@gmail.com?subject=${expectedSubject}&body=${expectedBody}`,
    );
  });
});
