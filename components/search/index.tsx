"use client";

import { ArrowRightLeft, SearchIcon } from "lucide-react";
import styles from "./styles.module.css";
import { useApp } from "@/context/AppContext";

export function Search() {
  const { searchWord, searchByWord, toggleSearch, searchValue } = useApp();

  const placeholder = searchByWord
    ? "Buscar no dicionário"
    : "Buscar pelo significado";

  return (
    <div className={styles.area}>
      <div className={styles.container}>
        <div className={styles.icon}>
          <SearchIcon size={16} color="#202020" />
        </div>

        <input
          placeholder={placeholder}
          className={styles.search}
          value={searchValue}
          onChange={(e) => searchWord(e.currentTarget.value)}
        />

        <button className={styles.alter} onClick={toggleSearch}>
          <ArrowRightLeft size={16} color="#202020" />
        </button>
      </div>
    </div>
  );
}
