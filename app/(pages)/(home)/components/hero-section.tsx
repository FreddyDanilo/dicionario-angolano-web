"use client";

import { UserPlusIcon } from "lucide-react";
import Link from "next/link";
import CountUp from "react-countup";

export function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center px-4 py-12 text-center">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-4">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2">
          <div className="flex items-center gap-1 text-gray-500">
            <UserPlusIcon size={18} />
            <CountUp end={2000} prefix="+" duration={3} />
          </div>

          <span className="font-medium text-gray-700">Usuários mensais</span>
        </div>
        <h1 className="relative mb-4 max-w-4xl bg-gradient-to-r from-gray-700 via-gray-500 to-gray-600 bg-clip-text text-4xl font-bold text-transparent transition-all md:text-6xl">
          Bem-vindo ao Dicionário de Português de Angola
        </h1>
        <p className="relative mx-auto mb-4 max-w-2xl text-base text-gray-500 md:text-lg">
          Explore a riqueza e a diversidade do português falado em Angola.
          Descubra gírias, provérbios e expressões culturais que tornam o idioma
          único neste dicionário online completo e atualizado.
        </p>

        <Link
          href="/words"
          className="rounded-full bg-gray-500 px-6 py-2 text-white transition-colors hover:bg-gray-600"
        >
          Explorar Dicionário
        </Link>
      </div>
    </section>
  );
}
