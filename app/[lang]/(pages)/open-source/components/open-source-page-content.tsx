"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { URL } from "@/shared/constants/urls";

export function OpenSourcePageContent() {
  const { language } = useLanguage();
  const isPt = language === "pt";

  const repos = [
    {
      name: "dicionario-angolano-web",
      url: URL.github_web,
      description: isPt ? "Site e painel em Next.js." : "Website and dashboard built with Next.js.",
    },
    {
      name: "dicionario-angolano-app",
      url: URL.github_app,
      description: isPt ? "App para iOS e Android em React Native (Expo)." : "iOS and Android app built with React Native (Expo).",
    },
  ];

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-6 p-4 pb-12">
      <Breadcrumbs items={[{ label: isPt ? "Código aberto" : "Open source" }]} />

      <div className="grid gap-2">
        <h1 className="text-4xl font-bold text-gray-900">{isPt ? "Código aberto" : "Open source"}</h1>
        <p className="text-gray-600">
          {isPt
            ? "O código do site e do app está disponível no GitHub."
            : "The source code for the website and the app is available on GitHub."}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {repos.map((repo) => (
          <div key={repo.name} className="grid gap-3 rounded-xl border border-gray-200 p-5">
            <div>
              <h2 className="font-mono text-lg font-semibold text-gray-900">{repo.name}</h2>
              <p className="text-sm text-gray-600">{repo.description}</p>
            </div>
            <code className="overflow-x-auto rounded-lg bg-gray-100 px-3 py-2 text-xs text-gray-800">
              git clone {repo.url}.git
            </code>
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-sm font-semibold text-gray-900 underline underline-offset-4 hover:text-[#CF2C37]"
            >
              {isPt ? "Ver no GitHub" : "View on GitHub"}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
