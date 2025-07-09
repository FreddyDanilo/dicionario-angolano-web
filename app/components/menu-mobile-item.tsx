"use client";

import Link from "next/link";
import { ROUTES, URL } from "@/constants/urls";
import { CgMenuRightAlt } from "react-icons/cg";
import { useState } from "react";
import { XIcon } from "lucide-react";

export function MenuMobileItem() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleToggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <div
      className="relative grid h-11 w-11 cursor-pointer place-items-center rounded-md bg-gray-100 hover:bg-gray-200"
      onClick={handleToggleMenu}
    >
      {!isMenuOpen && <CgMenuRightAlt size={22} color="#202020" />}
      {isMenuOpen && <XIcon size={22} color="#202020" />}

      {isMenuOpen && (
        <div className="absolute top-[100%] right-0 grid min-w-60 rounded-md border border-gray-300 bg-white text-left">
          <Link
            href={"/"}
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Início
          </Link>
          <Link
            href={ROUTES.about_us}
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Sobre
          </Link>
          <Link
            href={ROUTES.words}
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Palavras
          </Link>
          <Link
            href={ROUTES.blog}
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Blog
          </Link>
          <Link
            href={ROUTES.quiz}
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Quizzes
          </Link>
          <Link
            href={ROUTES.search}
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Busca Avançada
          </Link>
          <Link
            href={ROUTES.statistics}
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Estatísticas
          </Link>
          <Link
            href={ROUTES.contribute}
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Contribuir
          </Link>
          <Link
            href={ROUTES.faq}
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            FAQ
          </Link>
          <Link
            href={URL.google_play}
            target="_blank"
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Aplicativo na Google Play
          </Link>
          <Link
            href={ROUTES.contact}
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Contato
          </Link>
          <Link
            href={ROUTES.disclaimer}
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Disclaimer
          </Link>
          <Link
            href={ROUTES.transparency}
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Transparência
          </Link>
          <Link
            href={ROUTES.terms_of_use}
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Termos de Uso
          </Link>
          <Link
            href={ROUTES.privacy_policy}
            className="px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Política de Privacidade
          </Link>
        </div>
      )}
    </div>
  );
}
