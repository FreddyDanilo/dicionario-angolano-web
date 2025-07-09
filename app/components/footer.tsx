import Link from "next/link";
import Image from "next/image";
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
                alt="Dicionário de Português de Angola"
                sizes="100vw"
                className="rounded"
                title="Angolino"
              />
              <div>
                <p className="text-sm font-bold">Dicionário angolano</p>
                <p className="text-xs font-bold text-gray-700">
                  Português de Angola
                </p>
              </div>
            </Link>

            <p className="text-xs font-semibold text-gray-700">
              Surpreenda-se ao descobrir o verdadeiro significado por trás das
              palavras que dão vida à cultura de Angola.
            </p>

            <div className="flex gap-2 text-xs text-gray-600">
              <span>📱 Disponível na Google Play</span>
              <span>•</span>
              <span>🌍 Feito em Angola</span>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-2 md:items-end md:text-right">
            <p className="text-sm font-semibold text-gray-900">Links úteis</p>
            <Link
              href={ROUTES.words}
              className="text-xs font-semibold text-gray-700 no-underline hover:underline"
            >
              Palavras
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

            <Link
              href={URL.google_play_dudopost}
              className="text-xs font-semibold text-gray-700 no-underline hover:underline"
              target="_blank"
            >
              Dudopost
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-b border-gray-300 bg-gray-50">
        <div className="mx-auto flex max-w-[1080px] flex-wrap items-center justify-center gap-2 p-4 md:py-8">
          <Link
            href={ROUTES.privacy_policy}
            className="text-xs font-semibold text-gray-700 hover:underline"
          >
            Política de Privacidade
          </Link>
          <span className="text-xs text-gray-700">•</span>
          <Link
            href={ROUTES.cookie_policy}
            className="text-xs font-semibold text-gray-700 hover:underline"
          >
            Política de Cookies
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
            href={ROUTES.disclaimer}
            className="text-xs font-semibold text-gray-700 hover:underline"
          >
            Disclaimer
          </Link>
          <span className="text-xs text-gray-700">•</span>
          <Link
            href={ROUTES.contact}
            className="text-xs font-semibold text-gray-700 hover:underline"
          >
            Contato
          </Link>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1080px] p-4 md:py-8">
        <div className="space-y-2 text-center">
          <p className="text-xs font-semibold text-gray-700">
            &copy; 2024 - {currentYear}{" "}
            <Link
              href={ROUTES.about_us}
              className="font-semibold hover:underline"
            >
              Dicionário angolano
            </Link>{" "}
            - Todos os direitos reservados
          </p>
          <p className="text-xs text-gray-600">
            Preservando e promovendo o português angolano
          </p>
        </div>
      </div>
    </footer>
  );
}
