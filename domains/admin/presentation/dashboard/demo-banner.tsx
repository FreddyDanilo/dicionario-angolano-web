"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { FlaskConical, RotateCcw } from "lucide-react";
import { resetDemoData } from "@/domains/users/actions/demo.actions";

export function DemoBanner() {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const handleReset = () => {
    startTransition(async () => {
      await resetDemoData();
      router.refresh();
    });
  };

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
      <div className="flex items-center gap-2">
        <FlaskConical className="h-4 w-4 shrink-0 text-amber-600" />
        <span>
          <strong>Modo Demo Local:</strong> dados simulados armazenados localmente em{" "}
          <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">
            .demo-data.json
          </code>{" "}
          (sem conexão com Firebase).
        </span>
      </div>
      <button
        type="button"
        onClick={handleReset}
        disabled={pending}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-xs font-medium text-amber-900 transition hover:bg-amber-100 disabled:opacity-50"
      >
        <RotateCcw className={`h-3.5 w-3.5 ${pending ? "animate-spin" : ""}`} />
        {pending ? "A repor..." : "Repor dados demo"}
      </button>
    </div>
  );
}
