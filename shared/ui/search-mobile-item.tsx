"use client";

import { SearchIcon } from "lucide-react";
import { Fragment, useState } from "react";
import { Modal } from "./modal";
import { SearchItem } from "@/domains/dictionary/presentation/search-item";
import { useLanguage } from "@/app/context/language-context";

export function SearchMobileItem() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const handleToogleSearch = () => setIsSearchOpen((prev) => !prev);
  const { t } = useLanguage();

  return (
    <Fragment>
      <button
        className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100/70 hover:bg-gray-200/80"
        aria-label={t("menu.search.open")}
        aria-expanded={isSearchOpen}
        onClick={handleToogleSearch}
      >
        <SearchIcon size={18} aria-hidden="true" />
      </button>

      {isSearchOpen && (
        <Modal onCloseModal={handleToogleSearch}>
          <SearchItem isMobile onSearchSubmit={handleToogleSearch} />
        </Modal>
      )}
    </Fragment>
  );
}
