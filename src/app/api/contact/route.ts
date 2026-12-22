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

export async function POST(request: Request) {
  try {
    const payload = requestSchema.parse(await request.json());
    let apiKey = process.env.RESEND_API_KEY;
    let sender = process.env.RESEND_FROM;
    try {
      const cloudflareEnv = (await getCloudflareContext({ async: true }))
        .env as CloudflareEnv & {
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

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender ?? "KDOSH Web <onboarding@resend.dev>",
        to: [site.email],
        reply_to: payload.email || undefined,
        subject: `[Web] ${payload.subject}`,
        text: payload.message,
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
