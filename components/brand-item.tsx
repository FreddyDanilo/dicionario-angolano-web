import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/urls";

export function BrandItem() {
  return (
    <Link
      className="cursor-pointer text-lg font-bold text-gray-900 no-underline md:text-2xl"
      href={ROUTES.home}
    >
      <div className="flex items-center gap-2 md:gap-4">
        <Image
          src="/logo.png"
          width={0}
          height={0}
          alt="Dicionário de Português de Angola - Angolino"
          sizes="100vw"
          className="aspect-square w-11 rounded-md md:w-[28px]"
          title="Angolino"
        />
        <span>Português de Angola</span>
      </div>
    </Link>
  );
}
