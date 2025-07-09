import { LoaderCircleIcon } from "lucide-react";

interface LoadingSpinnerProps {
  size?: number;
  className?: string;
}

export function LoadingSpinner({
  size = 20,
  className = "",
}: LoadingSpinnerProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <LoaderCircleIcon size={size} className="animate-spin text-gray-600" />
    </div>
  );
}

export function PageLoading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="text-center">
        <LoadingSpinner size={32} className="mb-4" />
        <p className="text-gray-600">Carregando...</p>
      </div>
    </div>
  );
}

export function ContentLoading() {
  return (
    <div className="animate-pulse">
      <div className="grid gap-4">
        <div className="h-4 rounded bg-gray-200"></div>
        <div className="h-4 w-4/5 rounded bg-gray-200"></div>
        <div className="h-4 w-3/5 rounded bg-gray-200"></div>
      </div>
    </div>
  );
}
