import { Card, Badge, LinkButton } from "@/components/ui";

export default function HomePage() {
  return (
    <div className="grid gap-6">
      <Card className="overflow-hidden p-8">
        <div className="grid gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Modo aventura • educación • participación</Badge>
            <span className="hud-pill border-brand-200/40 bg-brand-100/45 text-mine-brown">Recompensas (MVP)</span>
          </div>

          <div className="grid gap-3">
            <h1 className="text-balance text-3xl font-black tracking-tight sm:text-5xl">
              Explora el Perú, desbloquea Áncash y gana puntos aprendiendo.
            </h1>
            <p className="max-w-2xl text-pretty text-sm font-semibold text-mine-ink/80 sm:text-base">
              Crea tu avatar con IA, completa misiones en el mapa y responde trivia sobre canon minero e
              impacto social.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <LinkButton href="/register">Iniciar aventura</LinkButton>
            <LinkButton href="/peru" variant="ghost">
              Continuar
            </LinkButton>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <div className="text-xs font-black text-mine-ink/60">Sistema</div>
          <div className="mt-1 text-sm font-extrabold">Puntos + niveles</div>
          <div className="mt-1 text-sm font-semibold text-mine-ink/80">Gana puntos con misiones y trivia.</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs font-black text-mine-ink/60">Mapa</div>
          <div className="mt-1 text-sm font-extrabold">Exploración</div>
          <div className="mt-1 text-sm font-semibold text-mine-ink/80">Zoom, drag y regiones reales.</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs font-black text-mine-ink/60">Comunidad</div>
          <div className="mt-1 text-sm font-extrabold">Participa</div>
          <div className="mt-1 text-sm font-semibold text-mine-ink/80">Califica, comenta y propone ideas.</div>
        </Card>
      </div>
    </div>
  );
}

