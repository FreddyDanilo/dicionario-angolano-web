"use client";

import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { useLanguage } from "@/app/context/language-context";
import { FileDown, Database, FileAudio } from "lucide-react";

export function ApiPageContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("api.title") }]} />

      <div className="grid gap-2">
        <h1 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">{t("api.h1")}</h1>
        <p>{t("api.intro")}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-2xl border border-gray-100 p-6">
          <div>
            <div className="mb-3 flex items-center gap-2 text-gray-700">
              <Database size={20} className="text-gray-600" />
              <h3 className="mb-3 text-xl font-semibold text-gray-800">{t("api.db_title")}</h3>
            </div>
            <p className="mb-6 text-sm text-gray-600">{t("api.db_desc")}</p>
          </div>
          <a
            href="/api/words/download"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-700"
          >
            <FileDown size={18} />
            {t("api.db_btn")}
          </a>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-gray-100 p-6">
          <div>
            <div className="mb-3 flex items-center gap-2 text-gray-700">
              <FileAudio size={20} className="text-gray-600" />
              <h3 className="mb-3 text-xl font-semibold text-gray-800">
                {t("api.audio_title")}
              </h3>
            </div>
            <p className="mb-6 text-sm text-gray-600">{t("api.audio_desc")}</p>
          </div>
          <a
            href="/audios.zip"
            download
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-700"
          >
            <FileDown size={18} />
            {t("api.audio_btn")}
          </a>
        </div>
      </div>

      <div className="grid gap-2">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">{t("api.structure_title")}</h2>

        <div className="overflow-hidden rounded-xl border border-[#191A21] bg-[#282a36]">
          <div className="flex items-center border-b border-[#191A21] bg-[#191A21]/50 px-4 py-2">
            <div className="flex space-x-1.5">
              <div className="h-3 w-3 rounded-full bg-[#ff5555]"></div>
              <div className="h-3 w-3 rounded-full bg-[#f1fa8c]"></div>
              <div className="h-3 w-3 rounded-full bg-[#50fa7b]"></div>
            </div>
          </div>
          <div className="p-4">
            <pre className="overflow-x-auto font-mono text-sm leading-relaxed text-[#f8f8f2]">
              {`{
  `}<span className="text-[#8be9fd]">"word"</span>{`: `}<span className="text-[#f1fa8c]">"mambo"</span>{`,
  `}<span className="text-[#8be9fd]">"syllables"</span>{`: `}<span className="text-[#f1fa8c]">"mam-bo"</span>{`,
  `}<span className="text-[#8be9fd]">"audio"</span>{`: `}<span className="text-[#f1fa8c]">"mambo.mp3"</span>{`,
  `}<span className="text-[#8be9fd]">"partOfSpeech"</span>{`: [`}<span className="text-[#f1fa8c]">"Substantivo"</span>{`],
  `}<span className="text-[#8be9fd]">"author"</span>{`: [`}<span className="text-[#f1fa8c]">"Freddy Danilo"</span>{`],
  `}<span className="text-[#8be9fd]">"meanings"</span>{`: [
    `}<span className="text-[#f1fa8c]">"coisa"</span>{`,
    `}<span className="text-[#f1fa8c]">"situação"</span>{`
  ],
  `}<span className="text-[#8be9fd]">"englishMeanings"</span>{`: [
    `}<span className="text-[#f1fa8c]">"thing"</span>{`,
    `}<span className="text-[#f1fa8c]">"situation"</span>{`
  ],
  `}<span className="text-[#8be9fd]">"synonyms"</span>{`: [`}<span className="text-[#f1fa8c]">"cena"</span>{`],
  `}<span className="text-[#8be9fd]">"antonyms"</span>{`: [],
  `}<span className="text-[#8be9fd]">"description"</span>{`: `}<span className="text-[#f1fa8c]">"Termo muito versátil usado para se referir a quase tudo."</span>{`,
  `}<span className="text-[#8be9fd]">"examples"</span>{`: [
    {
      `}<span className="text-[#8be9fd]">"angolan"</span>{`: `}<span className="text-[#f1fa8c]">"Aquele mambo bateu bué."</span>{`,
      `}<span className="text-[#8be9fd]">"portuguese"</span>{`: `}<span className="text-[#f1fa8c]">"Aquela coisa foi muito boa."</span>{`,
      `}<span className="text-[#8be9fd]">"english"</span>{`: `}<span className="text-[#f1fa8c]">"That thing was really good."</span>{`
    }
  ],
  `}<span className="text-[#8be9fd]">"isSensitive"</span>{`: `}<span className="text-[#ff79c6]">false</span>{`
}`}
            </pre>
          </div>
        </div>

        <div className="mt-8 grid gap-2">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-4">
              <h3 className="mb-3 text-xl font-semibold text-gray-800">
                {t("api.required_fields")}
              </h3>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-[#CF2C37]">word</code>
                  <span className="rounded-full bg-[#821A21]/10 px-2 py-0.5 text-[10px] font-medium text-[#CF2C37]">
                    String
                  </span>
                </div>
                <p className="text-sm text-gray-600">{t("api.fields.word")}</p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-[#CF2C37]">
                    syllables
                  </code>
                  <span className="rounded-full bg-[#821A21]/10 px-2 py-0.5 text-[10px] font-medium text-[#CF2C37]">
                    String
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {t("api.fields.syllables")}
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-[#CF2C37]">meanings</code>
                  <span className="rounded-full bg-[#821A21]/10 px-2 py-0.5 text-[10px] font-medium text-[#CF2C37]">
                    Array&lt;String&gt;
                  </span>
                </div>
                <p className="text-sm text-gray-600">{t("api.fields.meanings")}</p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-[#CF2C37]">
                    englishMeanings
                  </code>
                  <span className="rounded-full bg-[#821A21]/10 px-2 py-0.5 text-[10px] font-medium text-[#CF2C37]">
                    Array&lt;String&gt;
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {t("api.fields.englishMeanings")}
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-[#CF2C37]">
                    partOfSpeech
                  </code>
                  <span className="rounded-full bg-[#821A21]/10 px-2 py-0.5 text-[10px] font-medium text-[#CF2C37]">
                    Array&lt;String&gt;
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {t("api.fields.partOfSpeech")}
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-[#CF2C37]">
                    author
                  </code>
                  <span className="rounded-full bg-[#821A21]/10 px-2 py-0.5 text-[10px] font-medium text-[#CF2C37]">
                    Array&lt;String&gt;
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {t("api.fields.author")}
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-[#CF2C37]">synonyms</code>
                  <span className="rounded-full bg-[#821A21]/10 px-2 py-0.5 text-[10px] font-medium text-[#CF2C37]">
                    Array&lt;String&gt;
                  </span>
                </div>
                <p className="text-sm text-gray-600">{t("api.fields.synonyms")}</p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-[#CF2C37]">antonyms</code>
                  <span className="rounded-full bg-[#821A21]/10 px-2 py-0.5 text-[10px] font-medium text-[#CF2C37]">
                    Array&lt;String&gt;
                  </span>
                </div>
                <p className="text-sm text-gray-600">{t("api.fields.antonyms")}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="mb-3 text-xl font-semibold text-gray-800">
                {t("api.optional_fields")}
              </h3>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-[#CF2C37]">audio</code>
                  <span className="rounded-full bg-[#821A21]/10 px-2 py-0.5 text-[10px] font-medium text-[#CF2C37]">
                    String
                  </span>
                </div>
                <p className="text-sm text-gray-600">{t("api.fields.audio")}</p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-[#CF2C37]">
                    description
                  </code>
                  <span className="rounded-full bg-[#821A21]/10 px-2 py-0.5 text-[10px] font-medium text-[#CF2C37]">
                    String (Opcional)
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {t("api.fields.description")}
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-[#CF2C37]">
                    examples
                  </code>
                  <span className="rounded-full bg-[#821A21]/10 px-2 py-0.5 text-[10px] font-medium text-[#CF2C37]">
                    Array&lt;Example&gt;
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {t("api.fields.examples")}
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-[#CF2C37]">
                    isSensitive
                  </code>
                  <span className="rounded-full bg-[#821A21]/10 px-2 py-0.5 text-[10px] font-medium text-[#CF2C37]">
                    Boolean
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {t("api.fields.isSensitive")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
