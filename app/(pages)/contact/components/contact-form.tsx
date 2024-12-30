"use client";

import { ChangeEvent, useState } from "react";

export function ContactForm() {
  const [data, setData] = useState({ name: "", email: "", message: "" });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const subject = "Contato do Usuário - Angolino";
    const body = `
      Nome: ${data.name}
      E-mail: ${data.email}
      Mensagem: ${data.message}
    `;

    const mailtoLink = `mailto:freddydanilo2001@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-2 rounded border-[1px] border-gray-300 p-4"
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
          className="rounded border-[1px] border-gray-300 p-2"
          placeholder="Digite seu nome"
          value={data.name}
          onChange={handleChange}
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
          className="rounded border-[1px] border-gray-300 p-2"
          placeholder="Digite seu e-mail"
          value={data.email}
          onChange={handleChange}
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
          className="rounded border-[1px] border-gray-300 p-2"
          placeholder="Digite sua mensagem"
          value={data.message}
          onChange={handleChange}
        ></textarea>
      </div>

      <button type="submit" style={{ all: "unset", justifySelf: "flex-end" }}>
        <span className="button">Enviar</span>
      </button>
    </form>
  );
}
