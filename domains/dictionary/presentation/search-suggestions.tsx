"use client";

import { SearchIcon, Loader2 } from "lucide-react";

interface Props {
 suggestions: string[];
 isLoading: boolean;
 onSuggestionClick: (suggestion: string) => void;
 query: string;
}

export function SearchSuggestions({
 suggestions,
 isLoading,
 onSuggestionClick,
 query,
}: Props) {
 if (!isLoading && suggestions.length === 0) return null;

 return (
 <div className="absolute top-12 left-0 z-50 max-h-[400px] w-full overflow-hidden overflow-y-auto rounded-xl border border-gray-200 bg-white ">
 {isLoading && (
 <div className="flex items-center gap-2 p-4 text-sm text-gray-500">
 <Loader2 size={16} className="animate-spin" />
 <span>Buscando...</span>
 </div>
 )}

 {!isLoading &&
 suggestions.map((suggestion, index) => (
 <button
 key={index}
 onClick={() => onSuggestionClick(suggestion)}
 className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
 >
 <SearchIcon size={16} className="text-gray-400" />
 <span className="text-sm font-medium text-gray-700">
 {renderWithHighlight(suggestion, query)}
 </span>
 </button>
 ))}
 </div>
 );
}

function renderWithHighlight(text: string, highlight: string) {
 if (!highlight) return text;

 const parts = text.split(new RegExp(`(${highlight})`, "gi"));
 return (
 <span>
 {parts.map((part, i) =>
 part.toLowerCase() === highlight.toLowerCase() ? (
 <strong key={i} className="text-blue-600">
 {part}
 </strong>
 ) : (
 part
 ),
 )}
 </span>
 );
}
