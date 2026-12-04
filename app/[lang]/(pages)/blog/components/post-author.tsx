import { dateFormatter } from "@/shared/helpers/date-formatter";
import { User } from "lucide-react";
import Image from "next/image";

interface Props {
  author: string;
  avatarUrl?: string | null;
  createdAt: Date;
  updatedAt?: Date | null;
}

export function PostAuthor({ author, avatarUrl, createdAt, updatedAt }: Props) {
  const showUpdate =
    updatedAt &&
    new Date(updatedAt).getTime() > new Date(createdAt).getTime() + 60000;

  return (
    <div className="flex items-center gap-3 py-2">
      <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-gray-100 bg-gray-50">
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={`Fotografia de perfil de ${author}, autor do artigo`}
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <User size={20} className="text-gray-300" />
        )}
      </div>

      <div className="flex flex-col">
        <span className="text-sm leading-tight font-bold text-gray-900">
          {author}
        </span>
        <div className="flex flex-wrap items-center gap-x-2 text-[11px] font-medium text-gray-500">
          <span>{dateFormatter(createdAt)}</span>
          {showUpdate && (
            <>
              <span className="text-gray-300">•</span>
              <span className="italic">
                Atualizado em {dateFormatter(updatedAt)}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
