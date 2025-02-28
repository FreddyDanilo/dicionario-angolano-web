"use client";

import { sharePage } from "@/helpers/share-page";
import { Mail } from "lucide-react";
import { RiTwitterXLine } from "react-icons/ri";

import { AiOutlineWhatsApp } from "react-icons/ai";
import { LiaTelegram } from "react-icons/lia";
import { TbBrandFacebook } from "react-icons/tb";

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
  return (
    <div className="grid gap-2">
      <p className="text-sm font-semibold text-gray-700">Compartilhe</p>

      <div className="flex gap-2">
        {shareButtons.map((button) => (
          <div
            key={button.platform}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-transparent bg-gray-100 text-gray-700 transition-all hover:border-gray-300"
            onClick={() => sharePage(button.platform, title)}
          >
            {button.icon}
          </div>
        ))}
      </div>
    </div>
  );
}
