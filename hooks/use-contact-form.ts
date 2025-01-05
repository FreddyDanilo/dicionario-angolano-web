import { ChangeEvent, FormEvent, useState } from "react";

export function useContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactFormSubmit = (event: FormEvent) => {
    event.preventDefault();

    const subject = "Contato do Usuário - Angolino";
    const body = `
      Nome: ${formData.name}
      E-mail: ${formData.email}
      Mensagem: ${formData.message}
    `;

    const mailtoLink = `mailto:freddydanilo2001@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  };

  return {
    formData,
    handleInputChange,
    handleContactFormSubmit,
  };
}
