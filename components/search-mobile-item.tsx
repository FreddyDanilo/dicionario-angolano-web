"use client";

import { SearchIcon } from "lucide-react";
import { Fragment, useState } from "react";
import { Modal } from "./modal";
import { SearchItem } from "./search-item";

export function SearchMobileItem() {
  const [searchIsOpen, setSearchIsOpen] = useState(false);

  const handleOpenSearchToggle = () => setSearchIsOpen((prev) => !prev);

  return (
    <Fragment>
      <button
        className="h-11 w-11 place-items-center rounded-md bg-gray-100 hover:bg-gray-200"
        aria-label="Search"
        onClick={handleOpenSearchToggle}
      >
        <SearchIcon size={22} />
      </button>

      {searchIsOpen && (
        <Modal onClose={handleOpenSearchToggle}>
          <SearchItem isMobile onSubmit={handleOpenSearchToggle} />
        </Modal>
      )}
    </Fragment>
  );
}
