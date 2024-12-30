import styles from "./styles.module.css";
import { CATEGORIES } from "./CATEGORIES";

export function Categories() {
  return (
    <div className={styles.area}>
      {CATEGORIES.map((category, index) => (
        <span
          key={category}
          className={styles.item}
          style={index === 0 ? { background: "#ddd" } : {}}
        >
          {category}
        </span>
      ))}
    </div>
  );
}
