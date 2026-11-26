import type { NextConfig } from "next";

const csp = [
  "default-src 'self'",
  // `unsafe-eval` só no dev: o React usa pra montar a pilha de erro; em produção nunca.
  // Pixel do Meta: o fbevents.js vem do connect.facebook.net e manda os eventos pro www.facebook.com.
  `script-src 'self' 'unsafe-inline' https://connect.facebook.net${process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.facebook.com",
  "font-src 'self'",
  // Mapa da loja: MapLibre baixa estilo, tiles e fontes da OpenFreeMap e roda em worker.
  "connect-src 'self' https://tiles.openfreemap.org https://connect.facebook.net https://www.facebook.com",
  "worker-src 'self' blob:",
  "child-src blob:",
  // O Pixel manda o evento por um formulário dentro de um iframe do www.facebook.com.
  "frame-src https://www.facebook.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' https://www.facebook.com",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
