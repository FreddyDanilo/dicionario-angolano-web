import { ArrowDownIcon } from "lucide-react";

export function DownloadAnimatedIcon() {
  return (
    <div className="relative">
      <ArrowDownIcon size={16} className="animate-bounce" />
      <div className="absolute bottom-0 ml-[2px] h-[1px] w-3 rounded-md bg-black" />
    </div>
  );
}
