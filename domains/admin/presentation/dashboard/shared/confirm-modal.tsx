"use client";

import { Modal } from "@/shared/ui/modal";
import { AlertTriangle, Info, Trash2 } from "lucide-react";

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: "danger" | "warning" | "info";
  isLoading?: boolean;
}

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  type = "info",
  isLoading = false,
}: ConfirmModalProps) {
  if (!isOpen) return null;

  const iconMap = {
    danger: <Trash2 className="text-red-600" size={24} />,
    warning: <AlertTriangle className="text-orange-600" size={24} />,
    info: <Info className="text-blue-600" size={24} />,
  };

  const buttonColorMap = {
    danger: "bg-red-600 hover:bg-red-700",
    warning: "bg-orange-600 hover:bg-orange-700",
    info: "bg-blue-600 hover:bg-blue-700",
  };

  return (
    <Modal onCloseModal={onClose}>
      <div className="w-full max-w-sm rounded-xl border border-gray-100 bg-white">
        <div className="p-6">
          <div className="flex items-center gap-4">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full ${type === "danger" ? "bg-red-50" : type === "warning" ? "bg-orange-50" : "bg-blue-50"}`}
            >
              {iconMap[type]}
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
              <p className="mt-1 text-sm text-gray-500">{message}</p>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 rounded-b-xl bg-gray-50 px-6 py-4">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-200"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className={`rounded-lg px-4 py-2 text-sm font-semibold text-white transition-all disabled:opacity-50 ${buttonColorMap[type]}`}
          >
            {isLoading ? "A processar..." : confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
}
