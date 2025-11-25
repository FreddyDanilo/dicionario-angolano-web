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
  { href: ROUTES.blog, label: "Blog", icon: PenToolIcon, section: "main" },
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
      className="relative place-items-center grid bg-gray-100 hover:bg-gray-200 rounded-xl w-11 h-11"
      onClick={handleToggleMenu}
      aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
      aria-expanded={isMenuOpen}
      aria-controls="mobile-menu"
    >
      {!isMenuOpen && <CgMenuRightAlt size={22} color="#202020" aria-hidden="true" />}
      {isMenuOpen && <XIcon size={22} color="#202020" aria-hidden="true" />}

      {isMenuOpen && (
        <nav
          id="mobile-menu"
          role="navigation"
          aria-label="Menu principal"
          onClick={(e) => e.stopPropagation()}
          className="top-0 left-0 z-50 fixed bg-white shadow-xl border-gray-200 border-l w-[min(300px,80vw)] max-w-[300px] h-[100vh]"
        >
          <div className="space-y-1 p-3 sm:p-4 pb-30 h-full overflow-y-auto">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const prevSection =
                index > 0 ? menuItems[index - 1].section : null;
              const showSeparator = prevSection && prevSection !== item.section;

              return (
                <div key={item.href}>
                  {showSeparator && (
                    <div className="py-2" role="separator" aria-hidden="true">
                      <div className="bg-gray-200 h-px"></div>
                    </div>
                  )}
                  <Link
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    onClick={handleToggleMenu}
                    className="group flex items-center gap-2 sm:gap-3 hover:bg-gray-50 active:bg-gray-100 p-2 sm:p-3 rounded-xl text-gray-700 hover:text-gray-900 transition-all duration-200"
                    aria-label={item.external ? `${item.label} (abre em nova aba)` : item.label}
                  >
                    <div className="flex justify-center items-center bg-gray-100 group-hover:bg-gray-200 rounded-xl w-8 sm:w-10 h-8 sm:h-10 transition-colors" aria-hidden="true">
                      <Icon size={18} className="sm:w-5 sm:h-5" />
                    </div>
                    <span className="font-medium text-sm sm:text-base truncate">
                      {item.label}
                    </span>
                    {item.external && (
                      <div className="flex-shrink-0 ml-auto" aria-hidden="true">
                        <ArrowUpRightIcon size={16} />
                      </div>
                    )}
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="right-0 bottom-0 left-0 absolute bg-gray-50 p-4 sm:p-6 border-gray-200 border-t">
            <div className="text-center">
              <p className="font-medium text-gray-800 text-xs sm:text-sm">
                Dicionário Angolano
              </p>
            </div>
          </div>
        </nav>
      )}
    </button>
  );
}
