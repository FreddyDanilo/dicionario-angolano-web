import Link from "next/link";
import { URL } from "@/constants/urls";

export function Dudopost() {
  return (
    <div className="flex w-full flex-col justify-between gap-4 rounded-md bg-gradient-to-r from-[#202020] to-[#355c7d] p-8 text-center">
      <div>
        <span className="text-lg font-semibold text-white">
          Dificuldades para criar conteúdos nas redes sociais?
        </span>

        <p className="mt-2 text-sm text-gray-100">
          Com o DudoPost, acabou-se! Baixe agora e transforme suas postagens em
          verdadeiros sucessos.
        </p>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="h-14 w-14 rounded-full bg-white bg-[url('/dudopost.png')] bg-cover" />
          <span className="text-base font-semibold text-white">Dudopost</span>
        </div>

        <Link
          className="cursor-pointer rounded-md bg-white px-4 py-2 text-sm font-medium transition hover:bg-gray-100"
          href={URL.google_play_dudopost}
          target="_blank"
        >
          Baixar na Google Play
        </Link>
      </div>
    </div>
  );
}
