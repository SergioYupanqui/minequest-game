import clsx from "clsx";
import Link from "next/link";
import type { ButtonHTMLAttributes, PropsWithChildren, ReactNode } from "react";

export function Card(props: PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={clsx(
        "game-surface relative overflow-hidden p-6",
        props.className
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-white/55 blur-2xl" />
        <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-brand-200/30 blur-2xl" />
      </div>
      <div className="relative">{props.children}</div>
    </div>
  );
}

export function Button(
  props: ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "ghost" | "danger";
    size?: "sm" | "md";
  }
) {
  const variant = props.variant ?? "primary";
  const size = props.size ?? "md";
  return (
    <button
      {...props}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-2xl font-extrabold transition",
        size === "md" && "px-4 py-3 text-sm",
        size === "sm" && "px-3 py-2 text-xs",
        "will-change-transform hover:-translate-y-0.5 active:translate-y-0",
        variant === "primary" &&
          "border border-brand-200/80 bg-gradient-to-b from-brand-100/90 to-brand-100/60 text-mine-brown shadow-card ring-1 ring-white/55 hover:brightness-[0.99] active:brightness-95 disabled:opacity-50",
        variant === "ghost" &&
          "border border-mine-sand/60 bg-white/70 text-mine-ink shadow-[0_10px_28px_rgba(11,31,59,0.10)] ring-1 ring-white/35 hover:bg-mine-parchment/60 disabled:opacity-50",
        variant === "danger" &&
          "bg-gradient-to-b from-mine-coral to-[#d85a3f] text-white shadow-card ring-1 ring-white/25 hover:brightness-[0.98] active:brightness-95 disabled:opacity-50",
        props.className
      )}
    />
  );
}

export function Badge(props: PropsWithChildren<{ className?: string }>) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full bg-brand-100/80 px-3 py-1 text-xs font-extrabold text-mine-brown ring-1 ring-brand-200 shadow-[0_10px_25px_rgba(212,175,55,0.10)]",
        props.className
      )}
    >
      {props.children}
    </span>
  );
}

export function LinkButton(props: {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "ghost";
  size?: "sm" | "md";
}) {
  const variant = props.variant ?? "primary";
  const size = props.size ?? "md";
  return (
    <Link
      href={props.href}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-2xl font-extrabold transition",
        size === "md" && "px-5 py-3 text-sm",
        size === "sm" && "px-3 py-2 text-xs",
        "will-change-transform hover:-translate-y-0.5 active:translate-y-0",
        variant === "primary" &&
          "border border-brand-200/80 bg-gradient-to-b from-brand-100/90 to-brand-100/60 text-mine-brown shadow-card ring-1 ring-white/55 hover:brightness-[0.99]",
        variant === "ghost" &&
          "border border-mine-sand/60 bg-white/70 text-mine-ink shadow-[0_10px_28px_rgba(11,31,59,0.10)] ring-1 ring-white/35 hover:bg-mine-parchment/60",
        props.className
      )}
    >
      {props.children}
    </Link>
  );
}

