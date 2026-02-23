import { Card, LinkButton } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="grid gap-6">
      <Card className="p-8">
        <div className="grid gap-3">
          <div className="hud-pill w-fit border-mine-coral/30 bg-mine-coral/10">404</div>
          <div className="text-2xl font-black tracking-tight sm:text-3xl">Ups… esta pantalla no existe</div>
          <div className="text-sm font-semibold text-mine-ink/80">
            Vuelve al mapa o reinicia tu aventura.
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <LinkButton href="/peru">Ir al mapa</LinkButton>
            <LinkButton href="/" variant="ghost">
              Volver al inicio
            </LinkButton>
          </div>
        </div>
      </Card>
    </div>
  );
}

