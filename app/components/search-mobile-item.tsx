"use client";

import { SearchIcon } from "lucide-react";
import { Fragment, useState } from "react";
import { Modal } from "./modal";
import { SearchItem } from "./search-item";
import { useLanguage } from "@/app/context/language-context";

export function SearchMobileItem() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const handleToogleSearch = () => setIsSearchOpen((prev) => !prev);
  const { t } = useLanguage();

  return (
    <Fragment>
      <button
        className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200"
        aria-label={t("menu.search.open")}
        aria-expanded={isSearchOpen}
        onClick={handleToogleSearch}
      >
        <SearchIcon size={22} aria-hidden="true" />
      </button>

      {isSearchOpen && (
        <Modal onCloseModal={handleToogleSearch}>
          <SearchItem isMobile onSearchSubmit={handleToogleSearch} />
        </Modal>
      )}
    </Fragment>
  );
}
