import { ROUTES } from "@/constants/urls";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-[1080px] px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4 md:col-span-2">
            <Link
              href={ROUTES.home}
              className="flex items-center gap-3 no-underline"
            >
              <Image
                src="/logo.png"
                width={32}
                height={32}
                alt="Dicionário de Português de Angola"
                sizes="100vw"
                className="rounded"
                title="Angolino"
              />
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  Dicionário angolano
                </h3>
                <p className="text-xs text-gray-600">Português de Angola</p>
              </div>
            </Link>

            <p className="max-w-md text-sm text-gray-600">
              Surpreenda-se ao descobrir o verdadeiro significado por trás das
              palavras que dão vida à cultura de Angola.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                📱 Disponível na Google Play
              </span>
              <span className="flex items-center gap-1">
                🌍 Feito em Angola
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-900">Navegação</h4>
            <div className="space-y-2">
              <Link
                href={ROUTES.words}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                Palavras
              </Link>
              <Link
                href={ROUTES.blog}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                Blog
              </Link>
              <Link
                href={ROUTES.quiz}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                Quizzes
              </Link>
              <Link
                href={ROUTES.search}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                Busca Avançada
              </Link>
              <Link
                href={ROUTES.statistics}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                Estatísticas
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-900">Suporte</h4>
            <div className="space-y-2">
              <Link
                href={ROUTES.contribute}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                Contribuir
              </Link>
              <Link
                href={ROUTES.faq}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                FAQ
              </Link>
              <Link
                href={ROUTES.contact}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                Contato
              </Link>
              <Link
                href={ROUTES.about_us}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                Sobre
              </Link>
              <Link
                href={ROUTES.educational_resources}
                className="block text-sm text-gray-600 transition-colors hover:text-gray-900"
              >
                Recursos Educacionais
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-[1080px] px-4 py-6">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <Link
              href={ROUTES.privacy_policy}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              Política de Privacidade
            </Link>
            <Link
              href={ROUTES.cookie_policy}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              Política de Cookies
            </Link>
            <Link
              href={ROUTES.terms_of_use}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              Termos de Uso
            </Link>
            <Link
              href={ROUTES.content_policy}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              Política de Conteúdo
            </Link>
            <Link
              href={ROUTES.editorial_guidelines}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              Diretrizes Editoriais
            </Link>
            <Link
              href={ROUTES.transparency}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              Transparência
            </Link>
            <Link
              href={ROUTES.disclaimer}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              Disclaimer
            </Link>
            <Link
              href={ROUTES.potential_policy_violations}
              className="text-gray-600 transition-colors hover:text-gray-900"
            >
              Violações de Política
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200">
        <div className="mx-auto max-w-[1080px] px-4 py-6">
          <div className="space-y-2 text-center">
            <p className="text-sm text-gray-600">
              &copy; 2024 - {currentYear}{" "}
              <Link
                href={ROUTES.about_us}
                className="font-medium text-gray-900 hover:underline"
              >
                Dicionário angolano
              </Link>
              . Todos os direitos reservados.
            </p>
            <p className="text-xs text-gray-500">
              Preservando e promovendo o português angolano
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
