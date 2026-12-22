import { NextResponse } from "next/server";
import { z } from "zod";
import { site } from "@/config/site";
import { getCloudflareContext } from "@opennextjs/cloudflare";

const requestSchema = z.object({
  name: z.string().trim().min(3).max(80),
  phone: z.string().trim().min(7).max(22),
  email: z.union([z.literal(""), z.email()]).optional().default(""),
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(20).max(3000),
  consent: z.literal(true),
  kind: z.enum(["consulta", "valoracion"]),
});

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[
        character
      ] ?? character,
  );
}

function renderEmail(payload: z.infer<typeof requestSchema>) {
  const name = escapeHtml(payload.name);
  const phone = escapeHtml(payload.phone);
  const email = escapeHtml(payload.email || "No indicado");
  const subject = escapeHtml(payload.subject);
  const message = escapeHtml(payload.message).replace(/\r?\n/g, "<br />");
  const title = payload.kind === "valoracion" ? "Nueva solicitud de valoración" : "Nueva consulta desde la web";
  return `
    <div style="margin:0;background:#f7f3ed;padding:32px 16px;font-family:Arial,sans-serif;color:#24211e">
      <div style="max-width:640px;margin:0 auto;background:#fff;border:1px solid #e6d8c4;border-radius:16px;overflow:hidden">
        <div style="background:#171513;padding:28px 32px;color:#e4bc70">
          <div style="font-size:12px;letter-spacing:3px;text-transform:uppercase">Karina Caballero &amp; Asociados</div>
          <h1 style="margin:14px 0 0;font-family:Georgia,serif;font-size:28px;font-weight:400;color:#fff">${title}</h1>
        </div>
        <div style="padding:30px 32px">
          <p style="margin:0 0 22px;font-size:16px;line-height:1.6">Se recibió una solicitud desde el formulario de la página web.</p>
          <table style="width:100%;border-collapse:collapse;font-size:15px;line-height:1.5">
            <tr><td style="padding:10px 0;color:#80633a;width:38%"><strong>Nombre</strong></td><td style="padding:10px 0">${name}</td></tr>
            <tr><td style="padding:10px 0;color:#80633a"><strong>Teléfono</strong></td><td style="padding:10px 0"><a href="tel:${phone.replace(/[^+\d]/g, "")}" style="color:#24211e">${phone}</a></td></tr>
            <tr><td style="padding:10px 0;color:#80633a"><strong>Correo</strong></td><td style="padding:10px 0"><a href="mailto:${email}" style="color:#24211e">${email}</a></td></tr>
            <tr><td style="padding:10px 0;color:#80633a"><strong>Motivo</strong></td><td style="padding:10px 0">${subject}</td></tr>
          </table>
          <div style="margin-top:22px;padding:18px;background:#f7f3ed;border-radius:10px;font-size:15px;line-height:1.6">${message}</div>
          <div style="margin-top:26px"><a href="mailto:${email}" style="display:inline-block;background:#c99b4d;color:#fff;text-decoration:none;padding:12px 20px;border-radius:24px;font-weight:bold">Responder al solicitante</a></div>
        </div>
        <div style="padding:18px 32px;border-top:1px solid #eee6dc;color:#806f5d;font-size:12px">Mensaje automático del sitio web. No incluye información clínica.</div>
      </div>
    </div>`;
}

export async function POST(request: Request) {
  try {
    const payload = requestSchema.parse(await request.json());
    let apiKey = process.env.RESEND_API_KEY;
    let sender = process.env.RESEND_FROM;
    try {
      const cloudflareEnv = getCloudflareContext().env as CloudflareEnv & {
        RESEND_API_KEY?: string;
        RESEND_FROM?: string;
      };
      apiKey ??= cloudflareEnv.RESEND_API_KEY;
      sender ??= cloudflareEnv.RESEND_FROM;
    } catch {
      // Local Next.js development can run without a Cloudflare context.
    }
    if (!apiKey) {
      return NextResponse.json(
        { error: "El servicio de correo no está configurado." },
        { status: 503 },
      );
    }

    const title = payload.kind === "valoracion" ? "Nueva solicitud de valoración" : "Nueva consulta desde la web";
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender ?? "Karina Caballero & Asociados <onboarding@resend.dev>",
        to: [site.email],
        reply_to: payload.email || undefined,
        subject: `${title} · ${payload.name}`,
        text: payload.message,
        html: renderEmail(payload),
      }),
    });

    if (!response.ok) {
      console.error("Resend rejected contact email", response.status);
      return NextResponse.json(
        { error: "El proveedor de correo rechazó el mensaje." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
  }
}
