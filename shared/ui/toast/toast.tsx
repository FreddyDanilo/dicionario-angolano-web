"use client";

import React, { useEffect } from "react";
import { CheckCircle2, XCircle, Info, X } from "lucide-react";
import { motion } from "framer-motion";

export type ToastType = "success" | "error" | "info";

export interface ToastProps {
    type: ToastType;
    message: string;
    onClose: () => void;
}

const toastStyles: Record<ToastType, { bg: string; border: string; text: string; icon: React.ReactNode }> = {
    success: {
        bg: "bg-green-50",
        border: "border-green-200",
        text: "text-green-800",
        icon: <CheckCircle2 className="h-5 w-5 text-green-600" />,
    },
    error: {
        bg: "bg-red-50",
        border: "border-red-200",
        text: "text-red-800",
        icon: <XCircle className="h-5 w-5 text-red-600" />,
    },
    info: {
        bg: "bg-blue-50",
        border: "border-blue-200",
        text: "text-blue-800",
        icon: <Info className="h-5 w-5 text-blue-600" />,
    },
};

export function Toast({ type, message, onClose }: ToastProps) {
    const styles = toastStyles[type];

    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3500);

        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`flex w-[350px] items-start gap-3 rounded-xl border ${styles.bg} ${styles.border} p-4 `}
            role="alert"
        >
            <div className="flex-shrink-0 mt-0.5">{styles.icon}</div>
            <div className="flex-1">
                <p className={`text-sm font-medium ${styles.text}`}>{message}</p>
            </div>
            <button
                onClick={onClose}
                aria-label="Fechar notificação"
                className={`flex-shrink-0 rounded-lg p-1 transition-colors hover:bg-black/5 ${styles.text}`}
            >
                <X className="h-4 w-4" />
            </button>
        </motion.div>
    );
}
