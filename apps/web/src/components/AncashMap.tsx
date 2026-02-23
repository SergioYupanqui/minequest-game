"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useGameStore, type MissionPlaceId } from "@/store/gameStore";
import { MissionModal } from "@/components/MissionModal";
import { ANCASH_PATH_D, ANCASH_VIEWBOX } from "@/data/ancashPath";

type PinInfo = {
  xPct: number;
  yPct: number;
  label: string;
  hint: string;
  title: string;
  date: string;
  location: string;
  company: string;
  description: string;
  sourceUrl: string;
};

const PINS_PCT: Record<MissionPlaceId, PinInfo> = {
  // Approximate positions (points are illustrative).
  plaza: {
    xPct: 0.58,
    yPct: 0.55,
    label: "Local comunal",
    hint: "San Ildefonso (Aija)",
    title: "Local Comunal de San Ildefonso de Llanqui",
    date: "diciembre 2025",
    location: "Caserío San Ildefonso de Llanqui (provincia Aija, región Áncash).",
    company: "Compañía Minera Lincuna S.A.",
    description:
      "Construcción y entrega de un local comunal completo con estructura de concreto, acabados arquitectónicos y servicios sanitarios y eléctricos, para uso comunitario. La obra se realizó como parte de acuerdos entre la minera, la municipalidad provincial de Aija y autoridades locales.",
    sourceUrl: "https://www.lincuna.com.pe/lincuna-culmina-la-construccion-del-local-comunal-de-san-ildefonso-de-llanqui/"
  },
  salud: {
    xPct: 0.66,
    yPct: 0.64,
    label: "Agua y saneamiento",
    hint: "Huarmey",
    title: "Proyecto Integral de Agua Potable y Saneamiento de Huarmey",
    date: "10 de diciembre de 2025",
    location: "Ciudad de Huarmey (provincia Huarmey, región Áncash).",
    company: "Compañía Minera Antamina (financiamiento mediante Obras por Impuestos).",
    description:
      "Sistema integral de agua potable (24 h/día) y saneamiento, que incluye plantas de tratamiento de agua potable y de aguas residuales, reservorios, cámaras de bombeo y conexiones domiciliarias. Beneficia a miles de habitantes con servicios básicos mejorados y contribuye al cierre de brechas en servicios de agua y desagüe.",
    sourceUrl: "https://www.desdeadentro.pe/2025/12/antamina-moderniza-el-sistema-de-agua-y-saneamiento-de-huarmey-2/"
  },
  colegio: {
    xPct: 0.52,
    yPct: 0.6,
    label: "Infraestructura",
    hint: "COAR Áncash (Cátac)",
    title: "Infraestructura educativa (COAR Áncash)",
    date: "24 de marzo de 2025",
    location: "Cátac (provincia Recuay, región Áncash).",
    company: "Compañía Minera Antamina y el Ministerio de Educación (Obras por Impuestos).",
    description:
      "Nueva infraestructura educativa del COAR destinada a estudiantes de alto rendimiento, entregada e inaugurada para su uso por alumnos y docentes.",
    sourceUrl:
      "https://www.antamina.com/noticias/coar-ancash-inaugura-moderna-infraestructura-educativa-catac-albergar-estudiantes-alto-rendimiento/"
  },
  parque: {
    xPct: 0.48,
    yPct: 0.5,
    label: "Tramo vial",
    hint: "Huántar–San Marcos",
    title: "Mejoramiento del Tramo Vial Huántar – San Marcos – PE-14A (Succha)",
    date: "agosto de 2025",
    location: "Provincias Recuay y Huari, región Áncash.",
    company: "Compañía Minera Antamina.",
    description:
      "Obra de rehabilitación y mejoramiento de carretera departamental, concluida oficialmente, que mejora la conectividad entre comunidades y centros urbanos.",
    sourceUrl: "https://info.investinperu.pe/wp-content/uploads/2025/03/Moduo-I-Presentacion-Empresas-Ejecutoras.pdf"
  },
  municipalidad: {
    xPct: 0.64,
    yPct: 0.48,
    label: "Educación inicial",
    hint: "Santa Rosa (Cajacay)",
    title: "Centro de Educación Inicial de Santa Rosa de Cajacay",
    date: "15 de octubre de 2021",
    location: "Distrito Cajacay, provincia Bolognesi, región Áncash.",
    company: "Compañía Minera Antamina.",
    description:
      "Construcción e inauguración de infraestructura educativa inicial para niños del caserío Santa Rosa, en coordinación con la municipalidad local.",
    sourceUrl:
      "https://www.antamina.com/noticias/obras_por_impuestos-inauguracion-centro-educacion-inicial-santa-rosa-cajacay/"
  }
};

type Province = { id: string; name: string; d: string; centroid: { x: number; y: number } };

export function AncashMap() {
  const router = useRouter();
  const config = useGameStore((s) => s.config);
  const user = useGameStore((s) => s.user);

  const [active, setActive] = useState<MissionPlaceId | null>(null);
  const [hovered, setHovered] = useState<MissionPlaceId | null>(null);
  const hoverClearRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  const completed = useMemo(() => new Set(user?.completedMissions ?? []), [user?.completedMissions]);
  const missions = config?.missions ?? [];

  const activeMission = active ? missions.find((m) => m.id === active) : null;

  const [provinces, setProvinces] = useState<Province[] | null>(null);
  const [provHover, setProvHover] = useState<Province | null>(null);

  useEffect(() => {
    setHovered(null);
  }, [active]);

  function cancelHoverClear() {
    if (!hoverClearRef.current) return;
    clearTimeout(hoverClearRef.current);
    hoverClearRef.current = null;
  }

  function scheduleHoverClear() {
    cancelHoverClear();
    hoverClearRef.current = setTimeout(() => setHovered(null), 180);
  }

  useEffect(() => {
    let cancelled = false;
    fetch("/api/maps/ancash-provinces")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || cancelled) return;
        const p = (data as { provinces?: Province[] }).provinces;
        if (Array.isArray(p) && p.length) setProvinces(p);
      })
      .catch(() => {
        // Ignore; we fall back to the single-outline map.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const vb = useMemo(() => {
    if (provinces) return { x: 0, y: 0, width: 1000, height: 1000 };
    return { x: ANCASH_VIEWBOX.x, y: ANCASH_VIEWBOX.y, width: ANCASH_VIEWBOX.width, height: ANCASH_VIEWBOX.height };
  }, [provinces]);

  // Convert "px-sized" pin UI into SVG units so pins stay large/usable at any zoom level.
  const [unitsPerPx, setUnitsPerPx] = useState(1);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      // 1 SVG unit = rect.width / vb.width px => unitsPerPx = vb.width / rect.width
      setUnitsPerPx(vb.width / rect.width);
    };

    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);
    return () => ro.disconnect();
  }, [vb.width]);

  const clampScale = useCallback((next: number) => {
    return Math.min(3, Math.max(1, Number(next.toFixed(2))));
  }, []);

  function distance(a: { x: number; y: number }, b: { x: number; y: number }) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.hypot(dx, dy);
  }

  const zoomBy = useCallback((factor: number, anchor?: { clientX: number; clientY: number }) => {
    const nextScale = clampScale(scale * factor);
    if (!wrapRef.current || nextScale === scale) {
      setScale(nextScale);
      return;
    }

    const rect = wrapRef.current.getBoundingClientRect();
    const ax = (anchor?.clientX ?? rect.left + rect.width / 2) - rect.left;
    const ay = (anchor?.clientY ?? rect.top + rect.height / 2) - rect.top;

    const viewX = (ax / rect.width) * vb.width;
    const viewY = (ay / rect.height) * vb.height;

    const k = nextScale / scale;
    setOffset((o) => ({
      x: (o.x - viewX) * k + viewX,
      y: (o.y - viewY) * k + viewY
    }));
    setScale(nextScale);
  }, [clampScale, scale, vb.height, vb.width]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY > 0 ? 1 / 1.08 : 1.08;
      zoomBy(factor, { clientX: e.clientX, clientY: e.clientY });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel as EventListener);
  }, [zoomBy]);

  function resetView() {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-mine-sand/60 bg-white/70 p-4 shadow-card backdrop-blur">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm font-extrabold text-mine-ink">Mapa real de Áncash (interactivo)</div>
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
        className="relative h-[560px] overflow-hidden overscroll-contain rounded-3xl border border-mine-sand/60 bg-gradient-to-br from-mine-parchment via-white to-brand-100"
        style={{ touchAction: "none" }}
        onPointerDown={(e) => {
          const t = e.target as Element | null;
          (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
          pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

          const isInteractive = Boolean(t?.closest?.("[data-interactive='pin'], [data-interactive='ui']"));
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

          // Start panning only when the user is not trying to interact with a pin/panel.
          if (isInteractive) {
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
            if (nextScale !== scale) {
              const rect = el.getBoundingClientRect();
              const ax = mid.x - rect.left;
              const ay = mid.y - rect.top;
              const viewX = (ax / rect.width) * vb.width;
              const viewY = (ay / rect.height) * vb.height;
              const k = nextScale / start.startScale;
              setOffset({
                x: (start.startOffset.x - viewX) * k + viewX,
                y: (start.startOffset.y - viewY) * k + viewY
              });
              setScale(nextScale);
            }
            return;
          }

          if (!d || d.pointerId !== e.pointerId) return;
          const rect = el.getBoundingClientRect();
          const dx = ((e.clientX - d.startX) / rect.width) * vb.width;
          const dy = ((e.clientY - d.startY) / rect.height) * vb.height;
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
        <svg
          viewBox={`${vb.x} ${vb.y} ${vb.width} ${vb.height}`}
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="land" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#EBE8DD" />
              <stop offset="55%" stopColor="#CFEFFF" />
              <stop offset="100%" stopColor="#F6DD7B" />
            </linearGradient>
            <pattern id="dots" width="2.8" height="2.8" patternUnits="userSpaceOnUse">
              <circle cx="1.4" cy="1.4" r="0.35" fill="rgba(11,31,59,0.10)" />
            </pattern>
            <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2.2" floodColor="rgba(11,31,59,0.25)" />
            </filter>
          </defs>

          <g transform={`translate(${offset.x} ${offset.y}) scale(${scale})`}>
            {provinces ? (
              <>
                {provinces.map((p) => {
                  const hot = provHover?.id === p.id;
                  return (
                    <path
                      key={p.id}
                      d={p.d}
                      fill={hot ? "rgba(212,175,55,0.25)" : "rgba(255,255,255,0.65)"}
                      stroke={hot ? "#6B5201" : "rgba(11,31,59,0.22)"}
                      strokeWidth={hot ? 1.4 : 0.9}
                      filter="url(#shadow)"
                      onMouseEnter={() => setProvHover(p)}
                      onMouseLeave={() => setProvHover((h) => (h?.id === p.id ? null : h))}
                    />
                  );
                })}

                {/* light texture overlay */}
                <g opacity="0.65">
                  {provinces.map((p) => (
                    <path key={`${p.id}_dots`} d={p.d} fill="url(#dots)" />
                  ))}
                </g>
              </>
            ) : (
              <>
                <path d={ANCASH_PATH_D} fill="url(#land)" stroke="#6B5201" strokeWidth="0.8" filter="url(#shadow)" />
                <path d={ANCASH_PATH_D} fill="url(#dots)" opacity="0.7" />
              </>
            )}

            <motion.path
              d={provinces ? provinces[0]?.d ?? "" : ANCASH_PATH_D}
              fill="none"
              stroke="#3FA9F5"
              strokeWidth={provinces ? 1.0 : 0.7}
              opacity={0.35}
              initial={{ pathLength: 0.98 }}
              animate={{ pathLength: [0.98, 1, 0.98] }}
              transition={{ duration: 2.8, repeat: Infinity }}
            />

            {(Object.keys(PINS_PCT) as MissionPlaceId[]).map((id) => {
              const p = PINS_PCT[id];
              const isDone = completed.has(id);
              const isHot = hovered === id;
              const x = vb.x + vb.width * p.xPct;
              const y = vb.y + vb.height * p.yPct;
              const pinScale = unitsPerPx / scale;
              return (
                <g key={id} transform={`translate(${x} ${y}) scale(${pinScale})`}>
                  <motion.g
                    initial={{ scale: 0.96, opacity: 0.9 }}
                    animate={{ scale: [0.96, 1.08, 0.96], opacity: [0.85, 1, 0.85] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                    onMouseEnter={() => {
                      cancelHoverClear();
                      setHovered(id);
                    }}
                    onMouseLeave={() => scheduleHoverClear()}
                    onFocus={() => {
                      cancelHoverClear();
                      setHovered(id);
                    }}
                    onBlur={() => scheduleHoverClear()}
                    onClick={() => setActive(id)}
                    style={{ cursor: "pointer" }}
                    data-interactive="pin"
                    tabIndex={0}
                  >
                    {/* Large hit area so it's easy to hover/click even when zoomed out */}
                    <circle r="18" fill="transparent" />
                    <circle r="7" fill={isDone ? "#2DBE7F" : "#3FA9F5"} stroke="#0B1F3B" strokeWidth="2" />
                    <circle
                      r="12"
                      fill="transparent"
                      stroke={isDone ? "rgba(45,190,127,0.55)" : "rgba(63,169,245,0.55)"}
                      strokeWidth="2"
                    />
                  </motion.g>

                  <g
                    transform="translate(16 -16)"
                    opacity={isHot ? 1 : 0.9}
                    style={{ pointerEvents: "none" }}
                  >
                    <rect
                      x="0"
                      y="-22"
                      width="132"
                      height="44"
                      rx="12"
                      fill={isHot ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.82)"}
                      stroke="rgba(194,184,151,0.9)"
                      strokeWidth="1"
                    />
                    <text x="10" y="-4" fontSize="14" fontWeight="900" fill="#0B1F3B">
                      {p.label}
                    </text>
                    <text x="10" y="14" fontSize="12" fontWeight="700" fill="rgba(11,31,59,0.72)">
                      {p.hint}
                    </text>
                  </g>
                </g>
              );
            })}

            {provinces && provHover ? (
              <g transform={`translate(${provHover.centroid.x} ${provHover.centroid.y}) scale(${unitsPerPx / scale})`}>
                <rect
                  x="-90"
                  y="-22"
                  width="180"
                  height="44"
                  rx="14"
                  fill="rgba(255,255,255,0.88)"
                  stroke="rgba(194,184,151,0.9)"
                  strokeWidth="1"
                />
                <text x="0" y="8" textAnchor="middle" fontSize="16" fontWeight="900" fill="#0B1F3B">
                  {provHover.name}
                </text>
              </g>
            ) : null}
          </g>
        </svg>

        {hovered ? (
          <div
            data-interactive="ui"
            className="absolute right-3 top-3 w-[min(420px,calc(100%-1.5rem))] rounded-3xl border border-mine-sand/60 bg-white/85 p-4 text-left shadow-card ring-1 ring-white/40 backdrop-blur"
            onMouseEnter={() => cancelHoverClear()}
            onMouseLeave={() => scheduleHoverClear()}
          >
            <div className="text-xs font-black text-mine-ink/60">Obra / Proyecto</div>
            <div className="mt-1 text-base font-black text-mine-ink">{PINS_PCT[hovered].title}</div>
            <div className="mt-1 text-xs font-extrabold text-mine-ink/60">{PINS_PCT[hovered].date}</div>

            <div className="mt-3 grid gap-2 text-sm">
              <div>
                <div className="text-[11px] font-black text-mine-ink/60">Ubicación</div>
                <div className="font-semibold text-mine-ink/85">{PINS_PCT[hovered].location}</div>
              </div>
              <div>
                <div className="text-[11px] font-black text-mine-ink/60">Empresa</div>
                <div className="font-semibold text-mine-ink/85">{PINS_PCT[hovered].company}</div>
              </div>
              <div>
                <div className="text-[11px] font-black text-mine-ink/60">Descripción</div>
                <div className="font-semibold text-mine-ink/85">{PINS_PCT[hovered].description}</div>
              </div>
              <div>
                <div className="text-[11px] font-black text-mine-ink/60">Fuente</div>
                <a
                  href={PINS_PCT[hovered].sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all text-sm font-extrabold text-mine-sky hover:brightness-[0.98]"
                >
                  {PINS_PCT[hovered].sourceUrl}
                </a>
              </div>
            </div>
          </div>
        ) : null}

        <div className="pointer-events-none absolute bottom-3 left-3 rounded-2xl bg-white/70 px-3 py-2 text-xs font-semibold text-mine-ink ring-1 ring-mine-sand/60 backdrop-blur">
          Arrastra para mover • pellizca para zoom • toca un punto para misión
        </div>

        {!user ? (
          <div className="absolute inset-0 grid place-items-center p-6">
            <div className="game-surface max-w-md border border-mine-sand/60 bg-white/80 p-5 text-center">
              <div className="text-sm font-black text-mine-ink">Primero crea tu perfil</div>
              <div className="mt-1 text-sm font-semibold text-mine-ink/80">
                Para iniciar misiones necesitas registrarte y crear tu avatar.
              </div>
              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  className="rounded-2xl border border-brand-200/80 bg-brand-100/70 px-5 py-3 text-sm font-extrabold text-mine-brown shadow-card ring-1 ring-white/55"
                  onClick={() => router.push("/register")}
                >
                  Ir a registro
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {activeMission && user ? <MissionModal userId={user.id} mission={activeMission} onClose={() => setActive(null)} /> : null}
    </div>
  );
}

