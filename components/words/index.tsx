"use client";

import styles from "./styles.module.css";
import { useApp } from "@/context/AppContext";
import { Item } from "./item";
import { ItemMean } from "./item-mean";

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
        <p className={styles.text}>Oops, sem resultados!</p>
      )}

      {!searchByWord && allMeans.length === 0 && searchValue && (
        <p className={styles.text}>Oops, sem resultados!</p>
      )}

      {!searchByWord && !searchValue && (
        <p className={styles.text}>Digite alguma coisa</p>
      )}

      {!searchByWord &&
        searchValue &&
        allMeans.map((item, index) => <ItemMean item={item} key={index} />)}
    </div>
  );
}
