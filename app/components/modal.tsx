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
    <div
      className="animate-fade-in fixed inset-0 z-[999] flex items-center justify-center bg-black/70 p-4 opacity-0"
      onClick={onCloseModal}
    >
      <div onClick={handleInsideModalClick}>{children}</div>
    </div>,
    document.body,
  );
}
