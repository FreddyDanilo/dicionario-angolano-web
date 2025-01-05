import styles from "./styles.module.css";
import { createPortal } from "react-dom";
import { MouseEvent, ReactNode } from "react";

interface Props {
  children: ReactNode;
  onCloseModal: () => void;
}

export function Modal({ children, onCloseModal }: Props) {
  const handleInsideModalClick = (event: MouseEvent) => {
    event.stopPropagation();
  };

  return createPortal(
    <div className={styles.area} onClick={onCloseModal}>
      <div onClick={handleInsideModalClick}>{children}</div>
    </div>,
    document.body,
  );
}
