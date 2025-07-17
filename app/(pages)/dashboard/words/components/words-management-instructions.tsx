"use client";

import { InfoIcon } from "lucide-react";
import { useState } from "react";

export function WordsManagementInstructions() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
      <div className="flex items-start gap-3">
        <InfoIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-600" />
        <div className="flex-1">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-sm font-medium text-blue-900 hover:text-blue-700 focus:outline-none"
          >
            Como gerenciar palavras {isExpanded ? "−" : "+"}
          </button>

          {isExpanded && (
            <div className="mt-2 space-y-2 text-sm text-blue-800">
              <div>
                <p className="font-medium">Funcionalidades disponíveis:</p>
                <ul className="mt-1 ml-4 list-disc space-y-1">
                  <li>
                    <strong>Buscar:</strong> Use a barra de pesquisa para
                    encontrar palavras por nome, autor, classe gramatical ou
                    significado
                  </li>
                  <li>
                    <strong>Ordenar:</strong> Clique nos cabeçalhos da tabela
                    para ordenar por palavra, classe, significados ou autor
                  </li>
                  <li>
                    <strong>Visualizar:</strong> Clique no ícone 👁️ para ver a
                    palavra no dicionário público
                  </li>
                  <li>
                    <strong>Editar:</strong> Clique no ícone ✏️ para editar
                    todos os dados da palavra
                  </li>
                  <li>
                    <strong>Remover:</strong> Clique no ícone 🗑️ para deletar
                    permanentemente uma palavra
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-medium">Estatísticas:</p>
                <ul className="mt-1 ml-4 list-disc space-y-1">
                  <li>Total de palavras cadastradas no dicionário</li>
                  <li>Quantas palavras possuem áudio disponível</li>
                  <li>Número de autores únicos que contribuíram</li>
                  <li>
                    Total de significados cadastrados em todas as palavras
                  </li>
                </ul>
              </div>

              <div className="border-t border-blue-200 pt-2">
                <p className="text-xs text-blue-600">
                  💡 Dica: Use filtros específicos para encontrar palavras
                  rapidamente. A paginação permite navegar por grandes
                  quantidades de dados eficientemente.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
