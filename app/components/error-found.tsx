import { ROUTES } from "@/constants/urls";
import Link from "next/link";
import React from "react";

export function ErrorFound() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-4 w-4 items-center justify-center rounded-full bg-yellow-100">
        <div className="h-[6px] w-[6px] rounded-full bg-yellow-400" />
      </div>

      <p>
        Encontrou algum erro?{" "}
        <Link className="font-bold hover:underline" href={ROUTES.contact}>
          Avise-nos
        </Link>
      </p>
    </div>
  );
}
