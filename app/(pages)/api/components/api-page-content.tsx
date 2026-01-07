"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { FileDown, Database, FileAudio } from "lucide-react";

export function ApiPageContent() {
  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: "API" }]} />

      <div className="grid gap-2">
        <h1 className="text-2xl font-bold text-gray-700">
          API para Desenvolvedores
        </h1>
        <p>
          Acesse livremente nossos dados para criar suas próprias aplicações ou
          treinar IA. Disponibilizamos o banco de dados completo de palavras e
          pronúncias.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-2xl border border-gray-100 p-6">
          <div>
            <div className="mb-3 flex items-center gap-2 text-gray-700">
              <Database size={20} className="text-gray-600" />
              <h3 className="font-bold text-gray-700">Banco de Dados</h3>
            </div>
            <p className="mb-6 text-sm text-gray-600">
              JSON completo com todas as palavras.
            </p>
          </div>
          <a
            href="/api/words/download"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-700"
          >
            <FileDown size={18} />
            Baixar JSON
          </a>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-gray-100 p-6">
          <div>
            <div className="mb-3 flex items-center gap-2 text-gray-700">
              <FileAudio size={20} className="text-gray-600" />
              <h3 className="font-bold text-gray-700">Áudios</h3>
            </div>
            <p className="mb-6 text-sm text-gray-600">
              Arquivo ZIP com todas as pronúncias em formato MP3.
            </p>
          </div>
          <a
            href="/api/audios/download"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-100 px-4 py-3 text-sm font-semibold text-gray-700"
          >
            <FileDown size={18} />
            Baixar ZIP
          </a>
        </div>
      </div>

      <div className="grid gap-2">
        <h2 className="font-bold text-gray-700">Estrutura do Objeto</h2>

        <div className="overflow-hidden rounded-xl border border-gray-800 bg-gray-900">
          <div className="flex items-center border-b border-gray-800 bg-gray-800/50 px-4 py-2">
            <div className="flex space-x-1.5">
              <div className="h-3 w-3 rounded-full bg-red-500"></div>
              <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
              <div className="h-3 w-3 rounded-full bg-green-500"></div>
            </div>
          </div>
          <div className="p-4">
            <pre className="overflow-x-auto font-mono text-sm leading-relaxed text-gray-300">
              {`{
  "word": "banga",
  "syllables": "ban-ga",
  "audio": "banga.mp3",
  "part-of-speech": "Substantivo",
  "author": "Freddy Danilo",
  "means": [
    "orgulho",
    "vaidade"
  ],
  "english-meanings": [
    "pride",
    "vanity"
  ],
  "description": "Dependendo do contexto será fácil de idenficar se a pessoa se referiu a orgulho ou vaidade.",
  "examples": [
    {
      "withKey": "Minha irmã mais velha tem muita banga.",
      "withoutKey": "Minha irmã mais velha é muito vaidosa/orgulhosa.",
      "translation": "My older sister is very vain/proud."
    }
  ],
  "isSensitive": false
}`}
            </pre>
          </div>
        </div>

        <div className="mt-8 grid gap-2">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-md font-bold text-gray-700">
                Campos Obrigatórios
              </h3>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-blue-700">word</code>
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-medium text-blue-700">
                    String
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  A palavra, expressão ou gíria principal.
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-blue-700">
                    syllables
                  </code>
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-medium text-blue-700">
                    String
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  A separação silábica da palavra (ex: "ku-du-ro").
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-blue-700">means</code>
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-medium text-blue-700">
                    Array&lt;String&gt;
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Lista dos significados em português.
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-blue-700">
                    english-meanings
                  </code>
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-medium text-blue-700">
                    Array&lt;String&gt;
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Traduções ou significados aproximados em inglês.
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-blue-700">
                    part-of-speech
                  </code>
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-medium text-blue-700">
                    String
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Classe gramatical (Verbo, Substantivo, Adjetivo, etc.).
                </p>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-blue-700">
                    author
                  </code>
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-medium text-blue-700">
                    String
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Nome do autor que contribuiu com a palavra.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-md font-bold text-gray-700">
                Campos Opcionais
              </h3>

              <div className="rounded-lg border border-gray-200 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-gray-700">audio</code>
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600">
                    String
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Nome do arquivo MP3 na pasta de áudios. Pode estar vazio ou
                  ausente.
                </p>
              </div>

              <div className="rounded-lg border border-gray-200 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-gray-700">
                    description
                  </code>
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600">
                    String
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Contexto adicional, curiosidades ou origem histórica da
                  palavra.
                </p>
              </div>

              <div className="rounded-lg border border-gray-200 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-gray-700">
                    examples
                  </code>
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600">
                    Array&lt;Example&gt;
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Lista de objetos contendo frases de exemplo com a gíria e sua
                  "tradução" para português formal.
                </p>
              </div>

              <div className="rounded-lg border border-gray-200 p-4">
                <div className="mb-1 flex items-start justify-between">
                  <code className="text-sm font-bold text-gray-700">
                    isSensitive
                  </code>
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600">
                    Boolean
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Se verdadeiro, indica que a palavra pode conter linguagem
                  obscena ou adulta (+18).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
