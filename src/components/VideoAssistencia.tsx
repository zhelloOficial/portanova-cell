"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Props = { src: string | null; poster: string; className?: string };

/**
 * Vídeo vertical da página de assistência. Começa mudo (o navegador só deixa tocar sozinho
 * assim), com um convite grande no meio pra ouvir: o toque liga o som e volta o vídeo pro
 * começo, e daí fica só um botãozinho no canto. Sem arquivo, ou se ele falhar, fica o poster
 * no mesmo tamanho, pra não pular o layout.
 */
export function VideoAssistencia({ src, poster, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [mudo, setMudo] = useState(true);
  const [convite, setConvite] = useState(true);
  const [falhou, setFalhou] = useState(false);
  const temVideo = src && !falhou;

  function ouvir() {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.currentTime = 0;
    v.play().catch(() => {});
    setMudo(false);
    setConvite(false);
  }

  function alternarSom() {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) v.play().catch(() => {});
    setMudo(v.muted);
  }

  return (
    <div className={`relative isolate overflow-hidden rounded-[22px] bg-ink-2 shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_40px_80px_-30px_rgb(0_0_0/0.9)] lg:rounded-[28px] ${className}`}>
      <Image src={poster} alt="Vídeo da assistência técnica da Portanova Cell" fill priority sizes="(min-width: 1024px) 480px, 100vw" className="-z-10 object-cover" />
      {temVideo && (
        <>
          <video
            ref={ref}
            src={src}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={() => setFalhou(true)}
            className="absolute inset-0 size-full object-cover"
          />

          {convite ? (
            <button
              type="button"
              onClick={ouvir}
              className="group absolute inset-0 z-10 grid place-items-center bg-black/30 backdrop-blur-[1.5px]"
            >
              <span className="flex flex-col items-center gap-3">
                <span className="relative grid size-[76px] place-items-center rounded-full bg-volt text-ink shadow-[0_12px_40px_-8px_oklch(96.7%_0.185_109/0.7)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95 lg:size-[88px]">
                  <span aria-hidden className="som-ring absolute inset-0 rounded-full border-2 border-volt" />
                  <Som mudo={false} className="size-9 lg:size-10" />
                </span>
                <span className="font-display rounded-full bg-black/70 px-4 py-2 text-[19px] leading-none font-extrabold tracking-wide text-white uppercase backdrop-blur-md lg:text-[22px]">
                  Toque para ouvir
                </span>
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={alternarSom}
              aria-label={mudo ? "Ligar o som" : "Desligar o som"}
              className="absolute top-3 right-3 z-10 grid size-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur-md transition-transform active:scale-90"
            >
              <Som mudo={mudo} className="size-5" />
            </button>
          )}
        </>
      )}
    </div>
  );
}

function Som({ mudo, className }: { mudo: boolean; className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
      {mudo ? <path d="m16 9 5 6M21 9l-5 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
    </svg>
  );
}
