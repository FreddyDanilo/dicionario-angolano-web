"use client";

import { sharePage } from "@/shared/helpers/share-page";
import { trackEvent } from "@/shared/helpers/analytics";
import { Mail } from "lucide-react";
import { useLanguage } from "@/app/context/language-context";

type ShareProps = { title: string };

const WhatsAppIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

const TwitterXIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const FacebookIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 10v4h3v7h4v-7h3l1-4h-4V8a1 1 0 0 1 1-1h3V3h-3a5 5 0 0 0-5 5v2H7" />
  </svg>
);

const TelegramIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 10l-4 4l6 6l4-16l-18 7l4 2l2 6l3-4" />
  </svg>
);

const shareButtons = [
  {
    platform: "whatsapp",
    icon: WhatsAppIcon,
  },
  {
    platform: "twitter",
    icon: TwitterXIcon,
  },
  {
    platform: "email",
    icon: <Mail size={18} strokeWidth={2} />,
  },
  {
    platform: "facebook",
    icon: FacebookIcon,
  },
  {
    platform: "telegram",
    icon: TelegramIcon,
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
            onClick={() => {
              trackEvent("share", {
                content_type: "word",
                item_id: title,
                method: button.platform,
              });
              sharePage(button.platform, title);
            }}
            aria-label={`Partilhar no ${button.platform}`}
          >
            {button.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
