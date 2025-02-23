import Link from "next/link";
import { ROUTES } from "@/constants/urls";
import { Fragment } from "react";

export function MenuDesktopItem() {
  return (
    <Fragment>
      <Link
        href={ROUTES.home}
        className="rounded-md px-4 py-2 font-semibold transition hover:bg-gray-100"
      >
        Início
      </Link>

      <Link
        href={ROUTES.words}
        className="rounded-md px-4 py-2 font-semibold transition hover:bg-gray-100"
      >
        Palavras
      </Link>

      <Link
        href={ROUTES.about_us}
        className="rounded-md px-4 py-2 font-semibold transition hover:bg-gray-100"
      >
        Sobre
      </Link>

      <Link
        href={ROUTES.contact}
        className="rounded-md px-4 py-2 font-semibold hover:bg-gray-100"
      >
        Contato
      </Link>
    </Fragment>
  );
}
