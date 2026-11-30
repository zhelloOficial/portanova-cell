import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import { Arrow, Casa, Loja, Pin, WhatsApp } from "@/components/icons";
import { VideoAssistencia } from "@/components/VideoAssistencia";
import { COMO_CHEGAR, HORARIOS, WHATSAPP } from "@/lib/loja";

export const metadata: Metadata = {
  title: "Assistência técnica de celular em Curitiba | PORTANOVA CELL",
  description:
    "Tela trincada, quebrada ou outro problema? Conserte na loja da Portanova Cell, na Av. Brasília, ou peça a assistência até você, direto pelo WhatsApp.",
  openGraph: {
    title: "Tela trincada ou quebrada? Você chegou no lugar certo | PORTANOVA CELL",
    description: "Conserto na loja ou assistência até você. Fale com a Portanova Cell pelo WhatsApp.",
    type: "website",
    locale: "pt_BR",
    images: ["/img/portanova-assistencia.webp"],
  },
  twitter: { card: "summary_large_image", images: ["/img/portanova-assistencia.webp"] },
};

/*
 * O vídeo de ~15s está sendo produzido à parte. Quando o arquivo entrar em public/video, o próximo
 * build já passa a mostrar ele; até lá fica a foto da bancada, sem pedir um arquivo que não existe.
 */
const VIDEO = "/video/assistencia.mp4";
const temVideo = existsSync(join(process.cwd(), "public", VIDEO));
// O poster sai do próprio vídeo; sem ele, fica a foto real da bancada.
const POSTER_VIDEO = "/video/assistencia-poster.webp";
const POSTER = existsSync(join(process.cwd(), "public", POSTER_VIDEO)) ? POSTER_VIDEO : "/img/portanova-assistencia.webp";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

// O link curto do WhatsApp (wa.me/message) não aceita texto pronto; o content_name do Pixel separa as duas opções.
const OPCOES = [
  { opcao: "Assistência técnica", texto: "Conserto na nossa loja", Icone: Loja },
  { opcao: "Assistência até você", texto: "Buscamos, consertamos e levamos de volta", Icone: Casa },
];

const ABERTO = HORARIOS.filter((h) => h.hora !== "Fechado")
  .map((h) => `${h.dia}, ${h.hora.replace("–", " às ")}`)
  .join(" · ");

/**
 * Página única no formato de cartão: vídeo, a frase e as duas opções, tudo na primeira dobra
 * em qualquer celular. Só assistência técnica; nada de venda de aparelho ou acessório.
 */
export default function Assistencia() {
  return (
    <main className="relative isolate flex min-h-svh flex-col items-center overflow-x-clip px-4">
      {/* No computador a foto da bancada vira um fundo desfocado, pra coluna não ficar solta no preto. */}
      <div aria-hidden className="absolute inset-0 -z-20 hidden opacity-25 lg:block">
        <div className="absolute inset-0 scale-110 bg-[url(/img/portanova-assistencia.webp)] bg-cover bg-center blur-2xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,var(--color-ink)_75%)]" />
      </div>
      <div aria-hidden className="animate-glow pointer-events-none absolute top-[34%] left-1/2 -z-10 size-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,oklch(96.7%_0.185_109/0.16),transparent_62%)]" />

      <div className="flex h-svh min-h-[600px] w-full max-w-[440px] flex-col pt-3 pb-3 lg:pt-6 lg:pb-6">
        <header className="animate-rise flex shrink-0 items-center justify-center gap-2.5">
          <Image src="/img/logo-portanova.png" alt="" width={48} height={48} className="size-9 lg:size-10" priority />
          <span className="leading-none">
            <span className="block text-[15px] font-extrabold tracking-tight">
              PORTANOVA <span className="text-volt">CELL</span>
            </span>
            <span className="mt-1 block text-[11px] font-semibold text-mute">Assistência técnica em Curitiba</span>
          </span>
        </header>

        <div className="animate-rise mt-3 flex min-h-0 flex-1 justify-center [animation-delay:80ms]">
          <VideoAssistencia src={temVideo ? VIDEO : null} poster={POSTER} className="aspect-[9/16] h-full max-w-full" />
        </div>

        <div className="animate-rise shrink-0 text-center [animation-delay:160ms]">
          <h1 className="font-display mt-4 text-[27px] leading-[0.95] font-black uppercase min-[380px]:text-[30px] lg:text-[34px]">
            Tela trincada, quebrada
            <br />
            ou outro problema?
            <span className="mt-1 block text-volt">Você chegou no lugar certo.</span>
          </h1>
          <p className="mt-2 text-[13px] font-semibold text-soft">
            Desconto especial na assistência. <span className="whitespace-nowrap">Escolha como prefere:</span>
          </p>
        </div>

        <div className="animate-rise mt-3 flex shrink-0 flex-col gap-3 [animation-delay:240ms]">
          {OPCOES.map(({ opcao, texto, Icone }, i) => (
            <a
              key={opcao}
              href={WHATSAPP}
              {...ext}
              data-opcao={opcao}
              aria-label={`${opcao}: ${texto}. Abre o WhatsApp`}
              className="cta-pulse group relative block rounded-2xl"
              style={{ animationDelay: `${i}s` }}
            >
              <span aria-hidden className="cta-ring pointer-events-none absolute inset-0 rounded-2xl border-2 border-volt" style={{ animationDelay: `${i}s` }} />
              <span className="cta-face shine flex items-center gap-3 rounded-2xl bg-volt px-3.5 py-3 min-[380px]:gap-3.5 min-[380px]:px-4 text-ink shadow-[0_16px_36px_-16px_oklch(96.7%_0.185_109/0.75),inset_0_-3px_0_oklch(80%_0.17_105)]">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-volt min-[380px]:size-11">
                  <Icone className="size-[22px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="font-display block text-[22px] leading-none font-black whitespace-nowrap uppercase min-[380px]:text-[26px]">{opcao}</span>
                  <span className="mt-1 block text-[12.5px] leading-snug font-semibold text-ink/70">{texto}</span>
                </span>
                <Arrow className="size-5 shrink-0" />
              </span>
            </a>
          ))}
          <p className="flex items-center justify-center gap-1.5 text-[11.5px] text-mute">
            <WhatsApp className="size-3.5 text-[#25d366]" />
            Você fala direto com a loja no WhatsApp
          </p>
        </div>
      </div>

      <footer className="w-full max-w-[440px] border-t border-white/[0.08] py-6 text-center text-[12px] leading-relaxed text-mute">
        <a href={COMO_CHEGAR} {...ext} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-soft transition-colors hover:text-volt">
          <Pin className="size-4 text-volt" />
          Av. Brasília, Novo Mundo, Curitiba
        </a>
        <p>
          {ABERTO}
        </p>
        <p className="mt-4 text-[11px]">
          © 2026 PORTANOVA CELL · Site por{" "}
          <a href="https://www.zhello.com.br" {...ext} className="font-bold text-volt hover:text-white">
            Zhello
          </a>
        </p>
      </footer>
    </main>
  );
}
