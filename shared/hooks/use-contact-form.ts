import { ContactFormData } from "@/shared/schemas/contact-schema";
import { navigateTo } from "@/shared/helpers/navigation";

export function useContactForm() {
  const handleContactFormSubmit = (formData: ContactFormData) => {
    const subject = "Contacto do Utilizador - Dicionário Angolano";
    const body = `Nome: ${formData.name}\nE-mail: ${formData.email}\nMensagem: ${formData.message}`;

    const mailtoLink = `mailto:support@dicionarioangolano.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    navigateTo(mailtoLink);
  };

  return { handleContactFormSubmit };
}
