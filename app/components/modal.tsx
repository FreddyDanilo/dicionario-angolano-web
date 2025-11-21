import { createPortal } from "react-dom";
import { MouseEvent, ReactNode, useEffect } from "react";

interface Props {
  children: ReactNode;
  onCloseModal: () => void;
}

export function Modal({ children, onCloseModal }: Props) {
  const handleInsideModalClick = (event: MouseEvent) => {
    event.stopPropagation();
  };

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseModal();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [onCloseModal]);

  return createPortal(
    <div
      className="animate-fade-in fixed inset-0 z-[999] flex items-center justify-center bg-black/70 p-4 opacity-0"
      onClick={onCloseModal}
      role="dialog"
      aria-modal="true"
      aria-label="Modal"
    >
      <div onClick={handleInsideModalClick}>{children}</div>
    </div>,
    document.body,
  );
}
