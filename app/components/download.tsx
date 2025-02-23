import Link from "next/link";
import { URL } from "@/constants/urls";
import { DownloadAnimatedIcon } from "./download-animated-icon";

export function Download() {
  return (
    <Link
      className="text-decoration-none flex items-center justify-between gap-2 rounded-md border border-gray-300 p-4 transition duration-200 hover:border-gray-500"
      href={URL.google_play}
      target="_blank"
    >
      <div className="flex flex-col gap-1">
        <p className="font-bold">Aplicativo no Google Play</p>
      </div>

      <div className="relative flex items-center gap-2 rounded-md bg-gray-200 px-3 py-2 transition hover:bg-gray-300">
        <p className="text-sm font-semibold">Baixar</p>
        <DownloadAnimatedIcon />
      </div>
    </Link>
  );
}
