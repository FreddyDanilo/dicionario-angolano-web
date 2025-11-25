import Link from "next/link";
import Image from "next/image";
import { URL } from "@/constants/urls";

export function Download() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Link href={URL.google_play} target="_blank">
        <Image
          src="/google-play.png"
          width={160}
          height={30}
          alt="Baixar no google play"
          sizes="100vw"
          className="rounded-xl"
          title="Baixar no google play"
        />
      </Link>

      <Link href={URL.app_store} target="_blank">
        <Image
          src="/apple-store.png"
          width={160}
          height={30}
          alt="Baixar na app store"
          sizes="100vw"
          className="rounded-xl"
          title="Baixar na app store"
        />
      </Link>
    </div>
  );
}
