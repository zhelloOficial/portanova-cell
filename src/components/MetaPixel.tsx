"use client";

import Script from "next/script";
import { useEffect } from "react";
import { PIXEL_ID } from "@/lib/loja";

type Fbq = (...args: unknown[]) => void;

function novoId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
}

/**
 * Manda o evento pelos dois caminhos com o mesmo event_id: o Pixel no navegador e a
 * API de Conversões no servidor (/api/meta). O Meta junta os dois e conta uma vez só,
 * e o do servidor salva o evento quando bloqueador de anúncio derruba o Pixel.
 */
function rastrear(evento: "PageView" | "Contact", opcao?: string) {
  const id = novoId();
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  fbq?.("track", evento, opcao ? { content_name: opcao } : {}, { eventID: id });
  const corpo = JSON.stringify({ evento, id, url: location.href, opcao });
  if (!navigator.sendBeacon?.("/api/meta", new Blob([corpo], { type: "application/json" }))) {
    fetch("/api/meta", { method: "POST", body: corpo, headers: { "content-type": "application/json" }, keepalive: true }).catch(() => {});
  }
}

export function MetaPixel() {
  useEffect(() => {
    rastrear("PageView");
    // Todo botão da página leva pro WhatsApp: clique nele vira Contact.
    // Botão com data-opcao (página /assistencia) manda qual opção a pessoa escolheu.
    const aoClicar = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLElement>("a[href*='wa.me']");
      if (link) rastrear("Contact", link.dataset.opcao);
    };
    document.addEventListener("click", aoClicar, true);
    return () => document.removeEventListener("click", aoClicar, true);
  }, []);

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{ display: "none" }} alt="" src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`} />
      </noscript>
    </>
  );
}
