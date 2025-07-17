import { CheckCircleIcon, InfoIcon } from "lucide-react";

export function WordFormInstructions() {
  return (
    <div className="rounded-lg border border-blue-200 bg-blue-50 p-6">
      <div className="mb-4 flex items-center gap-2">
        <InfoIcon className="h-5 w-5 text-blue-600" />
        <h3 className="text-lg font-medium text-blue-900">
          Instruções para Adicionar Palavras
        </h3>
      </div>

      <div className="grid gap-4 text-sm text-blue-800">
        <div className="flex items-start gap-3">
          <CheckCircleIcon size={16} className="flex-shrink-0 text-blue-600" />
          <div>
            <strong>Palavra:</strong> Digite a palavra exatamente como é falada
            em Angola
          </div>
        </div>

        <div className="flex items-start gap-3">
          <CheckCircleIcon size={16} className="flex-shrink-0 text-blue-600" />
          <div>
            <strong>Sílabas:</strong> Separe com hífens (ex: pa-la-vra)
          </div>
        </div>

        <div className="flex items-start gap-3">
          <CheckCircleIcon size={16} className="flex-shrink-0 text-blue-600" />
          <div>
            <strong>Significados:</strong> Adicione pelo menos um significado
            claro e preciso
          </div>
        </div>

        <div className="flex items-start gap-3">
          <CheckCircleIcon size={16} className="flex-shrink-0 text-blue-600" />
          <div>
            <strong>Classe Gramatical:</strong> Selecione a categoria apropriada
            (substantivo, verbo, etc.)
          </div>
        </div>

        <div className="flex items-start gap-3">
          <CheckCircleIcon size={16} className="flex-shrink-0 text-blue-600" />
          <div>
            <strong>Descrição:</strong> Adicione contexto cultural ou regional
            quando relevante
          </div>
        </div>

        <div className="flex items-start gap-3">
          <CheckCircleIcon size={16} className="flex-shrink-0 text-blue-600" />
          <div>
            <strong>Traduções:</strong> Inclua traduções em inglês para
            facilitar o entendimento
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-md bg-blue-100 p-3">
        <span className="text-sm font-medium text-blue-900">
          Lembre-se: O objetivo é preservar a riqueza linguística de Angola!
        </span>
      </div>
    </div>
  );
}
