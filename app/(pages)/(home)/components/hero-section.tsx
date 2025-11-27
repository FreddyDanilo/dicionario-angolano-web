"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CountUp from "react-countup";
import { Download } from "./download";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden bg-white px-4 pt-24 pb-16 md:pt-32">
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative mx-auto grid w-full max-w-[1080px] gap-12 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div
            className="mb-6 flex items-center gap-3 rounded-full border border-gray-100 bg-white/80 px-4 py-2"
            aria-label="Estatísticas do site"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-6 w-6 rounded-full border-2 border-white bg-gray-100"
                  style={{
                    backgroundImage: `url(https://api.dicebear.com/7.x/avataaars/svg?seed=${Math.ceil(Math.random() * 1000)})`,
                  }}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-sm font-medium text-gray-600">
              <span className="flex items-center font-bold text-gray-900">
                <CountUp end={12000} prefix="+" duration={2} />
              </span>
              <span>Visitantes mensais</span>
            </div>
          </div>

          <h1 className="mb-6 text-5xl font-bold text-gray-900 md:text-7xl md:leading-[1.1]">
            Dicionário de <br />
            Português de Angola<span className="text-red-500">.</span>
          </h1>

          <p className="mb-6 text-lg text-gray-600">
            Felizmente nós temos muitos idiomas regionais, que influenciaram
            diretamente o português falado em Angola nos dias de hoje.
          </p>

          <div className="grid gap-6">
            <Link
              href="/words"
              className="mx-auto flex w-fit items-center gap-2 rounded-full bg-red-600 px-6 py-2 font-semibold text-white transition-all hover:bg-red-700 md:mx-0"
            >
              Explorar Dicionário
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>

            <div className="grid gap-4">
              <span className="text-sm text-gray-500">Ou baixe o app:</span>
              <Download />
            </div>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="relative mx-auto w-[300px] rounded-[2.5rem] border-[8px] border-gray-900 bg-gray-900">
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-white">
              <Image
                src="/android-screenshot.png"
                alt="App Screenshot"
                width={0}
                height={0}
                sizes="100vw"
                className="h-auto w-full"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
