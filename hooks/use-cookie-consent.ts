import { useEffect, useState } from "react";

export function useCookieConsent() {
  const [isCookieOpen, setIsCookieOpen] = useState(false);

  useEffect(() => {
    const cookiesAccepted = localStorage.getItem("cookiesAccepted");

    if (!cookiesAccepted) {
      setIsCookieOpen(true);
    }
  }, [isCookieOpen]);

  const handleAcceptCookieClick = () => {
    setIsCookieOpen(false);
    localStorage.setItem("cookiesAccepted", "true");
  };

  return { isCookieOpen, handleAcceptCookieClick };
}
