"use client";

import { useEffect, useState } from "react";
import { saveLocation } from "@/actions/save-location";
import { motion } from "framer-motion";
import { MapPin, Lock, Unlock, Loader2 } from "lucide-react";

export default function FoundPage() {
  const [status, setStatus] = useState<
    "idle" | "requesting" | "saved" | "denied"
  >("idle");
  const [contentVisible, setContentVisible] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && "geolocation" in navigator) {
      setStatus("requesting");
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            await saveLocation(
              position.coords.latitude,
              position.coords.longitude,
            );
            setStatus("saved");
            setTimeout(() => setContentVisible(true), 1500); // Dramatic pause
          } catch (error) {
            console.error("Failed to save location", error);
            // Show content anyway on error? or maybe just stick to the plan:
            // "permissions allow -> send to firebase -> show content"
            // If save fails but we got location, we should probably still show content.
            setStatus("saved");
            setContentVisible(true);
          }
        },
        (error) => {
          console.warn("Geolocation denied or error:", error);
          setStatus("denied");
        },
      );
    } else {
      setStatus("denied");
    }
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-4 text-white">
      <div className="w-full max-w-md text-center">
        {!contentVisible ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-slate-700 bg-slate-800 shadow-2xl">
              {status === "requesting" && (
                <Loader2 className="h-10 w-10 animate-spin text-blue-400" />
              )}
              {status === "denied" && (
                <Lock className="h-10 w-10 text-red-400" />
              )}
              {status === "saved" && (
                <Unlock className="h-10 w-10 text-green-400" />
              )}
            </div>

            <h1 className="text-2xl font-bold">
              {status === "requesting" && "Verificando acesso..."}
              {status === "denied" && "Acesso Restrito"}
              {status === "saved" && "Acesso Liberado!"}
            </h1>

            <p className="text-slate-400">
              {status === "requesting" &&
                "Precisamos confirmar sua localização para liberar este conteúdo exclusivo."}
              {status === "denied" &&
                "Você precisa permitir o acesso à localização para ver o segredo."}
              {status === "saved" && "Preparando revelação..."}
            </p>

            {status === "denied" && (
              <button
                onClick={() => window.location.reload()}
                className="rounded-lg bg-slate-700 px-6 py-2 text-sm font-medium transition-colors hover:bg-slate-600"
              >
                Tentar Novamente
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-yellow-500/20 blur-3xl" />
              <MapPin className="relative mx-auto h-24 w-24 text-yellow-500 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]" />
            </div>

            <div className="space-y-4">
              <h2 className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-4xl font-black text-transparent">
                TESOURO ENCONTRADO
              </h2>
              <div className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-6 backdrop-blur-sm">
                <p className="text-lg leading-relaxed font-medium text-slate-300">
                  "A palavra secreta dos Angolanos é{" "}
                  <span className="font-bold text-yellow-400">'Mambo'</span>.
                  Ela serve para tudo, é o camaleão do nosso vocabulário."
                </p>
              </div>
              <p className="text-sm text-slate-500">
                Coordenadas registradas com sucesso no sistema.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
