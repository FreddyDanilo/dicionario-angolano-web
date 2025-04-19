import Link from "next/link";
import Image from "next/image";
import { Profile } from "./profile";
import { URL, ROUTES } from "@/constants/urls";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-gray-300">
      <div className="mx-auto grid w-full max-w-[1080px]">
        <div className="flex flex-col gap-4 px-4 py-4 md:flex-row md:py-8">
          <div className="grid flex-1 gap-2">
            <Link
              href={ROUTES.home}
              className="flex items-center gap-2 no-underline"
            >
              <Image
                src="/logo.png"
                width={28}
                height={28}
                alt="Dicionário de Português de Angola - Angolino"
                sizes="100vw"
                className="rounded"
                title="Angolino"
              />
              <div>
                <p className="text-sm font-bold">
                  Dicionário de Português de Angola
                </p>
                <p className="text-xs font-bold text-gray-700">Angolino</p>
              </div>
            </Link>

            <p className="text-xs font-semibold text-gray-700">
              Surpreenda-se ao descobrir o verdadeiro significado por trás das
              palavras que dão vida à cultura de Angola.
            </p>

            <Profile />

            <p className="text-xs font-semibold text-gray-700">
              &copy; Angolino 2024 - {currentYear}. Todos direitos reservados
            </p>
          </div>

          <div className="flex flex-1 flex-col gap-2 md:items-end md:text-right">
            <p className="text-sm font-semibold text-gray-900">Recomendações</p>
            <Link
              href={URL.google_play_dudopost}
              className="text-xs font-semibold text-gray-700 no-underline hover:underline"
              target="_blank"
            >
              Dudopost
            </Link>

            <Link
              href={ROUTES.blog}
              className="text-xs font-semibold text-gray-700 no-underline hover:underline"
            >
              Blog
            </Link>

            <Link
              href={ROUTES.quiz}
              className="text-xs font-semibold text-gray-700 no-underline hover:underline"
            >
              Quizzes
            </Link>
          </div>
        </div>

        <div className="flex w-full flex-wrap items-center justify-center gap-2 border-t border-gray-300 p-4 md:py-8">
          <Link
            href={ROUTES.privacy_policy}
            className="text-xs font-semibold text-gray-700 hover:underline"
          >
            Política de Privacidade
          </Link>
          <span className="text-xs text-gray-700">•</span>
          <Link
            href={ROUTES.terms_of_use}
            className="text-xs font-semibold text-gray-700 hover:underline"
          >
            Termos de Uso
          </Link>
          <span className="text-xs text-gray-700">•</span>
          <Link
            href={ROUTES.transparency}
            className="text-xs font-semibold text-gray-700 hover:underline"
          >
            Transparência
          </Link>
          <span className="text-xs text-gray-700">•</span>
          <Link
            href={ROUTES.about_us}
            className="text-xs font-semibold text-gray-700 hover:underline"
          >
            Sobre
          </Link>
          <span className="text-xs text-gray-700">•</span>
          <Link
            href={ROUTES.contact}
            className="text-xs font-semibold text-gray-700 hover:underline"
          >
            Contato
          </Link>
          <span className="text-xs text-gray-700">•</span>
          <Link
            href={ROUTES.disclaimer}
            className="text-xs font-semibold text-gray-700 hover:underline"
          >
            Disclaimer
          </Link>
        </div>
      </div>
    </footer>
  );
}
