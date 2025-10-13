import { ROUTES } from "@/constants/urls";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-gray-200 border-t w-full">
      <div className="mx-auto px-4 py-12 max-w-[1080px]">
        <div className="gap-8 grid grid-cols-1 md:grid-cols-4">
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
                <h3 className="font-bold text-gray-900 text-sm">
                  Dicionário angolano
                </h3>
                <p className="text-gray-600 text-xs">Português de Angola</p>
              </div>
            </Link>

            <p className="max-w-md text-gray-600 text-sm">
              Surpreenda-se ao descobrir o verdadeiro significado por trás das
              palavras que dão vida à cultura de Angola.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-gray-600 text-sm">
              <span className="flex items-center gap-1">
                📱 Disponível na Google Play
              </span>
              <span className="flex items-center gap-1">
                🌍 Feito em Angola
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900 text-sm">Navegação</h4>
            <div className="space-y-2">
              <Link
                href={ROUTES.words}
                className="block text-gray-600 hover:text-gray-900 text-sm transition-colors"
              >
                Palavras
              </Link>
              <Link
                href={ROUTES.blog}
                className="block text-gray-600 hover:text-gray-900 text-sm transition-colors"
              >
                Blog
              </Link>
              <Link
                href={ROUTES.quiz}
                className="block text-gray-600 hover:text-gray-900 text-sm transition-colors"
              >
                Quizzes
              </Link>
              <Link
                href={ROUTES.search}
                className="block text-gray-600 hover:text-gray-900 text-sm transition-colors"
              >
                Busca Avançada
              </Link>
              <Link
                href={ROUTES.statistics}
                className="block text-gray-600 hover:text-gray-900 text-sm transition-colors"
              >
                Estatísticas
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900 text-sm">Suporte</h4>
            <div className="space-y-2">
              <Link
                href={ROUTES.contribute}
                className="block text-gray-600 hover:text-gray-900 text-sm transition-colors"
              >
                Contribuir
              </Link>
              <Link
                href={ROUTES.faq}
                className="block text-gray-600 hover:text-gray-900 text-sm transition-colors"
              >
                FAQ
              </Link>
              <Link
                href={ROUTES.contact}
                className="block text-gray-600 hover:text-gray-900 text-sm transition-colors"
              >
                Contato
              </Link>
              <Link
                href={ROUTES.about_us}
                className="block text-gray-600 hover:text-gray-900 text-sm transition-colors"
              >
                Sobre
              </Link>
              <Link
                href={ROUTES.educational_resources}
                className="block text-gray-600 hover:text-gray-900 text-sm transition-colors"
              >
                Recursos Educacionais
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 border-gray-200 border-t">
        <div className="mx-auto px-4 py-6 max-w-[1080px]">
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm">
            <Link
              href={ROUTES.privacy_policy}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Política de Privacidade
            </Link>
            <Link
              href={ROUTES.cookie_policy}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Política de Cookies
            </Link>
            <Link
              href={ROUTES.terms_of_use}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Termos de Uso
            </Link>
            <Link
              href={ROUTES.terms_of_service}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Termos de Serviço
            </Link>
            <Link
              href={ROUTES.content_policy}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Política de Conteúdo
            </Link>
            <Link
              href={ROUTES.editorial_guidelines}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Diretrizes Editoriais
            </Link>
            <Link
              href={ROUTES.transparency}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Transparência
            </Link>
            <Link
              href={ROUTES.disclaimer}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Disclaimer
            </Link>
            <Link
              href={ROUTES.potential_policy_violations}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Violações de Política
            </Link>
          </div>
        </div>
      </div>

      <div className="border-gray-200 border-t">
        <div className="mx-auto px-4 py-6 max-w-[1080px]">
          <div className="space-y-2 text-center">
            <p className="text-gray-600 text-sm">
              &copy; 2024 - {currentYear}{" "}
              <Link
                href={ROUTES.about_us}
                className="font-medium text-gray-900 hover:underline"
              >
                Dicionário angolano
              </Link>
              . Todos os direitos reservados.
            </p>
            <p className="text-gray-500 text-xs">
              Preservando e promovendo o português angolano
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
