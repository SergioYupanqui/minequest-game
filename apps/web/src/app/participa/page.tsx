"use client";

import { useEffect, useMemo, useState } from "react";
import { EnsureConfig } from "@/components/EnsureConfig";
import { RequireUser } from "@/components/RequireUser";
import { Badge, Button, Card } from "@/components/ui";
import { CameraCapture } from "@/components/CameraCapture";
import { fetchFeedback, submitFeedback, absoluteUploadUrl, type FeedbackItem } from "@/lib/api";
import { useGameStore } from "@/store/gameStore";

export default function ParticipaPage() {
  const config = useGameStore((s) => s.config);
  const user = useGameStore((s) => s.user);

  const [topic, setTopic] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [idea, setIdea] = useState("");
  const [photo, setPhoto] = useState<Blob | null>(null);

  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  const topics = useMemo(() => {
    const missionTopics = (config?.missions ?? []).map((m) => `Obra social: ${m.name}`);
    return ["Operación minera: Demo (contenido + video mock)", ...missionTopics];
  }, [config?.missions]);

  useEffect(() => {
    if (!user) return;
    fetchFeedback(user.id)
      .then(setItems)
      .catch(() => setItems([]));
  }, [user]);

  useEffect(() => {
    if (!topic && topics.length) setTopic(topics[0]);
  }, [topic, topics]);

  async function onSubmit() {
    if (!user) return;
    setBusy(true);
    setError(null);
    setOk(null);
    try {
      const res = await submitFeedback({
        userId: user.id,
        topic,
        rating,
        comment,
        recommendation,
        idea,
        photoBlob: photo
      });
      setOk("¡Gracias! Tu participación fue registrada.");
      setItems((prev) => [res.item, ...prev]);
      setComment("");
      setRecommendation("");
      setIdea("");
      setPhoto(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo enviar");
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
          <Badge>Participación ciudadana (mock)</Badge>
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Califica, comenta y propone ideas</h2>
          <p className="text-sm font-semibold text-mine-ink/80">
            Este módulo simula el espacio participativo: calificar obras sociales, cargar fotos, compartir comentarios,
            recomendaciones y nuevas ideas.
          </p>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-extrabold">Tema</label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="game-select"
              >
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-extrabold">Calificación (1 a 5)</label>
              <input
                type="range"
                min={1}
                max={5}
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="accent-mine-sky"
              />
              <div className="hud-pill w-fit">★ {rating}/5</div>
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-extrabold">Comentario</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
                className="game-textarea"
                placeholder="¿Qué observaste? ¿Qué evidencia viste?"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-extrabold">Recomendación</label>
              <textarea
                value={recommendation}
                onChange={(e) => setRecommendation(e.target.value)}
                rows={3}
                className="game-textarea"
                placeholder="¿Qué mejorarías?"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-extrabold">Idea nueva</label>
              <textarea
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                rows={3}
                className="game-textarea"
                placeholder="Propón una obra/acción o contenido educativo"
              />
            </div>

            <CameraCapture label="Foto (opcional)" onChange={setPhoto} />

            {error ? (
              <div className="rounded-3xl border border-mine-coral/30 bg-mine-coral/10 p-4 text-sm font-semibold text-mine-ink">{error}</div>
            ) : null}
            {ok ? (
              <div className="rounded-3xl border border-mine-emerald/30 bg-mine-emerald/10 p-4 text-sm font-semibold text-mine-ink">{ok}</div>
            ) : null}

            <Button type="button" onClick={onSubmit} disabled={busy || comment.trim().length < 2}>
              {busy ? "Enviando..." : "Enviar participación"}
            </Button>
          </div>
        </Card>

        <Card>
          <div className="text-sm font-extrabold">Tus participaciones</div>
          <div className="mt-1 text-sm font-semibold text-mine-ink/80">Historial local del usuario (guardado en este dispositivo).</div>

          <div className="mt-4 grid gap-3">
            {items.length === 0 ? (
              <div className="rounded-3xl border border-mine-sand/60 bg-mine-parchment/40 p-4 text-sm font-semibold text-mine-ink/80">
                Aún no registras participaciones.
              </div>
            ) : (
              items.map((it) => (
                <div key={it.id} className="game-surface border border-mine-sand/60 bg-white/70 p-4">
                  <div className="text-xs font-extrabold text-mine-ink/60">★ {it.rating}/5</div>
                  <div className="mt-1 text-sm font-extrabold">{it.topic}</div>
                  <div className="mt-1 text-sm font-semibold text-mine-ink/80">{it.comment}</div>
                  {it.photoUrl ? (
                    <img
                      alt="Foto de evidencia"
                      src={absoluteUploadUrl(it.photoUrl)}
                      className="mt-3 aspect-video w-full rounded-2xl border border-mine-sand/60 object-cover ring-1 ring-white/30"
                    />
                  ) : null}
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

