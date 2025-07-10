import { BookOpenIcon } from "lucide-react";

interface Props {
  pos: string;
}

export function WordPartOfSpeech({ pos }: Props) {
  const getClassDescription = (partOfSpeech: string) => {
    const descriptions: { [key: string]: string } = {
      substantivo:
        "Palavra que nomeia seres, objetos, lugares, sentimentos, etc.",
      adjetivo: "Palavra que caracteriza ou qualifica o substantivo",
      verbo: "Palavra que exprime ação, estado ou fenômeno",
      advérbio: "Palavra que modifica o verbo, adjetivo ou outro advérbio",
      preposição: "Palavra que estabelece relação entre termos",
      conjunção: "Palavra que liga orações ou termos",
      pronome: "Palavra que substitui ou acompanha o substantivo",
      numeral: "Palavra que expressa quantidade, ordem ou posição",
      artigo: "Palavra que acompanha o substantivo determinando-o",
      interjeição: "Palavra que expressa emoção, sentimento ou apelo",
      "expressão idiomática":
        "Conjunto de palavras cujo significado não pode ser deduzido do significado literal",
    };

    return (
      descriptions[partOfSpeech.toLowerCase()] || "Classe gramatical da palavra"
    );
  };

  return (
    <div className="rounded-md border border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-4">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-gray-700">
        <BookOpenIcon size={18} className="text-blue-600" />
        Classe Gramatical
      </h2>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800 capitalize">
            {pos}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-gray-600">
          {getClassDescription(pos)}
        </p>
      </div>
    </div>
  );
}
