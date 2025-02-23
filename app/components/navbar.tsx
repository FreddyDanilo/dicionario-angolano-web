import { SearchItem } from "./search-item";
import { SearchMobileItem } from "./search-mobile-item";
import { MenuMobileItem } from "./menu-mobile-item";
import { MenuDesktopItem } from "./menu-desktop-item";
import { BrandItem } from "./brand-item";

export function Navbar() {
  return (
    <div className="sticky top-0 z-10 h-20 border-b border-gray-300 bg-white/75 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1080px] items-center justify-between px-4">
        <BrandItem />

        <div className="hidden gap-2 lg:flex">
          <SearchItem />
          <MenuDesktopItem />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <SearchMobileItem />
          <MenuMobileItem />
        </div>
      </div>
    </div>
  );
}
