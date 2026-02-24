"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { EnsureConfig } from "@/components/EnsureConfig";
import { Button, Card, Badge } from "@/components/ui";
import { registerUser } from "@/lib/api";
import { useGameStore, type MiningPerception, type Sex } from "@/store/gameStore";

export default function RegisterPage() {
  const router = useRouter();
  const config = useGameStore((s) => s.config);
  const setUser = useGameStore((s) => s.setUser);

  const [name, setName] = useState("");
  const [age, setAge] = useState<number>(14);
  const [sex, setSex] = useState<Sex>("Masculino");
  const [occupation, setOccupation] = useState("Estudiante");
  const [miningPerception, setMiningPerception] = useState<MiningPerception>("Neutral");
  const [region, setRegion] = useState("Perú");

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const regionOptions = useMemo(() => {
    const base = config?.regions ?? [];
    const withPeru = ["Perú", ...base];
    return Array.from(new Set(withPeru));
  }, [config?.regions]);
  const normalizedRegion = useMemo(() => region.trim() || "Perú", [region]);

  async function onSubmit() {
    setError(null);
    if (age === 0) return setError("No se permite edad 0. Ingresa una edad válida.");
    if (age < 5) return setError("La edad mínima para este juego es 5.");

    setBusy(true);
    try {
      const res = await registerUser({
        name,
        age,
        sex,
        occupation,
        miningPerception,
        region: normalizedRegion
      });
      setUser(res.user);
      router.push("/peru");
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
            <Badge>Etapa 1 • Registro</Badge>
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Crea tu perfil</h2>
          </div>
          <div className="hud-pill">
            <span className="text-[10px] font-black text-mine-ink/60">PASO</span>
            <span className="text-xs font-black">1/1</span>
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
              <label className="text-sm font-extrabold">Región</label>
              <select value={region} onChange={(e) => setRegion(e.target.value)} className="game-select">
                {regionOptions.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        <Card>
          <div className="grid gap-3">
            {error ? (
              <div className="rounded-2xl border border-mine-coral/30 bg-mine-coral/10 p-3 text-sm font-semibold text-mine-ink">
                {error}
              </div>
            ) : null}
            <Button type="button" onClick={onSubmit} disabled={busy || !name.trim()}>
              {busy ? "Creando perfil..." : "Continuar"}
            </Button>
            <div className="text-xs font-semibold text-mine-ink/60">
              El perfil se guarda en este dispositivo. El avatar se usa en modo local.
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

