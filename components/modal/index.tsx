import { createPortal } from "react-dom";
import styles from "./styles.module.css";
import { MouseEvent, ReactNode } from "react";

interface Props {
  children: ReactNode;
  onClose: () => void;
}

export function Modal({ children, onClose }: Props) {
  const handleInsideModalClick = (event: MouseEvent) => {
    event.stopPropagation();
  };

  return createPortal(
    <div className={styles.area} onClick={onClose}>
      <div onClick={handleInsideModalClick}>{children}</div>
    </div>,
    document.body,
  );
}
