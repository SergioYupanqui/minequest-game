"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";

export function PeruMap(props: { onSelectAncash: () => void }) {
  const [showTip, setShowTip] = useState(true);
  const ancash = useGameStore((s) => s.config?.ancash);

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    baseX: number;
    baseY: number;
  } | null>(null);

  const [svgViewBox, setSvgViewBox] = useState("0 0 1000 1000");
  const [regions, setRegions] = useState<Array<{ id: string; name: string; d: string }>>([]);
  const [hovered, setHovered] = useState<{ id: string; name: string } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/maps/peru-admin1");
        if (!res.ok) throw new Error(`Mapa no disponible (${res.status})`);
        const svgText = await res.text();
        const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
        const root = doc.querySelector("svg");
        const vb = root?.getAttribute("viewBox") ?? root?.getAttribute("viewbox") ?? "0 0 1000 1000";
        const paths = Array.from(doc.querySelectorAll("path[id^='PE'], path[id^='pe']"));
        const parsed = paths
          .map((p) => ({
            id: p.getAttribute("id") ?? "",
            name: p.getAttribute("name") ?? p.getAttribute("id") ?? "Región",
            d: p.getAttribute("d") ?? ""
          }))
          .filter((p) => p.id && p.d)
          .sort((a, b) => a.name.localeCompare(b.name, "es"));

        if (cancelled) return;
        setSvgViewBox(vb);
        setRegions(parsed);
      } catch (e) {
        if (cancelled) return;
        setNotice(e instanceof Error ? e.message : "No se pudo cargar el mapa.");
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const viewNums = useMemo(() => {
    const parts = svgViewBox.split(/[,\s]+/).filter(Boolean).map(Number);
    const [x = 0, y = 0, width = 1000, height = 1000] = parts;
    return { x, y, width, height };
  }, [svgViewBox]);

  function clampScale(next: number) {
    return Math.min(3, Math.max(1, Number(next.toFixed(2))));
  }

  function zoomBy(factor: number, anchor?: { clientX: number; clientY: number }) {
    const nextScale = clampScale(scale * factor);
    if (!wrapRef.current || nextScale === scale) {
      setScale(nextScale);
      return;
    }

    const rect = wrapRef.current.getBoundingClientRect();
    const ax = (anchor?.clientX ?? rect.left + rect.width / 2) - rect.left;
    const ay = (anchor?.clientY ?? rect.top + rect.height / 2) - rect.top;

    const viewX = (ax / rect.width) * viewNums.width;
    const viewY = (ay / rect.height) * viewNums.height;

    const k = nextScale / scale;
    setOffset((o) => ({
      x: (o.x - viewX) * k + viewX,
      y: (o.y - viewY) * k + viewY
    }));
    setScale(nextScale);
  }

  function resetView() {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }

  const ancashId = "PEANC";
  const ancashPathD = useMemo(
    () => regions.find((r) => r.id.toUpperCase() === ancashId)?.d ?? "",
    [regions]
  );

  return (
    <div className="relative overflow-hidden rounded-3xl border border-mine-sand/60 bg-white/70 p-4 shadow-card backdrop-blur">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="text-sm font-extrabold text-mine-ink">Mapa del Perú (departamentos)</div>
        <button
          onClick={() => setShowTip((s) => !s)}
          className="text-xs font-semibold text-mine-ink/70 hover:text-mine-ink"
        >
          {showTip ? "Ocultar info" : "Mostrar info"}
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-[1fr_260px]">
        <div className="relative">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-semibold text-mine-ink/70">
              {hovered ? `Hover: ${hovered.name}` : "Pasa el mouse por una región"}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => zoomBy(1 / 1.15)}
                className="rounded-2xl border border-mine-sand/60 bg-white/70 px-3 py-2 text-xs font-semibold text-mine-ink hover:bg-mine-parchment/60"
              >
                −
              </button>
              <button
                onClick={() => zoomBy(1.15)}
                className="rounded-2xl border border-mine-sand/60 bg-white/70 px-3 py-2 text-xs font-semibold text-mine-ink hover:bg-mine-parchment/60"
              >
                +
              </button>
              <button
                onClick={resetView}
                className="rounded-2xl border border-mine-sand/60 bg-white/70 px-3 py-2 text-xs font-semibold text-mine-ink hover:bg-mine-parchment/60"
              >
                Reset
              </button>
            </div>
          </div>

          <div
            ref={wrapRef}
            className="relative h-[460px] overflow-hidden overscroll-contain rounded-3xl border border-mine-sand/60 bg-gradient-to-br from-mine-parchment via-white to-brand-100"
            style={{ touchAction: "none" }}
            onWheel={(e) => {
              e.preventDefault();
              const factor = e.deltaY > 0 ? 1 / 1.08 : 1.08;
              zoomBy(factor, { clientX: e.clientX, clientY: e.clientY });
            }}
            onPointerDown={(e) => {
              const t = e.target as Element | null;
              // Don't start a pan gesture when the user is trying to click a region.
              if (t?.closest?.("[data-interactive='region']")) return;
              (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
              dragRef.current = {
                pointerId: e.pointerId,
                startX: e.clientX,
                startY: e.clientY,
                baseX: offset.x,
                baseY: offset.y
              };
            }}
            onPointerMove={(e) => {
              const d = dragRef.current;
              const el = wrapRef.current;
              if (!d || !el || d.pointerId !== e.pointerId) return;
              const rect = el.getBoundingClientRect();
              const dx = ((e.clientX - d.startX) / rect.width) * viewNums.width;
              const dy = ((e.clientY - d.startY) / rect.height) * viewNums.height;
              setOffset({ x: d.baseX - dx / scale, y: d.baseY - dy / scale });
            }}
            onPointerUp={(e) => {
              const d = dragRef.current;
              if (d && d.pointerId === e.pointerId) dragRef.current = null;
            }}
          >
            {regions.length === 0 ? (
              <div className="absolute inset-0 grid place-items-center px-6 text-center text-sm font-semibold text-mine-ink/70">
                {notice ?? "Cargando mapa real…"}
              </div>
            ) : null}

            <svg viewBox={svgViewBox} className="absolute inset-0 h-full w-full">
              <defs>
                <filter id="deptShadow" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="rgba(11,31,59,0.20)" />
                </filter>
              </defs>

              <g transform={`translate(${offset.x} ${offset.y}) scale(${scale})`}>
                {regions.map((r) => {
                  const isAncash = r.id.toUpperCase() === ancashId;
                  const isHot = hovered?.id === r.id;
                  const baseFill = isAncash ? "#D4AF37" : "rgba(255,255,255,0.70)";
                  const stroke = isAncash ? "#6B5201" : "rgba(11,31,59,0.20)";
                  const fill = isHot && !isAncash ? "rgba(63,169,245,0.18)" : baseFill;
                  const strokeWidth = isAncash ? 1.2 : isHot ? 1 : 0.7;

                  return (
                    <path
                      key={r.id}
                      d={r.d}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={strokeWidth}
                      style={{ cursor: isAncash ? "pointer" : "default" }}
                      filter={isAncash ? "url(#deptShadow)" : undefined}
                      data-interactive="region"
                      onMouseEnter={() => setHovered({ id: r.id, name: r.name })}
                      onMouseLeave={() => setHovered((h) => (h?.id === r.id ? null : h))}
                      onPointerDown={(e) => {
                        // Prevent wrapper pan/drag capture from stealing the click on touch devices.
                        e.stopPropagation();
                      }}
                      onClick={() => {
                        if (r.id.toUpperCase() === ancashId) return props.onSelectAncash();
                        setNotice("Para este MVP solo está habilitado Áncash.");
                      }}
                      role={isAncash ? "button" : undefined}
                      tabIndex={isAncash ? 0 : undefined}
                      onKeyDown={(e) => {
                        if (!isAncash) return;
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          props.onSelectAncash();
                        }
                      }}
                    />
                  );
                })}

                {/* Soft pulse around Ancash */}
                {ancashPathD ? (
                  <motion.path
                    d={ancashPathD}
                    fill="none"
                    stroke="#3FA9F5"
                    strokeWidth="2"
                    opacity={0.25}
                    initial={{ pathLength: 0.98 }}
                    animate={{ pathLength: [0.98, 1, 0.98], opacity: [0.18, 0.35, 0.18] }}
                    transition={{ duration: 2.4, repeat: Infinity }}
                  />
                ) : null}
              </g>
            </svg>

            <div className="pointer-events-none absolute bottom-3 left-3 rounded-2xl bg-white/70 px-3 py-2 text-xs font-semibold text-mine-ink ring-1 ring-mine-sand/60 backdrop-blur">
              Arrastra para mover • rueda para zoom • clic en Áncash para continuar
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-mine-sand/60 bg-mine-parchment/50 p-4">
          <div className="text-sm font-extrabold text-mine-ink">Región resaltada</div>
          <div className="mt-1 text-sm text-mine-ink/80">
            Haz clic en <span className="font-semibold">Áncash</span> en el mapa.
          </div>
          {showTip ? (
            <div className="mt-3 grid gap-2 rounded-2xl bg-white/70 p-3 text-sm text-mine-ink/80">
              <div className="text-xs font-extrabold text-mine-brown">Áncash • Datos educativos</div>
              <div>
                <span className="font-semibold">Canon minero:</span> {ancash?.canonMinero ?? "—"}
              </div>
              <div>
                <span className="font-semibold">Metal principal:</span> {ancash?.metalPrincipal ?? "—"}
              </div>
              <div>
                <span className="font-semibold">Año pico:</span> {ancash?.yearPeak ?? "—"}
              </div>
              <div>
                <span className="font-semibold">Empresa destacada:</span> {ancash?.empresaDestacada ?? "—"}
              </div>
            </div>
          ) : null}

          {notice ? (
            <div className="mt-3 rounded-2xl border border-mine-amber/30 bg-mine-amber/10 p-3 text-sm text-mine-ink">
              {notice}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

