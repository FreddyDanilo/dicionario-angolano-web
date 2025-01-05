"use client";

import { useContactForm } from "@/hooks/use-contact-form";

export function ContactForm() {
  const { handleContactFormSubmit, handleInputChange, formData } =
    useContactForm();

  return (
    <form
      onSubmit={handleContactFormSubmit}
      className="grid gap-2 rounded border border-gray-300 p-4"
    >
      <div className="grid gap-2">
        <label htmlFor="name" className="font-bold">
          Nome:
        </label>
        <input
          type="font-bold"
          id="name"
          name="name"
          required
          className="rounded border border-gray-300 p-2"
          placeholder="Digite seu nome"
          value={formData.name}
          onChange={handleInputChange}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="email" className="font-bold">
          E-mail:
        </label>
        <input
          type="email"
          autoComplete="off"
          id="email"
          name="email"
          required
          className="rounded border border-gray-300 p-2"
          placeholder="Digite seu e-mail"
          value={formData.email}
          onChange={handleInputChange}
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="message" className="font-bold">
          Mensagem:
        </label>
        <textarea
          id="message"
          autoComplete="off"
          name="message"
          required
          className="rounded border border-gray-300 p-2"
          placeholder="Digite sua mensagem"
          value={formData.message}
          onChange={handleInputChange}
        ></textarea>
      </div>

      <button type="submit" style={{ all: "unset", justifySelf: "flex-end" }}>
        <span className="button">Enviar</span>
      </button>
    </form>
  );
}
