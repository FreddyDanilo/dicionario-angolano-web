"use client";

import styles from "./styles.module.css";
import { useApp } from "@/context/AppContext";
import { Item } from "./item";
import { ItemMean } from "./item-mean";
import { Dudopost } from "../dudopost";

export function Words() {
  const { words, means, searchByWord, searchValue } = useApp();

  const meansHash = new Set();
  const allMeans = !searchByWord
    ? means.filter((object) => {
        if (meansHash.has(object.word)) {
          return false;
        } else {
          meansHash.add(object.word);
          return true;
        }
      })
    : [];

  return (
    <div className={styles.area}>
      {searchByWord &&
        words.map((item, index) => <Item item={item} key={index} />)}

      {searchByWord && words.length === 0 && (
        <span className="font-bold">Oops, sem resultados!</span>
      )}

      {!searchByWord && allMeans.length === 0 && searchValue && (
        <span className="font-bold">Oops, sem resultados!</span>
      )}

      {!searchByWord && !searchValue && (
        <span className="font-bold">Digite alguma coisa!</span>
      )}

      {!searchByWord &&
        searchValue &&
        allMeans.map((item, index) => <ItemMean item={item} key={index} />)}

      <Dudopost />
    </div>
  );
}
