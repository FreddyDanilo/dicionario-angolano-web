import { SearchItem } from "@/domains/dictionary/presentation/search-item";
import { SearchMobileItem } from "./search-mobile-item";
import { MenuMobileItem } from "./menu-mobile-item";
import { MenuDesktopItem } from "./menu-desktop-item";
import { BrandItem } from "./brand-item";
import { LanguageSwitcher } from "./language-switcher";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 h-[var(--navbar-height)] border-b border-gray-300 bg-white/75 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1080px] items-center justify-between px-4">
        <BrandItem />

        <div className="hidden items-center gap-2 lg:flex">
          <SearchItem />
          <MenuDesktopItem />
          <LanguageSwitcher />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <SearchMobileItem />
          <MenuMobileItem />
        </div>
      </div>
    </nav>
  );
}
