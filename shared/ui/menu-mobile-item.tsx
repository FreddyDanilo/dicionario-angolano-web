"use client";

import { useLanguage } from "@/app/context/language-context";
import { ROUTES, URL } from "@/shared/constants/urls";
import {
  AlertTriangleIcon,
  ArrowUpRightIcon,
  BarChart3Icon,
  BookOpenIcon,
  LibraryIcon,
  CheckSquareIcon,
  PresentationIcon,
  MailIcon,
  InfoIcon,
  HeartHandshakeIcon,
  NewspaperIcon,
  EyeIcon,
  FileTextIcon,
  GavelIcon,
  GraduationCapIcon,
  HelpCircleIcon,
  HistoryIcon,
  HomeIcon,
  SearchIcon,
  ShieldIcon,
  SmartphoneIcon,
  XIcon,
} from "lucide-react";
import { Link } from "@/shared/ui/link";
import { useState } from "react";
import { LucideIcon } from "lucide-react";

type MenuItem = {
  href: string;
  labelKey: string;
  icon: LucideIcon;
  section: string;
  external?: boolean;
};

const menuItems: MenuItem[] = [
  { href: "/", labelKey: "menu.home", icon: HomeIcon, section: "main" },
  {
    href: ROUTES.about_us,
    labelKey: "menu.about",
    icon: InfoIcon,
    section: "main",
  },
  {
    href: ROUTES.words,
    labelKey: "menu.words",
    icon: BookOpenIcon,
    section: "main",
  },
  {
    href: ROUTES.blog,
    labelKey: "menu.blog",
    icon: NewspaperIcon,
    section: "main",
  },

  {
    href: ROUTES.educational_resources,
    labelKey: "menu.educational_resources",
    icon: GraduationCapIcon,
    section: "educational",
  },
  {
    href: ROUTES.study_guides,
    labelKey: "menu.study_guides",
    icon: LibraryIcon,
    section: "educational",
  },
  {
    href: ROUTES.exercises,
    labelKey: "menu.exercises",
    icon: CheckSquareIcon,
    section: "educational",
  },
  {
    href: ROUTES.teacher_resources,
    labelKey: "menu.teacher_resources",
    icon: PresentationIcon,
    section: "educational",
  },
  {
    href: ROUTES.language_history,
    labelKey: "menu.language_history",
    icon: HistoryIcon,
    section: "educational",
  },

  {
    href: ROUTES.search,
    labelKey: "menu.advanced_search",
    icon: SearchIcon,
    section: "tools",
  },
  {
    href: ROUTES.statistics,
    labelKey: "menu.statistics",
    icon: BarChart3Icon,
    section: "tools",
  },
  {
    href: ROUTES.contribute,
    labelKey: "menu.contribute",
    icon: HeartHandshakeIcon,
    section: "tools",
  },
  {
    href: ROUTES.faq,
    labelKey: "menu.faq",
    icon: HelpCircleIcon,
    section: "tools",
  },

  {
    href: URL.google_play,
    labelKey: "menu.app_google_play",
    icon: SmartphoneIcon,
    external: true,
    section: "external",
  },
  {
    href: URL.app_store,
    labelKey: "menu.app_apple_store",
    icon: SmartphoneIcon,
    external: true,
    section: "external",
  },
  {
    href: ROUTES.contact,
    labelKey: "menu.contact",
    icon: MailIcon,
    section: "external",
  },

  {
    href: ROUTES.disclaimer,
    labelKey: "menu.disclaimer",
    icon: FileTextIcon,
    section: "legal",
  },
  {
    href: ROUTES.transparency,
    labelKey: "menu.transparency",
    icon: EyeIcon,
    section: "legal",
  },
  {
    href: ROUTES.content_policy,
    labelKey: "menu.content_policy",
    icon: FileTextIcon,
    section: "legal",
  },
  {
    href: ROUTES.editorial_guidelines,
    labelKey: "menu.editorial_guidelines",
    icon: FileTextIcon,
    section: "legal",
  },
  {
    href: ROUTES.terms_of_use,
    labelKey: "menu.terms_of_use",
    icon: GavelIcon,
    section: "legal",
  },
  {
    href: ROUTES.terms_of_service,
    labelKey: "menu.terms_of_service",
    icon: GavelIcon,
    section: "legal",
  },
  {
    href: ROUTES.privacy_policy,
    labelKey: "menu.privacy_policy",
    icon: ShieldIcon,
    section: "legal",
  },
  {
    href: ROUTES.cookie_policy,
    labelKey: "menu.cookie_policy",
    icon: ShieldIcon,
    section: "legal",
  },
  {
    href: ROUTES.potential_policy_violations,
    labelKey: "menu.policy_violations",
    icon: AlertTriangleIcon,
    section: "legal",
  },
];

export function MenuMobileItem() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();
  const handleToggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <button
      className="relative grid h-9 w-9 place-items-center rounded-xl bg-gray-100/70 hover:bg-gray-200/80"
      onClick={handleToggleMenu}
      aria-label={isMenuOpen ? t("menu.close_menu") : t("menu.open_menu")}
      aria-expanded={isMenuOpen}
      aria-controls="mobile-menu"
    >
      {!isMenuOpen && (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#202020"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 6h16M4 12h16M10 18h10" />
        </svg>
      )}
      {isMenuOpen && <XIcon size={18} color="#202020" aria-hidden="true" />}

      {isMenuOpen && (
        <nav
          id="mobile-menu"
          role="navigation"
          aria-label={t("menu.title") || "Menu principal"}
          onClick={(e) => e.stopPropagation()}
          className="fixed top-0 left-0 z-50 h-screen w-[min(300px,80vw)] max-w-[300px] border-l border-gray-200 bg-white"
        >
          <div className="h-full space-y-1 overflow-y-auto p-3 pb-30 sm:p-4">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const prevSection =
                index > 0 ? menuItems[index - 1].section : null;
              const showSeparator = prevSection && prevSection !== item.section;
              const label = t(item.labelKey);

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
                        ? `${label} ${t("menu.opens_new_tab")}`
                        : label
                    }
                  >
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-xl bg-gray-100 transition-colors group-hover:bg-gray-200 sm:h-10 sm:w-10"
                      aria-hidden="true"
                    >
                      <Icon size={18} className="sm:h-5 sm:w-5" />
                    </div>
                    <span className="truncate text-sm font-medium sm:text-base">
                      {label}
                    </span>
                    {item.external && (
                      <div className="ml-auto shrink-0" aria-hidden="true">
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
                {t("menu.title")}
              </p>
            </div>
          </div>
        </nav>
      )}
    </button>
  );
}
