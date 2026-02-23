"use client";

import { EnsureConfig } from "@/components/EnsureConfig";
import { RequireUser } from "@/components/RequireUser";
import { Badge, Card, LinkButton } from "@/components/ui";
import { useGameStore } from "@/store/gameStore";

export default function ResultsPage() {
  const config = useGameStore((s) => s.config);
  const user = useGameStore((s) => s.user);

  const totalMissions = config?.missions.length ?? 5;
  const totalQuestions = config?.trivia.length ?? 4;
  const correct = user?.triviaAnswers.filter((a) => a.isCorrect).length ?? 0;

  return (
    <div className="grid gap-6">
      <EnsureConfig />
      <RequireUser />

      <Card>
        <div className="grid gap-2">
          <Badge>Resultados • MVP</Badge>
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Tu progreso</h2>
          <p className="text-sm font-semibold text-mine-ink/80">
            Gracias por participar. Este MVP muestra el flujo completo (registro → misiones → trivia → puntaje final).
          </p>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <div className="text-xs font-extrabold text-mine-ink/60">Puntaje</div>
          <div className="mt-1 text-4xl font-black">{user?.score ?? 0}</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs font-extrabold text-mine-ink/60">Misiones</div>
          <div className="mt-1 text-4xl font-black">
            {user?.completedMissions.length ?? 0}/{totalMissions}
          </div>
        </Card>
        <Card className="p-5">
          <div className="text-xs font-extrabold text-mine-ink/60">Trivia</div>
          <div className="mt-1 text-4xl font-black">
            {correct}/{totalQuestions}
          </div>
        </Card>
      </div>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-semibold text-mine-ink/80">
            Siguiente paso: integrar recompensas reales (recargas, etc.), moderación de contenido y analítica.
          </div>
          <LinkButton href="/peru">Volver al mapa</LinkButton>
        </div>
      </Card>
    </div>
  );
}

