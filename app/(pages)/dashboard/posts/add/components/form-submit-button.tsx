import { Loader2Icon } from "lucide-react";

interface Props {
  isLoading: boolean;
}

export function FormSubmitButton({ isLoading }: Props) {
  return (
    <button
      type="submit"
      className="flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:bg-blue-400"
      disabled={isLoading}
    >
      {isLoading && <Loader2Icon size={16} className="animate-spin" />}
      {!isLoading && "Enviar"}
    </button>
  );
}
