"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Props = { src: string | null; poster: string; className?: string };

/**
 * Vídeo vertical da página de assistência: começa mudo (o navegador só deixa tocar sozinho assim)
 * e tem botão pra ligar o som. Sem arquivo, ou se ele falhar, fica a foto da loja no lugar,
 * no mesmo tamanho, pra não pular o layout.
 */
export function VideoAssistencia({ src, poster, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [mudo, setMudo] = useState(true);
  const [falhou, setFalhou] = useState(false);
  const temVideo = src && !falhou;

  function alternarSom() {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
    setMudo(v.muted);
  }

  return (
    // Moldura de celular: a loja é de celular, o vídeo roda "dentro" de um aparelho.
    <div className={`relative rounded-[30px] bg-[linear-gradient(160deg,oklch(32%_0_0),oklch(14%_0_0)_40%,oklch(22%_0_0))] p-[5px] shadow-[0_30px_70px_-24px_rgb(0_0_0/0.95),0_0_0_1px_rgb(255_255_255/0.08)] lg:rounded-[46px] lg:p-[9px] ${className}`}>
      <div className="relative isolate size-full overflow-hidden rounded-[25px] bg-ink-2 lg:rounded-[38px]">
        <Image src={poster} alt="Assistência técnica de celular da Portanova Cell" fill priority sizes="(min-width: 1024px) 380px, 60vw" className="-z-10 object-cover" />
        <span aria-hidden className="absolute top-2 left-1/2 z-10 h-[14px] w-[30%] -translate-x-1/2 rounded-full bg-black lg:top-3.5 lg:h-[24px]" />
        {temVideo ? (
          <>
            <video
              ref={ref}
              src={src}
              poster={poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setFalhou(true)}
              className="absolute inset-0 size-full object-cover"
            />
            <button
              type="button"
              onClick={alternarSom}
              className="absolute right-2.5 bottom-2.5 flex min-h-9 items-center gap-1.5 rounded-full bg-volt px-3 py-2 text-[11px] font-extrabold tracking-[0.04em] text-ink uppercase shadow-lg transition-transform active:scale-95 lg:right-4 lg:bottom-4"
            >
              <Som mudo={mudo} />
              {mudo ? "Ouvir" : "Sem som"}
            </button>
          </>
        ) : (
          // Sem vídeo: só a foto da bancada, com um véu leve pra casar com o fundo preto.
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,oklch(9%_0_0/0.35),transparent_30%,transparent_70%,oklch(9%_0_0/0.55))]" />
        )}
      </div>
    </div>
  );
}

function Som({ mudo }: { mudo: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      {mudo ? <path d="m16 9 5 6M21 9l-5 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
    </svg>
  );
}
