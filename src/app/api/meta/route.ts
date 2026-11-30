import { PIXEL_ID } from "@/lib/loja";

const EVENTOS = new Set(["PageView", "Contact"]);

/** API de Conversões do Meta: repete no servidor o evento que o Pixel mandou do navegador. */
export async function POST(req: Request) {
  const token = process.env.META_CAPI_TOKEN;
  if (!token) return new Response(null, { status: 204 });

  let corpo: { evento?: unknown; id?: unknown; url?: unknown; opcao?: unknown };
  try {
    corpo = await req.json();
  } catch {
    return new Response(null, { status: 400 });
  }
  const { evento, id, url, opcao } = corpo;
  if (typeof evento !== "string" || !EVENTOS.has(evento)) return new Response(null, { status: 400 });
  if (typeof id !== "string" || id.length > 64) return new Response(null, { status: 400 });
  const contentName = typeof opcao === "string" && opcao.length <= 60 ? opcao : undefined;
  const origem = typeof url === "string" && /^https?:\/\//.test(url) ? url.slice(0, 500) : undefined;

  const cookies = Object.fromEntries(
    (req.headers.get("cookie") ?? "").split(";").map((c) => {
      const [k, ...v] = c.trim().split("=");
      return [k, v.join("=")];
    }),
  );
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

  const resp = await fetch(`https://graph.facebook.com/v21.0/${PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      data: [
        {
          event_name: evento,
          event_time: Math.floor(Date.now() / 1000),
          event_id: id,
          action_source: "website",
          event_source_url: origem,
          user_data: {
            client_ip_address: ip,
            client_user_agent: req.headers.get("user-agent") ?? undefined,
            fbp: cookies._fbp || undefined,
            fbc: cookies._fbc || undefined,
          },
          custom_data: contentName ? { content_name: contentName } : undefined,
        },
      ],
    }),
  }).catch(() => null);

  if (!resp?.ok) console.error("meta capi", resp?.status, await resp?.text().catch(() => ""));
  return new Response(null, { status: 204 });
}
