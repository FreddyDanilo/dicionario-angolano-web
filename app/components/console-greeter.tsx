"use client";

import { useEffect } from "react";

export function ConsoleGreeter() {
  useEffect(() => {
    console.log(
      "%cBeijinhos cassule lindo, qualquer falhar que encontrar, não maia nos avisa",
      "color: yellow; font-size: 16px; font-weight: bold;",
    );
  }, []);

  return null;
}
