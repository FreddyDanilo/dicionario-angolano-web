import Link from "next/link";
import { URL } from "@/constants/urls";
import Image from "next/image";

export function Download() {
  return (
    <div className="flex items-center justify-between gap-2 rounded-md border border-gray-300 p-4">
      <p className="font-bold">Aplicativo</p>

      <div className="flex flex-wrap justify-end gap-2">
        <Link href={URL.google_play} target="_blank">
          <Image
            src="/google-play.png"
            width={150}
            height={28}
            alt="Baixar dicionário angolano na google play"
            sizes="100vw"
            className="rounded"
            title="Baixar dicionário angolano na google pla"
          />
        </Link>

        {/* <Link href={URL.google_play} target="_blank">
          <Image
            src="/apple-store.png"
            width={150}
            height={28}
            alt="Baixar dicionário angolano na app store"
            sizes="100vw"
            className="rounded"
            title="Baixar dicionário angolano na app store"
          />
        </Link> */}
      </div>
    </div>
  );
}
