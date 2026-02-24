"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";

export function PeruMap(props: { onSelectAncash: () => void }) {
  const [showTip, setShowTip] = useState(true);
  const ancash = useGameStore((s) => s.config?.ancash);

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const pointersRef = useRef(new Map<number, { x: number; y: number }>());
  const pinchRef = useRef<{
    startDist: number;
    startScale: number;
    startOffset: { x: number; y: number };
  } | null>(null);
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

  const clampScale = useCallback((next: number) => {
    return Math.min(3, Math.max(1, Number(next.toFixed(2))));
  }, []);

  const zoomBy = useCallback((factor: number, anchor?: { clientX: number; clientY: number }) => {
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
  }, [clampScale, scale, viewNums.height, viewNums.width]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      // Desktop zoom; avoid the passive preventDefault warning.
      e.preventDefault();
      const factor = e.deltaY > 0 ? 1 / 1.08 : 1.08;
      zoomBy(factor, { clientX: e.clientX, clientY: e.clientY });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel as EventListener);
  }, [zoomBy]);

  function distance(a: { x: number; y: number }, b: { x: number; y: number }) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.hypot(dx, dy);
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
            onPointerDown={(e) => {
              (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
              pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

              const t = e.target as Element | null;
              const isRegion = Boolean(t?.closest?.("[data-interactive='region']"));
              const pointerCount = pointersRef.current.size;

              if (pointerCount === 2) {
                const pts = Array.from(pointersRef.current.values());
                pinchRef.current = {
                  startDist: distance(pts[0], pts[1]),
                  startScale: scale,
                  startOffset: offset
                };
                dragRef.current = null;
                return;
              }

              // Start panning only when the user is not trying to click a region.
              if (isRegion) {
                dragRef.current = null;
                return;
              }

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
              if (!el) return;

              if (pointersRef.current.has(e.pointerId)) {
                pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
              }

              if (pointersRef.current.size >= 2 && pinchRef.current) {
                const pts = Array.from(pointersRef.current.values()).slice(0, 2);
                const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
                const distNow = distance(pts[0], pts[1]);
                const start = pinchRef.current;
                const nextScale = clampScale(start.startScale * (distNow / Math.max(1, start.startDist)));
                if (nextScale === start.startScale) return;

                const rect = el.getBoundingClientRect();
                const ax = mid.x - rect.left;
                const ay = mid.y - rect.top;
                const viewX = (ax / rect.width) * viewNums.width;
                const viewY = (ay / rect.height) * viewNums.height;
                const k = nextScale / start.startScale;
                setOffset({
                  x: (start.startOffset.x - viewX) * k + viewX,
                  y: (start.startOffset.y - viewY) * k + viewY
                });
                setScale(nextScale);
                return;
              }

              if (!d || d.pointerId !== e.pointerId) return;
              const rect = el.getBoundingClientRect();
              const dx = ((e.clientX - d.startX) / rect.width) * viewNums.width;
              const dy = ((e.clientY - d.startY) / rect.height) * viewNums.height;
              setOffset({ x: d.baseX - dx / scale, y: d.baseY - dy / scale });
            }}
            onPointerUp={(e) => {
              const d = dragRef.current;
              if (d && d.pointerId === e.pointerId) dragRef.current = null;
              pointersRef.current.delete(e.pointerId);
              if (pointersRef.current.size < 2) pinchRef.current = null;
            }}
            onPointerCancel={(e) => {
              const d = dragRef.current;
              if (d && d.pointerId === e.pointerId) dragRef.current = null;
              pointersRef.current.delete(e.pointerId);
              if (pointersRef.current.size < 2) pinchRef.current = null;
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
                      onClick={() => {
                        if (r.id.toUpperCase() === ancashId) return props.onSelectAncash();
                        setNotice("Misiones no disponibles aún para esta región.");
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

                {/* Soft pulse around highlighted region */}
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
              Arrastra para mover • pellizca para zoom • toca un departamento para ver misiones
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-mine-sand/60 bg-mine-parchment/50 p-4">
          <div className="text-sm font-extrabold text-mine-ink">Región resaltada</div>
          <div className="mt-1 text-sm text-mine-ink/80">
            Selecciona un departamento en el mapa o toca{" "}
            <button type="button" onClick={props.onSelectAncash} className="font-black underline">
              Perú
            </button>
            .
          </div>
          {showTip ? (
            <div className="mt-3 grid gap-2 rounded-2xl bg-white/70 p-3 text-sm text-mine-ink/80">
              <div className="text-xs font-extrabold text-mine-brown">Datos educativos</div>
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

