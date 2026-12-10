/**
 * Recepción del formulario de contacto.
 *
 * Envío por email mediante Resend (https://resend.com) si están configuradas
 * RESEND_API_KEY y CONTACT_TO_EMAIL. Si no, responde `fallback: true` y el
 * formulario ofrece enviar la consulta por WhatsApp / Instagram, de modo que
 * ninguna consulta se pierde mientras el email no esté configurado.
 */

const AREAS = { psicologia: "Psicología", orientacion: "Orientación" } as const;

// Límite simple en memoria (por instancia) para frenar abuso.
const hits = new Map<string, { n: number; t: number }>();
function limited(ip: string) {
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || now - rec.t > 10 * 60_000) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  rec.n += 1;
  return rec.n > 5;
}

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Solicitud inválida." }, { status: 400 });
  }

  // Honeypot: los bots completan el campo oculto.
  if (clean(body.web, 200)) return Response.json({ ok: true });

  const nombre = clean(body.nombre, 80);
  const contacto = clean(body.contacto, 120);
  const mensaje = clean(body.mensaje, 1500);
  const localidad = clean(body.localidad, 80);
  const modalidad = clean(body.modalidad, 40);
  const area = body.area === "orientacion" ? "orientacion" : "psicologia";
  const privacidad = body.privacidad === "on" || body.privacidad === true;

  if (nombre.length < 2 || contacto.length < 6 || mensaje.length < 10 || !privacidad) {
    return Response.json({ ok: false, error: "Revisá los campos obligatorios y la aceptación del aviso de privacidad." }, { status: 422 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return Response.json({ ok: false, error: "Recibimos varios mensajes seguidos. Probá en unos minutos." }, { status: 429 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Web Eleonora Pusineri <onboarding@resend.dev>";
  if (!key || !to) {
    return Response.json({ ok: false, fallback: true }, { status: 503 });
  }

  const subject = `Nueva consulta web · ${AREAS[area]} · ${nombre}`;
  const rows: [string, string][] = [
    ["Área", AREAS[area]],
    ["Nombre", nombre],
    ["Contacto", contacto],
    ["Modalidad", modalidad || "—"],
    ["Localidad", localidad || "—"],
  ];
  const html = `<div style="font-family:Georgia,serif;color:#2f2925;max-width:560px">
    <h2 style="font-weight:normal">${esc(subject)}</h2>
    <table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#66564c">${k}</td><td style="padding:4px 0">${esc(v)}</td></tr>`).join("")}
    </table>
    <p style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;white-space:pre-wrap;margin-top:20px">${esc(mensaje)}</p>
  </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\n${mensaje}`,
        ...(contacto.includes("@") ? { reply_to: contacto } : {}),
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}`);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, fallback: true }, { status: 502 });
  }
}
