"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";

type Props = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};

function getFocusable(container: HTMLElement) {
  const selectors = [
    "a[href]",
    "button:not([disabled])",
    "textarea:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "[tabindex]:not([tabindex='-1'])"
  ];
  return Array.from(container.querySelectorAll<HTMLElement>(selectors.join(","))).filter(
    (el) => !el.hasAttribute("disabled") && !el.getAttribute("aria-hidden")
  );
}

export function Modal(props: Props) {
  const { open, onClose, title, children } = props;
  const reactId = useId();
  const titleId = `dlg_${reactId}`;
  const panelRef = useRef<HTMLDivElement | null>(null);
  const lastActiveRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    lastActiveRef.current = document.activeElement as HTMLElement | null;
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const body = document.body;
    const prevOverflow = body.style.overflow;
    const prevPaddingRight = body.style.paddingRight;
    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollBarWidth > 0) body.style.paddingRight = `${scrollBarWidth}px`;

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPaddingRight;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;
    const panelEl = panel;

    const focusables = getFocusable(panelEl);
    (focusables[0] ?? panelEl).focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = getFocusable(panelEl);
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey) {
        if (!active || active === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) return;
    lastActiveRef.current?.focus?.();
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[70] bg-mine-ink/55 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-hidden={false}
    >
      <div className="fixed inset-0 grid place-items-center p-4 sm:p-6">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          className="w-full max-w-2xl outline-none"
        >
          <div className="relative flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-[28px] bg-white/85 shadow-card ring-1 ring-mine-sand/60 backdrop-blur">
            <div className="pointer-events-none absolute inset-0 opacity-70">
              <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-white/50 blur-2xl" />
              <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-brand-200/25 blur-2xl" />
            </div>

            <div className="relative flex items-start justify-between gap-4 border-b border-mine-sand/60 px-5 py-4">
              <div className="min-w-0">
                <div id={titleId} className="truncate text-base font-extrabold text-mine-ink">
                  {title}
                </div>
              </div>
              <button
                onClick={onClose}
                className="shrink-0 rounded-2xl border border-mine-sand/60 bg-white/70 px-3 py-2 text-xs font-semibold text-mine-ink hover:bg-mine-parchment/60"
              >
                Cerrar
              </button>
            </div>

            <div className="relative min-h-0 flex-1 overflow-auto overscroll-contain px-5 py-5">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

