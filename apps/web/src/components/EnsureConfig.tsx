"use client";

import { useEffect, useState } from "react";
import { useGameStore } from "@/store/gameStore";
import { GAME_CONFIG } from "@/data/gameConfig";

export function EnsureConfig() {
  const config = useGameStore((s) => s.config);
  const setConfig = useGameStore((s) => s.setConfig);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (config) return;
    try {
      setConfig(GAME_CONFIG);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo cargar config");
    }
  }, [config, setConfig]);

  if (error) {
    return (
      <div className="mb-6 rounded-3xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
        {error}
      </div>
    );
  }

  return null;
}

