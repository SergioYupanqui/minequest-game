"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui";

type Props = {
  label: string;
  onChange: (blob: Blob | null) => void;
};

export function CameraCapture(props: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [photoBlob, setPhotoBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCameraOn, setIsCameraOn] = useState(false);

  const previewUrl = useMemo(() => (photoBlob ? URL.createObjectURL(photoBlob) : null), [photoBlob]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  async function startCamera() {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setIsCameraOn(true);
    } catch {
      setError("No se pudo acceder a la cámara. Usa el selector de archivo como alternativa.");
      setIsCameraOn(false);
    }
  }

  function stopCamera() {
    const s = streamRef.current;
    if (s) s.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setIsCameraOn(false);
  }

  async function takePhoto() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const w = video.videoWidth || 640;
    const h = video.videoHeight || 480;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, w, h);

    const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
    if (!blob) return;
    setPhotoBlob(blob);
    props.onChange(blob);
    stopCamera();
  }

  function clear() {
    setPhotoBlob(null);
    props.onChange(null);
    setError(null);
  }

  async function onFileInput(file: File | null) {
    if (!file) return;
    setPhotoBlob(file);
    props.onChange(file);
    stopCamera();
  }

  return (
    <div className="game-surface p-4">
      <div className="mb-2 text-sm font-extrabold text-mine-ink">{props.label}</div>

      {previewUrl ? (
        <div className="grid gap-3">
          <img
            alt="Vista previa"
            src={previewUrl}
            className="aspect-video w-full rounded-2xl border border-mine-sand/60 object-cover ring-1 ring-white/30"
          />
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="ghost" onClick={clear}>
              Volver a tomar
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid gap-3">
          <div className="relative overflow-hidden rounded-2xl border border-mine-sand/60 bg-white/40">
            <video ref={videoRef} playsInline className="aspect-video w-full object-cover" />
            <canvas ref={canvasRef} className="hidden" />
            {!isCameraOn && (
              <div className="absolute inset-0 grid place-items-center">
                <div className="rounded-2xl border border-mine-sand/60 bg-white/85 px-4 py-3 text-sm font-extrabold text-mine-ink shadow-card">
                  Cámara apagada • enciéndela para jugar
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isCameraOn ? (
              <Button type="button" onClick={startCamera}>
                Encender cámara
              </Button>
            ) : (
              <>
                <Button type="button" onClick={takePhoto}>
                  Tomar foto
                </Button>
                <Button type="button" variant="ghost" onClick={stopCamera}>
                  Cancelar
                </Button>
              </>
            )}

            <label className="ml-auto inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-mine-sand/60 bg-white/70 px-4 py-3 text-sm font-extrabold text-mine-ink shadow-[0_10px_28px_rgba(11,31,59,0.10)] ring-1 ring-white/35 hover:bg-mine-parchment/60">
              Subir archivo
              <input
                type="file"
                accept="image/*"
                capture="user"
                className="hidden"
                onChange={(e) => onFileInput(e.target.files?.[0] ?? null)}
              />
            </label>
          </div>
        </div>
      )}

      {error ? (
        <div className="mt-3 rounded-2xl border border-mine-amber/30 bg-mine-amber/10 p-3 text-sm font-semibold text-mine-ink">
          {error}
        </div>
      ) : null}
    </div>
  );
}

