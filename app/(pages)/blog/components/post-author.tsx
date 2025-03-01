import { dateFormatter } from "@/helpers/date-formatter";
import { ClockIcon, UserCircleIcon } from "lucide-react";

interface Props {
  author: string;
  createdAt: Date;
}

export function PostAuthor({ author, createdAt }: Props) {
  return (
    <div className="flex items-center gap-2">
      <p className="flex items-center gap-1 text-sm font-semibold">
        <UserCircleIcon size={16} /> {author}
      </p>

      <p className="flex items-center gap-1 text-sm font-semibold">
        <ClockIcon size={16} />
        {dateFormatter(createdAt)}
      </p>
    </div>
  );
}
