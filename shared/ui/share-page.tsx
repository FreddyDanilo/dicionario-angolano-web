"use client";

import { sharePage } from "@/shared/helpers/share-page";
import { Mail } from "lucide-react";
import { RiTwitterXLine } from "react-icons/ri";

import { AiOutlineWhatsApp } from "react-icons/ai";
import { LiaTelegram } from "react-icons/lia";
import { TbBrandFacebook } from "react-icons/tb";
import { useLanguage } from "@/app/context/language-context";

type ShareProps = { title: string };

const shareButtons = [
  {
    platform: "whatsapp",
    icon: <AiOutlineWhatsApp size={18} strokeWidth={2} />,
  },
  {
    platform: "twitter",
    icon: <RiTwitterXLine size={18} />,
  },
  {
    platform: "email",
    icon: <Mail size={18} strokeWidth={2} />,
  },
  {
    platform: "facebook",
    icon: <TbBrandFacebook size={18} strokeWidth={2} />,
  },
  {
    platform: "telegram",
    icon: <LiaTelegram size={18} />,
  },
];

export function SharePage({ title }: ShareProps) {
  const { t } = useLanguage();

  return (
    <div className="grid gap-2">
      <p className="text-sm font-semibold text-gray-700">
        {t("word.share.title")}
      </p>

      <div className="flex gap-2">
        {shareButtons.map((button) => (
          <button
            key={button.platform}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-transparent bg-gray-100 text-gray-700 transition-all hover:border-gray-300"
            onClick={() => sharePage(button.platform, title)}
            aria-label={`Partilhar no ${button.platform}`}
          >
            {button.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
