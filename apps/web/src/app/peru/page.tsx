"use client";

import { useRouter } from "next/navigation";
import { EnsureConfig } from "@/components/EnsureConfig";
import { RequireUser } from "@/components/RequireUser";
import { PeruMap } from "@/components/PeruMap";
import { Badge, Button, Card } from "@/components/ui";
import { useGameStore } from "@/store/gameStore";

export default function PeruPage() {
  const router = useRouter();
  const config = useGameStore((s) => s.config);

  return (
    <div className="grid gap-6">
      <EnsureConfig />
      <RequireUser />

      <Card>
        <div className="grid gap-2">
          <Badge>Etapa 2 • Mapa del Perú</Badge>
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Explora el país</h2>
          <p className="text-sm font-semibold text-mine-ink/80">
            Selecciona un departamento en el mapa para empezar.
          </p>
          <div className="text-sm font-semibold text-mine-ink/80">
            O toca{" "}
            <button type="button" onClick={() => router.push("/ancash")} className="font-black underline">
              Perú
            </button>
            .
          </div>
        </div>
      </Card>

      <PeruMap onSelectAncash={() => router.push("/ancash")} />

      <Card>
        <div className="grid gap-3 sm:grid-cols-2 sm:items-end">
          <div className="grid gap-1">
            <div className="text-sm font-extrabold">Datos educativos</div>
            <div className="text-sm font-semibold text-mine-ink/80">
              <div>
                <span className="font-semibold">Canon minero:</span> {config?.ancash.canonMinero ?? "—"}
              </div>
              <div>
                <span className="font-semibold">Metal principal:</span> {config?.ancash.metalPrincipal ?? "—"}
              </div>
              <div>
                <span className="font-semibold">Año pico:</span> {config?.ancash.yearPeak ?? "—"}
              </div>
              <div>
                <span className="font-semibold">Empresa destacada:</span> {config?.ancash.empresaDestacada ?? "—"}
              </div>
            </div>
          </div>

          <div className="flex justify-start sm:justify-end">
            <Button type="button" onClick={() => router.push("/ancash")}>
              Ir a misiones
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

