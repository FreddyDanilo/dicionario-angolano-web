import Link from "next/link";
import { URL } from "@/constants/urls";
import { DownloadAnimatedIcon } from "./download-animated-icon";

export function Dudopost() {
  return (
    <div className="flex w-full animate-gradient flex-col justify-between gap-4 rounded-md bg-gradient-to-r from-[#202020] to-[#355c7d] bg-[length:150%_150%] p-8 text-center">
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
          className="flex cursor-pointer items-center gap-2 rounded-md bg-gray-200 px-4 py-2 text-sm font-medium transition hover:bg-gray-300"
          href={URL.google_play_dudopost}
          target="_blank"
        >
          Baixar na Google Play
          <DownloadAnimatedIcon />
        </Link>
      </div>
    </div>
  );
}
