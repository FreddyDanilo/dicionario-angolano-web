"use client";

import { SearchIcon } from "lucide-react";
import { Fragment, useState } from "react";
import { Modal } from "./modal";
import { SearchItem } from "./search-item";

export function SearchMobileItem() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const handleToogleSearch = () => setIsSearchOpen((prev) => !prev);

  return (
    <Fragment>
      <button
        className="grid h-11 w-11 place-items-center rounded-md bg-gray-100 hover:bg-gray-200"
        aria-label="Search"
        onClick={handleToogleSearch}
      >
        <SearchIcon size={22} />
      </button>

      {isSearchOpen && (
        <Modal onCloseModal={handleToogleSearch}>
          <SearchItem isMobile onSearchSubmit={handleToogleSearch} />
        </Modal>
      )}
    </Fragment>
  );
}
