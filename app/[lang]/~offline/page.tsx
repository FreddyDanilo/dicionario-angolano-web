"use client";

import { useEffect, useState } from "react";

export default function OfflinePage() {
  const [lang, setLang] = useState('pt');

  useEffect(() => {
    const pathLang = window.location.pathname.split('/')[1];
    if (pathLang === 'en') {
      setLang('en');
    }
  }, []);

  const isPt = lang === 'pt';

  return (
    <div className="flex h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-4xl font-bold text-gray-800">
        {isPt ? "Sem Internet" : "No Internet"}
      </h1>
      <p className="max-w-md text-gray-600">
        {isPt
          ? "Parece que você está offline. Verifique sua conexão e tente novamente."
          : "It seems you are offline. Please check your connection and try again."}
      </p>
      <button
        onClick={() => window.location.reload()}
        className="rounded-lg bg-[#821A21] px-6 py-2 text-white transition-colors hover:bg-[#CF2C37]"
      >
        {isPt ? "Tentar Novamente" : "Try Again"}
      </button>
    </div>
  );
}
