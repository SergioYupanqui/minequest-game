"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGameStore } from "@/store/gameStore";
import { absoluteUploadUrl, refreshAvatar } from "@/lib/api";
import clsx from "clsx";
import logo from "../../logo-game.png";
import { Modal } from "@/components/Modal";
import { LinkButton } from "@/components/ui";
import { useEffect, useState } from "react";

export function TopBar() {
  const router = useRouter();
  const user = useGameStore((s) => s.user);
  const reset = useGameStore((s) => s.reset);
  const patchUser = useGameStore((s) => s.patchUser);
  const avatarGen = useGameStore((s) => s.avatarGen);
  const setAvatarGen = useGameStore((s) => s.setAvatarGen);
  const [refreshing, setRefreshing] = useState(false);
  const [avatarError, setAvatarError] = useState<string | null>(null);

  useEffect(() => {
    if (avatarGen.status === "error") setAvatarError(avatarGen.message);
  }, [avatarGen]);

  function clearLocalSession(userId: string | null) {
    try {
      localStorage.removeItem("minequest-ancash-mvp");
      if (userId) localStorage.removeItem(`minequest_feedback_${userId}`);
      // Remove any leftover feedback keys (from older sessions).
      const toRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("minequest_feedback_")) toRemove.push(k);
      }
      toRemove.forEach((k) => localStorage.removeItem(k));
    } catch {
      // Ignore storage errors (private mode, etc.)
    }
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-mine-sand/45 bg-mine-parchment/50 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={logo}
            alt="MineQuest"
            priority
            className="h-10 w-10 rounded-2xl ring-1 ring-mine-sand/60 shadow-card"
          />
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-tight text-mine-ink">MineQuest</div>
            <div className="text-xs font-semibold text-mine-ink/70">Áncash • MVP</div>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2">
                <span className="hud-pill">
                  <span className="text-[10px] font-black text-mine-ink/60">NIVEL</span>
                  <span className="text-xs font-black">{user.level}</span>
                </span>
                <span className="hud-pill">
                  <span className="text-[10px] font-black text-mine-ink/60">PUNTOS</span>
                  <span className="text-xs font-black">{user.score}</span>
                  <span className="text-[10px] font-black text-mine-ink/50">pts</span>
                </span>
              </div>

              <LinkButton href="/participa" variant="ghost" size="sm" className="hidden sm:inline-flex">
                Participa
              </LinkButton>

              <div className="flex items-center gap-2">
                <div className="hidden sm:block text-right leading-tight">
                  <div className="text-sm font-extrabold text-mine-ink">{user.name}</div>
                  <div className="text-xs font-semibold text-mine-ink/70">Jugador</div>
                </div>
                <div className="relative">
                  <img
                    alt="Avatar"
                    src={absoluteUploadUrl(user.avatarImageUrl)}
                    className="h-11 w-11 rounded-2xl border border-mine-sand/60 object-cover shadow-card ring-1 ring-white/30"
                  />
                  {avatarGen.status === "generating" ? (
                    <div className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-white/80 ring-1 ring-mine-sand/60 backdrop-blur">
                      <div className="h-3 w-3 animate-spin rounded-full border-2 border-mine-sky/70 border-t-transparent" />
                    </div>
                  ) : null}
                </div>
              </div>

              <button
                disabled={refreshing}
                onClick={async () => {
                  if (!user) return;
                  setAvatarError(null);
                  setRefreshing(true);
                  try {
                    const res = await refreshAvatar(user.id);
                    patchUser({ avatarImageUrl: res.avatarImageUrl });
                  } catch (e) {
                    setAvatarError(e instanceof Error ? e.message : "No se pudo actualizar el avatar");
                  } finally {
                    setRefreshing(false);
                  }
                }}
                className={clsx(
                  "hidden sm:inline-flex items-center justify-center rounded-2xl border border-mine-sand/60 bg-white/70 px-3 py-2 text-xs font-extrabold text-mine-ink",
                  "shadow-[0_10px_28px_rgba(11,31,59,0.10)] ring-1 ring-white/35 hover:bg-mine-parchment/60",
                  refreshing && "opacity-60"
                )}
              >
                {refreshing ? "Actualizando..." : "Cambiar avatar"}
              </button>
              <button
                onClick={() => {
                  const id = user?.id ?? null;
                  reset();
                  clearLocalSession(id);
                  router.push("/");
                }}
                className={clsx(
                  "hidden sm:inline-flex items-center justify-center rounded-2xl border border-mine-sand/60 bg-white/70 px-3 py-2 text-xs font-extrabold text-mine-ink",
                  "shadow-[0_10px_28px_rgba(11,31,59,0.10)] ring-1 ring-white/35 hover:bg-mine-parchment/60"
                )}
              >
                Reiniciar
              </button>
            </div>
          ) : (
            <LinkButton href="/register">
              Empezar
            </LinkButton>
          )}
        </div>
      </div>
      </div>
      {avatarError ? (
        <div className="border-b border-mine-coral/25 bg-mine-coral/10">
          <div className="mx-auto max-w-6xl px-4 py-2 text-xs font-semibold text-mine-ink">
            {avatarError}
          </div>
        </div>
      ) : null}

      {avatarGen.status === "ready" ? (
        <Modal
          open
          title="¡Tu avatar está listo!"
          onClose={() => setAvatarGen({ status: "idle" })}
        >
          <div className="grid gap-4">
            <div className="text-sm font-semibold text-mine-ink/80">
              Se generó tu avatar con OpenAI. Puedes seguir jugando.
            </div>
            <img
              alt="Avatar generado"
              src={absoluteUploadUrl(avatarGen.avatarImageUrl)}
              className="mx-auto h-56 w-56 rounded-[28px] border border-mine-sand/60 object-cover shadow-card ring-1 ring-white/30"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAvatarGen({ status: "idle" })}
                className="rounded-2xl border border-mine-sand/60 bg-white/70 px-4 py-2 text-xs font-extrabold text-mine-ink shadow-[0_10px_28px_rgba(11,31,59,0.10)] ring-1 ring-white/35 hover:bg-mine-parchment/60"
              >
                Listo
              </button>
            </div>
          </div>
        </Modal>
      ) : null}
    </header>
  );
}

