"use client";

import Link from "next/link";
import { useState } from "react";
import { RiPaypalLine } from "react-icons/ri";

export function Donate() {
  const [copied, setCopied] = useState(false);

  const iban = "0040 0000 8399 0237 1013 3";
  const accountName = "Freddy Danilo Campos João";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(iban).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="rounded-md border border-gray-300 p-4">
      <div className="grid gap-2">
        <p>
          💵 Seu apoio faz toda a diferença! Contribua para manter este projeto
          em crescimento e ajudar mais pessoas.
        </p>

        <div className="grid gap-4">
          <div className="border-l-2 border-gray-700 pl-2">
            <p className="text-sm font-bold">AO06 {iban}</p>
            <p className="text-sm font-bold text-gray-700">{accountName}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <button
              className={`cursor-pointer rounded-md bg-gray-200 px-3 py-2 text-sm font-semibold transition hover:bg-gray-300 ${copied && "text-gray-700"}`}
              onClick={copyToClipboard}
              disabled={copied}
            >
              {copied && "Copiado"}
              {!copied && " Copiar IBAN"}
            </button>

            <Link
              href="https://www.paypal.com/donate/?hosted_button_id=HXPWLEGUNFD5U"
              target="_blank"
              className="flex cursor-pointer items-center justify-center gap-2 rounded-md bg-gray-200 px-3 py-2 text-sm font-semibold transition hover:bg-gray-300"
            >
              <RiPaypalLine size={16} />
              Doar via PayPal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
