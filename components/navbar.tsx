import Image from "next/image";
import Link from "next/link";
import { ROUTES, URL } from "@/constants/urls";
import { CgMenuRightAlt } from "react-icons/cg";
import { SearchItem } from "./search-item";
import { SearchMobileItem } from "./search-mobile-item";

export function Navbar() {
  return (
    <div className="sticky top-0 z-10 h-20 border-b border-gray-300 bg-white">
      <div className="mx-auto flex h-full max-w-[1080px] items-center justify-between px-4">
        <Link
          className="cursor-pointer text-lg font-bold text-gray-900 no-underline md:text-2xl"
          href="/"
        >
          <div className="flex items-center gap-2 md:gap-4">
            <Image
              src="/logo.png"
              width={0}
              height={0}
              alt="Dicionário de Português de Angola - Angolino"
              sizes="100vw"
              className="aspect-square w-11 rounded-md md:w-[28px]"
              title="Angolino"
            />
            <span>Português de Angola</span>
          </div>
        </Link>

        <div className="hidden gap-2 lg:flex">
          <SearchItem />

          <Link
            href={ROUTES.home}
            className="rounded px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Início
          </Link>

          <Link
            href={ROUTES.about_us}
            className="rounded px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Sobre
          </Link>

          <Link
            href={ROUTES.contact}
            className="rounded px-4 py-2 font-semibold hover:bg-gray-100"
          >
            Contato
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <SearchMobileItem />

          <div className="group relative flex items-center">
            <button
              type="button"
              className="h-11 w-11 place-items-center rounded-md bg-gray-100 hover:bg-gray-200"
            >
              <CgMenuRightAlt size={22} color="#202020" />
            </button>

            <div className="absolute right-0 top-7 hidden min-w-60 rounded-md border border-gray-300 bg-white group-hover:grid">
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
          </div>
        </div>
      </div>
    </div>
  );
}
