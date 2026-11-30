import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata, Viewport } from "next";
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

// Ocupa a tela toda no iPhone; os env(safe-area-inset-*) abaixo seguram o conteúdo longe do entalhe e da barra.
export const viewport: Viewport = { themeColor: "#050505", width: "device-width", initialScale: 1, viewportFit: "cover" };

/*
 * Vídeo de 18s com voz. Sem o arquivo em public/video, o build mostra só o poster
 * (ou a foto real da bancada), sem pedir um arquivo que não existe.
 */
const VIDEO = "/video/assistencia.mp4";
const temVideo = existsSync(join(process.cwd(), "public", VIDEO));
const POSTER_VIDEO = "/video/assistencia-poster.webp";
const POSTER = existsSync(join(process.cwd(), "public", POSTER_VIDEO)) ? POSTER_VIDEO : "/img/portanova-assistencia.webp";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

// O link curto do WhatsApp (wa.me/message) não aceita texto pronto; o content_name do Pixel separa as duas opções.
// "onde" repete o rótulo que o vídeo mostra em cada opção.
const OPCOES = [
  { opcao: "Assistência técnica", linhas: ["Assistência", "técnica"], onde: "Na loja", texto: "Conserto na nossa loja da Av. Brasília", Icone: Loja },
  { opcao: "Assistência até você", linhas: ["Assistência", "até você"], onde: "Na sua casa", texto: "Buscamos, consertamos e levamos de volta", Icone: Casa },
];

const ABERTO = HORARIOS.filter((h) => h.hora !== "Fechado")
  .map((h) => `${h.dia}, ${h.hora.replace("–", " às ")}`)
  .join(" · ");

/**
 * As duas opções. No celular ficam lado a lado logo abaixo do vídeo (que termina apontando
 * pra elas); no computador viram duas linhas largas ao lado do vídeo.
 */
function Botoes() {
  return (
    <div className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-3">
      {OPCOES.map(({ opcao, linhas, onde, texto, Icone }, i) => (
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
          <span className="cta-face shine block rounded-2xl bg-volt text-ink shadow-[0_14px_32px_-14px_oklch(96.7%_0.185_109/0.8),inset_0_-3px_0_oklch(80%_0.17_105)]">
            {/* Celular: bloco compacto, título em duas linhas. */}
            <span className="flex flex-col px-3 pt-2.5 pb-3 lg:hidden">
              <span className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[10.5px] font-extrabold tracking-[0.08em] uppercase">
                  <span className="grid size-6 place-items-center rounded-full bg-ink text-volt">
                    <Icone className="size-3.5" />
                  </span>
                  {onde}
                </span>
                <Arrow className="size-4" />
              </span>
              <span className="font-display mt-2 block text-[23px] leading-[1.02] font-black uppercase min-[380px]:text-[25px]">
                {linhas[0]}
                <br />
                {linhas[1]}
              </span>
            </span>
            {/* Computador: linha larga com o que acontece em cada opção. */}
            <span className="hidden items-center gap-4 px-5 py-4 lg:flex">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-volt">
                <Icone className="size-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-extrabold tracking-[0.1em] text-ink/60 uppercase">{onde}</span>
                <span className="font-display block text-[30px] leading-none font-black uppercase">{opcao}</span>
                <span className="mt-1 block text-[13px] font-semibold text-ink/70">{texto}</span>
              </span>
              <Arrow className="size-6 shrink-0" />
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}

export default function Assistencia() {
  return (
    <main className="relative isolate overflow-x-clip">
      {/* No computador o próprio poster vira uma luz desfocada atrás do vídeo. */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 hidden h-svh opacity-30 lg:block">
        <div className="absolute inset-0 scale-110 bg-cover bg-center blur-3xl" style={{ backgroundImage: `url(${POSTER})` }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,var(--color-ink)_70%)]" />
      </div>

      <section className="flex h-svh min-h-[600px] flex-col px-3 pt-[max(8px,env(safe-area-inset-top))] pb-[max(10px,env(safe-area-inset-bottom))] lg:grid lg:grid-cols-[auto_minmax(0,460px)] lg:content-center lg:justify-center lg:gap-x-16 lg:px-8 lg:py-8 lg:[grid-template-areas:'video_topo'_'video_texto'_'video_botoes'_'video_info']">
        <header className="animate-rise flex shrink-0 items-center justify-center gap-2 pb-2 lg:justify-start lg:pb-0 lg:[grid-area:topo]">
          <Image src="/img/logo-portanova.png" alt="" width={48} height={48} className="size-7 lg:size-11" priority />
          <span className="text-[13px] leading-none font-extrabold tracking-tight lg:text-[17px]">
            PORTANOVA <span className="text-volt">CELL</span>
          </span>
          <span aria-hidden className="h-3 w-px bg-white/20 lg:h-4" />
          <span className="text-[11.5px] leading-none font-semibold text-mute lg:text-[14px]">Assistência técnica</span>
        </header>

        <div className="animate-rise flex min-h-0 flex-1 justify-center [animation-delay:60ms] lg:row-span-4 lg:[grid-area:video]">
          <VideoAssistencia src={temVideo ? VIDEO : null} poster={POSTER} className="aspect-[9/16] h-full max-w-full lg:h-[min(860px,calc(100svh-64px))]" />
        </div>

        {/* O vídeo já fala a frase no celular; ela fica pros leitores de tela e aparece no computador. */}
        <div className="sr-only lg:not-sr-only lg:mt-8 lg:[grid-area:texto]">
          <h1 className="font-display text-[46px] leading-[0.92] font-black uppercase">
            Tela trincada, quebrada ou outro problema? <span className="mt-2 block text-volt">Você chegou no lugar certo.</span>
          </h1>
          <p className="mt-4 text-[17px] text-soft">
            Tem <strong className="font-extrabold text-volt">desconto especial na assistência</strong>. Escolha como prefere ser atendido:
          </p>
        </div>

        <div className="animate-rise mx-auto w-full max-w-[480px] shrink-0 pt-2.5 [animation-delay:140ms] lg:mx-0 lg:max-w-none lg:pt-7 lg:[grid-area:botoes]">
          <Botoes />
          <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-mute lg:mt-3 lg:justify-start lg:text-[13px]">
            <WhatsApp className="size-3.5 text-[#25d366]" />
            Você fala direto com a loja no WhatsApp
          </p>
        </div>

        <div className="hidden text-[14px] text-mute lg:mt-10 lg:block lg:border-t lg:border-white/[0.08] lg:pt-6 lg:[grid-area:info]">
          <a href={COMO_CHEGAR} {...ext} className="inline-flex items-center gap-2 font-semibold text-soft transition-colors hover:text-volt">
            <Pin className="size-4 text-volt" />
            Av. Brasília, Novo Mundo, Curitiba
          </a>
          <p className="mt-1.5 pl-6">{ABERTO}</p>
        </div>
      </section>

      <footer className="mx-auto max-w-[480px] px-4 pt-6 pb-[max(24px,env(safe-area-inset-bottom))] text-center text-[12px] leading-relaxed text-mute lg:max-w-none lg:border-t lg:border-white/[0.08]">
        <div className="lg:hidden">
          <a href={COMO_CHEGAR} {...ext} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-soft transition-colors hover:text-volt">
            <Pin className="size-4 text-volt" />
            Av. Brasília, Novo Mundo, Curitiba
          </a>
          <p>{ABERTO}</p>
        </div>
        <p className="mt-4 text-[11px] lg:mt-0">
          © 2026 PORTANOVA CELL · Site por{" "}
          <a href="https://www.zhello.com.br" {...ext} className="font-bold text-volt hover:text-white">
            Zhello
          </a>
        </p>
      </footer>
    </main>
  );
}
