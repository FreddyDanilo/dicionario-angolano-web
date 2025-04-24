import { ContactFormData } from "@/schemas/contact-schema";

export function useContactForm() {
  const handleContactFormSubmit = (formData: ContactFormData) => {
    const subject = "Contato do Usuário- Dicionário angolano";
    const body = `Nome: ${formData.name}\nE-mail: ${formData.email}\nMensagem: ${formData.message}`;

    const mailtoLink = `mailto:freddydanilo2001@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  };

  return { handleContactFormSubmit };
}
