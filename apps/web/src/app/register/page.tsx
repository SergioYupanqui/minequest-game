"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CameraCapture } from "@/components/CameraCapture";
import { EnsureConfig } from "@/components/EnsureConfig";
import { Button, Card, Badge } from "@/components/ui";
import { generateAvatarWithOpenAI, registerUser } from "@/lib/api";
import { useGameStore, type MiningPerception, type Sex } from "@/store/gameStore";

function normalizeRegion(input: string) {
  return input
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

async function compressPhotoForAvatar(input: Blob, opts?: { maxDimPx?: number; quality?: number }) {
  const maxDimPx = opts?.maxDimPx ?? 768;
  const quality = opts?.quality ?? 0.78;

  // If it's already small, keep it.
  if (input.size <= 900_000) return input;

  const bmp = await createImageBitmap(input);
  try {
    const scale = Math.min(1, maxDimPx / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * scale));
    const h = Math.max(1, Math.round(bmp.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return input;
    ctx.drawImage(bmp, 0, 0, w, h);

    const out = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("No se pudo comprimir la imagen."))),
        "image/jpeg",
        quality
      );
    });
    return out;
  } finally {
    bmp.close();
  }
}

export default function RegisterPage() {
  const router = useRouter();
  const config = useGameStore((s) => s.config);
  const setUser = useGameStore((s) => s.setUser);
  const patchUser = useGameStore((s) => s.patchUser);
  const setAvatarGen = useGameStore((s) => s.setAvatarGen);

  const [name, setName] = useState("");
  const [age, setAge] = useState<number>(14);
  const [sex, setSex] = useState<Sex>("Masculino");
  const [occupation, setOccupation] = useState("Estudiante");
  const [miningPerception, setMiningPerception] = useState<MiningPerception>("Neutral");
  const [region, setRegion] = useState("Áncash");
  const [photo, setPhoto] = useState<Blob | null>(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isAncash = useMemo(() => normalizeRegion(region) === "ancash", [region]);

  async function onSubmit() {
    setError(null);
    if (!photo) return setError("Toma o sube una foto para crear tu avatar.");
    if (age === 0) return setError("No se permite edad 0. Ingresa una edad válida.");
    if (age < 5) return setError("La edad mínima para este juego es 5.");
    if (!isAncash) return setError("Actualmente el juego está disponible solo para la región Ancash.");

    setBusy(true);
    try {
      const res = await registerUser({
        name,
        age,
        sex,
        occupation,
        miningPerception,
        region,
        photoBlob: photo
      });
      setUser(res.user);
      router.push("/peru");

      // Generate the OpenAI avatar in the background; don't block gameplay.
      void (async () => {
        setAvatarGen({ status: "generating" });
        try {
          const optimized = await compressPhotoForAvatar(photo);
          // Vercel Functions have strict payload limits; keep it comfortably under ~4MB.
          if (optimized.size > 3_800_000) {
            throw new Error("La foto es muy pesada. Usa una imagen más ligera o con menor resolución.");
          }
          const out = await generateAvatarWithOpenAI({ photoBlob: optimized, name });
          patchUser({ avatarImageUrl: out.avatarImageUrl });
          setAvatarGen({ status: "ready", avatarImageUrl: out.avatarImageUrl });
        } catch (e) {
          setAvatarGen({ status: "error", message: e instanceof Error ? e.message : "No se pudo generar el avatar." });
        }
      })();
    } catch (e) {
      setError(e instanceof Error ? e.message : "No se pudo registrar");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-6">
      <EnsureConfig />

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="grid gap-1">
            <Badge>Etapa 1 • Registro + Avatar IA (mock)</Badge>
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Crea tu perfil</h2>
            <p className="text-sm font-semibold text-mine-ink/80">
              Para el MVP solo está habilitada la región <span className="font-semibold">Ancash</span>.
            </p>
          </div>
          <div className="hud-pill">
            <span className="text-[10px] font-black text-mine-ink/60">PASO</span>
            <span className="text-xs font-black">1/2</span>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="grid gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="hud-pill border-brand-200/40 bg-brand-100/45 text-mine-brown">Datos del jugador</span>
              <span className="text-xs font-extrabold text-mine-ink/60">Completa para desbloquear el mapa</span>
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-extrabold">Nombre</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="game-input"
                placeholder="Tu nombre"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-extrabold">Edad</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="game-input"
                min={0}
                max={120}
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-extrabold">Sexo</label>
              <select
                value={sex}
                onChange={(e) => setSex(e.target.value as Sex)}
                className="game-select"
              >
                <option>Masculino</option>
                <option>Femenino</option>
                <option>Otro</option>
              </select>
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-extrabold">Ocupación</label>
              <input
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="game-input"
                placeholder="Estudiante, docente, etc."
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-extrabold">Percepción sobre minería</label>
              <select
                value={miningPerception}
                onChange={(e) => setMiningPerception(e.target.value as MiningPerception)}
                className="game-select"
              >
                <option>Positiva</option>
                <option>Neutral</option>
                <option>Negativa</option>
                <option>No sé</option>
              </select>
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-extrabold">Región del Perú</label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="game-select"
              >
                {(config?.regions ?? ["Áncash"]).map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              {!isAncash ? (
                <div className="rounded-2xl border border-mine-amber/30 bg-mine-amber/10 p-3 text-sm font-semibold text-mine-ink">
                  Actualmente el juego está disponible solo para la región Ancash.
                </div>
              ) : null}
            </div>
          </div>
        </Card>

        <div className="grid gap-6">
          <Card className="p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="grid gap-1">
                <div className="text-xs font-black text-mine-ink/60">PASO 2</div>
                <div className="text-sm font-extrabold">Crea tu avatar</div>
              </div>
              <span className="hud-pill">IA</span>
            </div>
            <div className="mt-3">
              <CameraCapture label="Foto para crear tu avatar" onChange={setPhoto} />
            </div>
          </Card>

          <Card>
            <div className="grid gap-3">
              {error ? (
                <div className="rounded-2xl border border-mine-coral/30 bg-mine-coral/10 p-3 text-sm font-semibold text-mine-ink">{error}</div>
              ) : null}
              <Button type="button" onClick={onSubmit} disabled={busy || !name.trim()}>
                {busy ? "Creando perfil..." : "Continuar"}
              </Button>
              <div className="text-xs font-semibold text-mine-ink/60">
                El perfil se guarda en este dispositivo (MVP). El avatar se genera al instante y puedes cambiarlo luego.
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

