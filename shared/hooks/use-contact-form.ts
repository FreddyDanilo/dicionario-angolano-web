import { ContactFormData } from "@/shared/schemas/contact-schema";
import { navigateTo } from "@/shared/helpers/navigation";

export function useContactForm() {
  const handleContactFormSubmit = (formData: ContactFormData) => {
    const subject = "Contato do Usuário- Dicionário angolano";
    const body = `Nome: ${formData.name}\nE-mail: ${formData.email}\nMensagem: ${formData.message}`;

    const mailtoLink = `mailto:suporte@dicionarioangolano.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    navigateTo(mailtoLink);
  };

  return { handleContactFormSubmit };
}
