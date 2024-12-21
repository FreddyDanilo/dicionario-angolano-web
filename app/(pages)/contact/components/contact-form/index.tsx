"use client";

import { ChangeEvent, useState } from "react";
import styles from "./styles.module.css";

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
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
      <div className={styles.formGroup}>
        <label htmlFor="name" className="text">
          Nome:
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className={styles.input}
          placeholder="Digite seu nome"
          value={data.name}
          onChange={handleChange}
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="email" className="text">
          E-mail:
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className={styles.input}
          placeholder="Digite seu e-mail"
          value={data.email}
          onChange={handleChange}
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="message" className="text">
          Mensagem:
        </label>
        <textarea
          id="message"
          name="message"
          required
          className={styles.textarea}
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
