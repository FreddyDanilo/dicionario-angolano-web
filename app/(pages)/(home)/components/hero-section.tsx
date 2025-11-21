"use client";

import { UserPlusIcon } from "lucide-react";
import Link from "next/link";
import CountUp from "react-countup";
import { Download } from "./download";

export function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center px-4 py-12 text-center">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-4">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2" aria-label="Estatísticas do site">
          <div className="flex items-center gap-1 text-gray-500">
            <UserPlusIcon size={18} aria-hidden="true" />
            <CountUp end={12000} prefix="+" duration={3} />
          </div>

          <span className="font-medium text-gray-700">Visitantes mensais</span>
        </div>
        <h1 className="relative mb-4 max-w-4xl bg-gradient-to-r from-gray-700 via-gray-500 to-gray-600 bg-clip-text text-4xl font-bold text-transparent transition-all md:text-6xl">
          Bem-vindo ao Dicionário de Português de Angola
        </h1>
        <p className="relative mx-auto max-w-2xl text-base text-gray-500 md:text-lg">
          Felizmente nós temos muitos idiomas regionais, que influenciaram
          diretamente o português falado em Angola nos dias de hoje.
        </p>

        <Link
          href="/words"
          className="my-4 rounded-full bg-gray-500 px-6 py-2 text-white transition-colors hover:bg-gray-600"
        >
          Explorar Dicionário
        </Link>

        <Download />
      </div>
    </section>
  );
}
