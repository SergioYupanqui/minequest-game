"use client";

import { useMemo, useState } from "react";
import { CameraCapture } from "@/components/CameraCapture";
import { Button } from "@/components/ui";
import { validateMission } from "@/lib/api";
import { useGameStore, type MissionPlaceId } from "@/store/gameStore";
import { Modal } from "@/components/Modal";

const MISSION_IDS: MissionPlaceId[] = ["plaza", "colegio", "salud", "parque", "municipalidad"];
const MISSION_ID_SET = new Set<string>(MISSION_IDS);

export function MissionModal(props: {
  userId: string;
  mission: { id: MissionPlaceId; name: string; short: string; rewardPoints: number };
  onClose: () => void;
}) {
  const patchUser = useGameStore((s) => s.patchUser);
  const completedMissions = useGameStore((s) => s.user?.completedMissions ?? []);

  const [photo, setPhoto] = useState<Blob | null>(null);
  const [declared, setDeclared] = useState<MissionPlaceId>(props.mission.id);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string; confidence?: number } | null>(null);

  const isCompleted = useMemo(
    () => completedMissions.includes(props.mission.id),
    [completedMissions, props.mission.id]
  );

  async function onValidate() {
    setResult(null);
    if (!photo) return setResult({ ok: false, message: "Toma o sube una foto para validar la misión." });

    setBusy(true);
    try {
      const res = await validateMission({
        userId: props.userId,
        missionId: props.mission.id,
        declaredPlaceId: declared,
        photoBlob: photo
      });

      if (!res.success) {
        setResult({ ok: false, message: res.message, confidence: res.confidence });
        return;
      }

      patchUser({
        score: res.score,
        level: res.level,
        completedMissions: res.completedMissions.filter(
          (m): m is MissionPlaceId => typeof m === "string" && MISSION_ID_SET.has(m)
        )
      });
      setResult({ ok: true, message: res.message, confidence: res.confidence });
    } catch (e) {
      setResult({ ok: false, message: e instanceof Error ? e.message : "Error validando" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal
      open
      title={`Misión • ${props.mission.name}`}
      onClose={props.onClose}
    >
      <div className="grid gap-4">
        <div className="game-surface border border-mine-sand/60 bg-mine-parchment/35 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-sm font-extrabold text-mine-ink">Objetivo</div>
            <span className="hud-pill">+{props.mission.rewardPoints} pts</span>
          </div>
          <div className="mt-2 text-sm font-semibold text-mine-ink/80">{props.mission.short}</div>
          <div className="mt-2 text-xs font-semibold text-mine-ink/60">
            Recompensa: +{props.mission.rewardPoints} puntos
          </div>
        </div>

        {isCompleted ? (
          <div className="rounded-3xl border border-mine-emerald/30 bg-mine-emerald/10 p-4 text-sm text-mine-ink">
            Ya completaste esta misión. Puedes volver a verla, pero no suma puntos otra vez.
          </div>
        ) : null}

        <div className="game-surface border border-mine-sand/60 bg-mine-parchment/35 p-4">
          <div className="text-sm font-extrabold text-mine-ink">IA simulada (MVP)</div>
          <div className="mt-1 text-sm font-semibold text-mine-ink/80">
            Para simular reconocimiento de imagen, selecciona el lugar que la IA “detecta”.
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 sm:items-center">
            <label className="text-sm font-semibold text-mine-ink">Lugar detectado</label>
            <select
              value={declared}
              onChange={(e) => setDeclared(e.target.value as MissionPlaceId)}
              className="game-select"
            >
              <option value="plaza">Local Comunal (San Ildefonso de Llanqui)</option>
              <option value="salud">Agua y saneamiento (Huarmey)</option>
              <option value="colegio">Infraestructura educativa COAR (Cátac)</option>
              <option value="parque">Tramo vial Huántar – San Marcos – PE-14A</option>
              <option value="municipalidad">Educación inicial (Santa Rosa de Cajacay)</option>
            </select>
          </div>
        </div>

        <CameraCapture label="Foto para validar el lugar" onChange={setPhoto} />

        {result ? (
          <div
            className={
              "rounded-3xl border p-4 text-sm " +
              (result.ok
                ? "border-mine-emerald/30 bg-mine-emerald/10 text-mine-ink"
                : "border-mine-coral/30 bg-mine-coral/10 text-mine-ink")
            }
          >
            <div className="font-semibold">{result.message}</div>
            {typeof result.confidence === "number" ? (
              <div className="mt-1 text-xs opacity-80">Confianza (mock): {result.confidence}</div>
            ) : null}
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2">
          <Button type="button" onClick={onValidate} disabled={busy || isCompleted}>
            {busy ? "Validando..." : "Validar misión"}
          </Button>
          <Button type="button" variant="ghost" onClick={props.onClose}>
            Volver al mapa
          </Button>
        </div>
      </div>
    </Modal>
  );
}

