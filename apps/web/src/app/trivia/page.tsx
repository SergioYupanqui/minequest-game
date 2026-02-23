"use client";

import { useMemo, useState } from "react";
import { EnsureConfig } from "@/components/EnsureConfig";
import { RequireUser } from "@/components/RequireUser";
import { Badge, Card, LinkButton } from "@/components/ui";
import { answerTrivia } from "@/lib/api";
import { useGameStore } from "@/store/gameStore";

export default function TriviaPage() {
  const config = useGameStore((s) => s.config);
  const user = useGameStore((s) => s.user);
  const patchUser = useGameStore((s) => s.patchUser);

  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<{ ok: boolean; message: string } | null>(null);

  const answeredSet = useMemo(() => new Set(user?.triviaAnswers.map((a) => a.questionId) ?? []), [user?.triviaAnswers]);
  const nextQuestion = useMemo(() => (config?.trivia ?? []).find((q) => !answeredSet.has(q.id)) ?? null, [config?.trivia, answeredSet]);
  const allDone = useMemo(() => (config?.trivia?.length ?? 0) > 0 && nextQuestion === null, [config?.trivia?.length, nextQuestion]);

  async function onAnswer(selectedIndex: number) {
    if (!user || !nextQuestion) return;
    setToast(null);
    setBusy(true);
    try {
      const res = await answerTrivia({ userId: user.id, questionId: nextQuestion.id, selectedIndex });
      patchUser({
        score: res.score,
        level: res.level,
        triviaAnswers: res.triviaAnswers
      });
      setToast({
        ok: res.isCorrect,
        message: res.isCorrect ? `¡Correcto! +${res.pointsAwarded} pts` : "Incorrecto. Sigue intentándolo en la siguiente."
      });
    } catch (e) {
      setToast({ ok: false, message: e instanceof Error ? e.message : "Error respondiendo" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-6">
      <EnsureConfig />
      <RequireUser />

      <Card>
        <div className="grid gap-2">
          <Badge>Etapa 4 • Nivel 2 (Trivia)</Badge>
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Demuestra lo aprendido</h2>
          <p className="text-sm font-semibold text-mine-ink/80">
            Cada respuesta correcta suma <span className="font-semibold">+50 pts</span>.
          </p>
        </div>
      </Card>

      {allDone ? (
        <Card>
          <div className="text-lg font-extrabold">¡Trivia completada!</div>
          <div className="mt-1 text-sm font-semibold text-mine-ink/80">Revisa tu resultado final.</div>
          <div className="mt-4">
            <LinkButton href="/results">Abrir cofre de resultados</LinkButton>
          </div>
        </Card>
      ) : nextQuestion ? (
        <Card>
          <div className="text-xs font-extrabold text-mine-ink/60">
            Progreso: {answeredSet.size} / {config?.trivia.length ?? 0}
          </div>
          <div className="mt-2 text-lg font-black">{nextQuestion.prompt}</div>

          <div className="mt-4 grid gap-2">
            {nextQuestion.options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                disabled={busy}
                onClick={() => onAnswer(idx)}
                className="game-surface flex w-full items-start gap-3 border border-mine-sand/60 bg-white/70 p-4 text-left shadow-[0_10px_28px_rgba(11,31,59,0.10)] ring-1 ring-white/35 transition hover:-translate-y-0.5 hover:bg-mine-parchment/50 active:translate-y-0 disabled:opacity-60"
              >
                <span className="hud-pill px-3 py-2">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-sm font-extrabold text-mine-ink">{opt}</span>
              </button>
            ))}
          </div>

          {toast ? (
            <div
              className={
                "mt-4 rounded-3xl border p-4 text-sm " +
                (toast.ok
                  ? "border-mine-emerald/30 bg-mine-emerald/10 text-mine-ink"
                  : "border-mine-coral/30 bg-mine-coral/10 text-mine-ink")
              }
            >
              <div className="font-semibold">{toast.message}</div>
            </div>
          ) : null}
        </Card>
      ) : null}
    </div>
  );
}

