"use client";

import { AncashMap } from "@/components/AncashMap";
import { EnsureConfig } from "@/components/EnsureConfig";
import { RequireUser } from "@/components/RequireUser";
import { Badge, Card } from "@/components/ui";
import { LinkButton } from "@/components/ui";
import { useGameStore } from "@/store/gameStore";

export default function AncashPage() {
  const config = useGameStore((s) => s.config);
  const user = useGameStore((s) => s.user);

  return (
    <div className="grid gap-6">
      <EnsureConfig />
      <RequireUser />

      <Card>
        <div className="grid gap-2">
          <Badge>Etapa 3 • Mapa de Áncash + misiones</Badge>
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Completa 5 misiones</h2>
          <p className="text-sm font-semibold text-mine-ink/80">
            Haz clic en un punto del mapa, toma una foto y valida el lugar (IA simulada). Cada misión suma{" "}
            <span className="font-semibold">+100 pts</span>.
          </p>
        </div>
      </Card>

      <AncashMap />

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-extrabold text-mine-ink/80">
            Progreso: <span className="font-extrabold">{user?.completedMissions.length ?? 0}</span> /{" "}
            {config?.missions.length ?? 5} misiones
          </div>
          <LinkButton href="/trivia">Ir a Nivel 2 (Trivia)</LinkButton>
        </div>
      </Card>
    </div>
  );
}

