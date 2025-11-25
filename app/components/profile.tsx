import Image from "next/image";
import Link from "next/link";
import { URL } from "@/constants/urls";
import {
  FaFacebook,
  FaGlobe,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";

export function Profile() {
  return (
    <div className="max-w-fit">
      <div className="flex items-center gap-2 rounded-xl border border-gray-300 px-2 py-1">
        <p className="text-sm font-semibold">Desenvolvido por Freddy Danilo</p>

        <Image
          src="/freddy-danilo.jpg"
          width={28}
          height={28}
          alt="Freddy Danilo"
          sizes="100vw"
          className="rounded-full"
          title="Freddy Danilo"
        />
      </div>

      <div className="mt-2 flex gap-2">
        <p className="text-xs font-semibold text-gray-700">Me siga no</p>

        <Link
          href={URL.my_linkedin}
          target="_blank"
          className="text-gray-500 hover:text-gray-700"
          title="Meu linkedin"
        >
          <FaLinkedin size={16} />
        </Link>

        <Link
          href={URL.my_instagram}
          target="_blank"
          className="text-gray-500 hover:text-gray-700"
          title="Meu instagram"
        >
          <FaInstagram size={16} />
        </Link>

        <Link
          href={URL.my_facebook}
          target="_blank"
          className="text-gray-500 hover:text-gray-700"
          title="Meu facebook"
        >
          <FaFacebook size={16} />
        </Link>

        <Link
          href={URL.my_youtube}
          target="_blank"
          className="text-gray-500 hover:text-gray-700"
          title="Meu youtube"
        >
          <FaYoutube size={16} />
        </Link>

        <Link
          href={URL.my_portfolio}
          target="_blank"
          className="text-gray-500 hover:text-gray-700"
          title="Meu portfolio"
        >
          <FaGlobe size={16} />
        </Link>
      </div>
    </div>
  );
}
