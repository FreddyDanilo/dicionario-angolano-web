"use client";

import { ROUTES, URL } from "@/constants/urls";
import {
  AlertTriangleIcon,
  ArrowUpRightIcon,
  BarChart3Icon,
  BookOpenIcon,
  ContactIcon,
  EyeIcon,
  FileTextIcon,
  GavelIcon,
  GraduationCapIcon,
  HelpCircleIcon,
  HistoryIcon,
  HomeIcon,
  MessageSquareIcon,
  PenToolIcon,
  PlayIcon,
  SearchIcon,
  ShieldIcon,
  SmartphoneIcon,
  UsersIcon,
  XIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CgMenuRightAlt } from "react-icons/cg";

const menuItems = [
  // Seção principal
  { href: "/", label: "Início", icon: HomeIcon, section: "main" },
  { href: ROUTES.about_us, label: "Sobre", icon: UsersIcon, section: "main" },
  {
    href: ROUTES.words,
    label: "Palavras",
    icon: BookOpenIcon,
    section: "main",
  },

  { href: ROUTES.quiz, label: "Quizzes", icon: PlayIcon, section: "main" },

  // Seção educacional
  {
    href: ROUTES.educational_resources,
    label: "Recursos Educacionais",
    icon: GraduationCapIcon,
    section: "educational",
  },
  {
    href: ROUTES.study_guides,
    label: "Guias de Estudo",
    icon: BookOpenIcon,
    section: "educational",
  },
  {
    href: ROUTES.exercises,
    label: "Exercícios",
    icon: PenToolIcon,
    section: "educational",
  },
  {
    href: ROUTES.teacher_resources,
    label: "Recursos para Professores",
    icon: UsersIcon,
    section: "educational",
  },
  {
    href: ROUTES.language_history,
    label: "História da Língua",
    icon: HistoryIcon,
    section: "educational",
  },

  // Seção de ferramentas
  {
    href: ROUTES.search,
    label: "Busca Avançada",
    icon: SearchIcon,
    section: "tools",
  },
  {
    href: ROUTES.statistics,
    label: "Estatísticas",
    icon: BarChart3Icon,
    section: "tools",
  },
  {
    href: ROUTES.contribute,
    label: "Contribuir",
    icon: MessageSquareIcon,
    section: "tools",
  },
  { href: ROUTES.faq, label: "FAQ", icon: HelpCircleIcon, section: "tools" },

  // Seção externa
  {
    href: URL.google_play,
    label: "App Google Play",
    icon: SmartphoneIcon,
    external: true,
    section: "external",
  },
  {
    href: ROUTES.contact,
    label: "Contato",
    icon: ContactIcon,
    section: "external",
  },

  // Seção legal
  {
    href: ROUTES.disclaimer,
    label: "Disclaimer",
    icon: FileTextIcon,
    section: "legal",
  },
  {
    href: ROUTES.transparency,
    label: "Transparência",
    icon: EyeIcon,
    section: "legal",
  },
  {
    href: ROUTES.content_policy,
    label: "Política de Conteúdo",
    icon: FileTextIcon,
    section: "legal",
  },
  {
    href: ROUTES.editorial_guidelines,
    label: "Diretrizes Editoriais",
    icon: FileTextIcon,
    section: "legal",
  },
  {
    href: ROUTES.terms_of_use,
    label: "Termos de Uso",
    icon: GavelIcon,
    section: "legal",
  },
  {
    href: ROUTES.terms_of_service,
    label: "Termos de Serviço",
    icon: GavelIcon,
    section: "legal",
  },
  {
    href: ROUTES.privacy_policy,
    label: "Política de Privacidade",
    icon: ShieldIcon,
    section: "legal",
  },
  {
    href: ROUTES.cookie_policy,
    label: "Política de Cookies",
    icon: ShieldIcon,
    section: "legal",
  },
  {
    href: ROUTES.potential_policy_violations,
    label: "Violações de Política",
    icon: AlertTriangleIcon,
    section: "legal",
  },
];

export function MenuMobileItem() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleToggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <button
      className="relative grid h-11 w-11 place-items-center rounded-xl bg-gray-100 hover:bg-gray-200"
      onClick={handleToggleMenu}
      aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
      aria-expanded={isMenuOpen}
      aria-controls="mobile-menu"
    >
      {!isMenuOpen && (
        <CgMenuRightAlt size={22} color="#202020" aria-hidden="true" />
      )}
      {isMenuOpen && <XIcon size={22} color="#202020" aria-hidden="true" />}

      {isMenuOpen && (
        <nav
          id="mobile-menu"
          role="navigation"
          aria-label="Menu principal"
          onClick={(e) => e.stopPropagation()}
          className="fixed top-0 left-0 z-50 h-[100vh] w-[min(300px,80vw)] max-w-[300px] border-l border-gray-200 bg-white shadow-xl"
        >
          <div className="h-full space-y-1 overflow-y-auto p-3 pb-30 sm:p-4">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const prevSection =
                index > 0 ? menuItems[index - 1].section : null;
              const showSeparator = prevSection && prevSection !== item.section;

              return (
                <div key={item.href}>
                  {showSeparator && (
                    <div className="py-2" role="separator" aria-hidden="true">
                      <div className="h-px bg-gray-200"></div>
                    </div>
                  )}
                  <Link
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    onClick={handleToggleMenu}
                    className="group flex items-center gap-2 rounded-xl p-2 text-gray-700 transition-all duration-200 hover:bg-gray-50 hover:text-gray-900 active:bg-gray-100 sm:gap-3 sm:p-3"
                    aria-label={
                      item.external
                        ? `${item.label} (abre em nova aba)`
                        : item.label
                    }
                  >
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-xl bg-gray-100 transition-colors group-hover:bg-gray-200 sm:h-10 sm:w-10"
                      aria-hidden="true"
                    >
                      <Icon size={18} className="sm:h-5 sm:w-5" />
                    </div>
                    <span className="truncate text-sm font-medium sm:text-base">
                      {item.label}
                    </span>
                    {item.external && (
                      <div className="ml-auto flex-shrink-0" aria-hidden="true">
                        <ArrowUpRightIcon size={16} />
                      </div>
                    )}
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="absolute right-0 bottom-0 left-0 border-t border-gray-200 bg-gray-50 p-4 sm:p-6">
            <div className="text-center">
              <p className="text-xs font-medium text-gray-800 sm:text-sm">
                Dicionário Angolano
              </p>
            </div>
          </div>
        </nav>
      )}
    </button>
  );
}
