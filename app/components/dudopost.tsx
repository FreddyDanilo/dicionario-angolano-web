import Link from "next/link";
import { URL } from "@/constants/urls";

export function Dudopost() {
  return (
    <aside className="animate-gradient flex w-full flex-col justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#202020] to-[#355c7d] bg-[length:150%_150%] p-8 text-center" aria-label="Promoção DudoPost">
      <div>
        <span className="text-lg font-semibold text-white">
          Dificuldades para criar conteúdos nas redes sociais?
        </span>

        <p className="mt-2 text-sm text-gray-100">
          Com o DudoPost, acabou-se! Baixe agora e transforme suas postagens em
          verdadeiros sucessos.
        </p>
      </div>

      <div className="flex justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="h-14 w-14 rounded-full bg-white bg-[url('/dudopost.png')] bg-cover" role="img" aria-label="Logo DudoPost" />
          <span className="text-base font-semibold text-white">Dudopost</span>
        </div>

        <Link
          className="flex cursor-pointer items-center gap-2 rounded-xl bg-gray-200 px-4 py-2 text-sm font-medium transition hover:bg-gray-300"
          href={URL.dudopost}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Acessar DudoPost (abre em nova aba)"
        >
          Acessar
        </Link>
      </div>
    </aside>
  );
}
