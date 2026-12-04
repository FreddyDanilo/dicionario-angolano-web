"use client";

import Image from "next/image";
import { Link } from "@/shared/ui/link";
import { ROUTES } from "@/shared/constants/urls";
import { useLanguage } from "@/app/context/language-context";
import { useToast } from "@/shared/ui/toast/toast-context";
import { useRef } from "react";

export function BrandItem() {
  const { t, language } = useLanguage();
  const toast = useToast();
  const clickCountRef = useRef(0);

  const handleDoubleClick = (e: React.MouseEvent) => {

    if (process.env.NODE_ENV !== "development") return;

    e.preventDefault();
    e.stopPropagation();

    const count = clickCountRef.current;
    if (count % 3 === 0) {
      toast.success("Toaster de Sucesso! (Easter Egg Dev)");
    } else if (count % 3 === 1) {
      toast.error("Toaster de Erro! (Easter Egg Dev)");
    } else {
      toast.info("Toaster de Informação! (Easter Egg Dev)");
    }

    clickCountRef.current += 1;
  };

  return (
    <Link
      className="cursor-pointer text-sm font-bold text-gray-900 no-underline md:text-2xl"
      href={ROUTES.home}
    >
      <div 
        className="flex items-center gap-2 md:gap-4 select-none"
        onDoubleClick={handleDoubleClick}
      >
        <Image
          src="/logo.webp"
          width={320}
          height={320}
          alt={
            language === "en"
              ? "Logo of the Angolan Dictionary of Angolan Portuguese"
              : "Logótipo do Dicionário Angolano de Português de Angola"
          }
          sizes="100vw"
          loading="lazy"
          decoding="async"
          className="aspect-square w-7 rounded-md md:w-10"
          title="Angolino"
        />
        <span>{t("menu.brand")}</span>
      </div>
    </Link>
  );
}
