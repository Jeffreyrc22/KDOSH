"use client";
import { useState } from "react";
import { Mail, Copy, LoaderCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema, subjects, today, type Option } from "@/lib/validations";
import { site, categories, categoryKeys, type Category } from "@/config/site";
import { whatsapp } from "@/lib/whatsapp";
import { WhatsIcon } from "../ui/common";

type Draft = { url: string; subject: string; body: string };
function EmailHelp({ draft }: { draft: Draft }) {
  const [copy, setCopy] = useState<"idle" | "copied" | "manual">("idle");
  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(draft.body);
      setCopy("copied");
    } catch {
      setCopy("manual");
    }
  }
  return (
    <div className="draft-help" ref={reveal}>
      <p role="status">
        <strong>Borrador preparado.</strong> Revisa el mensaje y pulsa Enviar en
        tu aplicación de correo.
      </p>
      <p>
        Si no se abrió,{" "}
        <a className="underline" href={draft.url}>
          vuelve a intentarlo
        </a>{" "}
        o copia el mensaje y envíalo a <strong>{site.email}</strong> con el
        asunto «{draft.subject}».
      </p>
      <button className="copy-message" type="button" onClick={copyMessage}>
        <Copy size={16} aria-hidden="true" /> Copiar mensaje
      </button>
      <div role="status">
        {copy === "copied" && "Mensaje copiado."}
        {copy === "manual" && (
          <label>
            Selecciona y copia el mensaje
            <textarea
              readOnly
              rows={7}
              value={draft.body}
              onFocus={(e) => e.target.select()}
            />
          </label>
        )}
      </div>
    </div>
  );
}
function reveal(element: HTMLElement | null) {
  element?.scrollIntoView({ block: "nearest" });
}
export default function Request({
  options,
  initial,
  defaultPreview,
  children,
}: {
  options?: Option[];
  initial?: string;
  defaultPreview?: Option["preview"];
  children?: React.ReactNode;
}) {
  const selected = options?.find((o) => o.slug === initial);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [url, setUrl] = useState("");
  const [sending, setSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );
  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema(options)),
    defaultValues: {
      category: selected?.categories[0] ?? "",
      treatment: selected?.slug ?? "",
      shift: "",
      email: "",
      date: "",
      subject: "",
      name: "",
      phone: "",
      consent: false,
    },
  });
  const category = useWatch({ control, name: "category" });
  const treatment = useWatch({ control, name: "treatment" });
  const chosen = options?.find((o) => o.slug === treatment);
  const attrs = (key: Parameters<typeof register>[0]) => ({
    ...register(key),
    id: key,
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? key + "-error" : undefined,
  });
  const error = (key: Parameters<typeof register>[0]) =>
    errors[key] && (
      <span className="error" id={key + "-error"} role="alert">
        {errors[key]?.message}
      </span>
    );
  const submit = handleSubmit(async (data, event) => {
    const channel = (
      event?.nativeEvent as SubmitEvent
    )?.submitter?.getAttribute("value");
    const assessment = chosen?.medicalAssessment
      ? "valoración médica"
      : "valoración estética";
    const lines = [
      "Hola, " +
        site.name +
        ". Me gustaría " +
        (options ? "solicitar una " + assessment + "." : "hacer una consulta."),
      "",
      "Nombre: " + data.name,
      "Número de contacto: " + data.phone,
      ...(data.email ? ["Correo: " + data.email] : []),
    ];
    if (options)
      lines.push(
        "Categoría: " + categories[data.category as Category],
        "Tratamiento de interés: " + chosen?.name,
        "Fecha preferida: " + data.date?.split("-").reverse().join("/"),
        "Jornada: " + data.shift,
        "",
        "Quedo pendiente de la confirmación de disponibilidad. Muchas gracias.",
      );
    else lines.push("Motivo: " + data.subject, "", "Gracias por su atención.");
    if (channel !== "whatsapp") {
      const subject = options
        ? "Solicitud de " + assessment
        : "Consulta · " + data.subject;
      const body = lines.join("\r\n");
      setUrl("");
      setDraft(null);
      setSendStatus("idle");
      setSending(true);
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...data,
            subject,
            message: body,
            kind: options ? "valoracion" : "consulta",
          }),
        });
        if (!response.ok) throw new Error("No se pudo enviar la solicitud");
        setSendStatus("success");
      } catch {
        setSendStatus("error");
      } finally {
        setSending(false);
      }
      return;
    }
    setDraft(null);
    const link = whatsapp(lines.join("\n"));
    setUrl(link);
    window.open(link, "_blank", "noopener,noreferrer");
  });
  const form = (
    <form
      method="post"
      onSubmit={submit}
      noValidate
      onChange={() => {
        setUrl("");
        setDraft(null);
        setSendStatus("idle");
      }}
      className="request"
      autoComplete="on"
    >
      <label>
        Nombre completo
        <input {...attrs("name")} autoComplete="name" maxLength={80} />
        {error("name")}
      </label>
      <label>
        Número de contacto
        <input
          type="tel"
          autoComplete="tel"
          maxLength={22}
          {...attrs("phone")}
        />
        {error("phone")}
      </label>
      <label className="wide">
        Correo electrónico (opcional)
        <input
          type="email"
          autoComplete="email"
          maxLength={150}
          {...attrs("email")}
        />
        {error("email")}
      </label>
      {options ? (
        <>
          <label>
            Categoría de tratamiento
            <select
              {...attrs("category")}
              onChange={(e) => {
                setValue("category", e.target.value, { shouldValidate: true });
                setValue("treatment", "");
              }}
            >
              <option value="">Selecciona</option>
              {categoryKeys.map((k) => (
                <option key={k} value={k}>
                  {categories[k]}
                </option>
              ))}
            </select>
            {error("category")}
          </label>
          <label>
            Tratamiento de interés
            <span className="treatment-choice">
              <select {...attrs("treatment")}>
                <option value="">
                  {category ? "Selecciona" : "Elige la categoría"}
                </option>
                {options
                  .filter((o) => o.categories.some((k) => k === category))
                  .map((o) => (
                    <option key={o.slug} value={o.slug}>
                      {o.name}
                    </option>
                  ))}
              </select>
              {chosen && <span aria-hidden="true">{chosen.name}</span>}
            </span>
            {error("treatment")}
          </label>
          {chosen?.medicalAssessment && (
            <div className="wide text-sm" role="note">
              El plasma facial requiere valoración médica previa. Con este
              formulario solicitas la valoración. El profesional responsable
              determinará si el procedimiento es adecuado para ti.
            </div>
          )}
          <label>
            Fecha preferida
            <input
              type="date"
              min={today()}
              onFocus={(e) => (e.currentTarget.min = today())}
              {...attrs("date")}
            />
            {error("date")}
          </label>
          <label>
            Jornada preferida
            <select {...attrs("shift")}>
              <option value="">Selecciona</option>
              <option>Mañana</option>
              <option>Tarde</option>
            </select>
            {error("shift")}
          </label>
        </>
      ) : (
        <label className="wide">
          Motivo de consulta
          <select {...attrs("subject")}>
            <option value="">Selecciona</option>
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          {error("subject")}
        </label>
      )}
      <div className="wide">
        <label className="consent">
          <input type="checkbox" {...attrs("consent")} />
          <span>
            Autorizo el tratamiento de mis datos de contacto para gestionar esta
            solicitud por el canal que elija, según la{" "}
            <Link
              className="underline"
              href="/politica-de-privacidad"
              target="_blank"
            >
              política de privacidad
            </Link>
            .
          </span>
        </label>
        {error("consent")}
      </div>
      <div className="wide request-send">
        <div className="request-actions">
          <button className="btn" type="submit" value="email" disabled={sending}>
            {sending ? (
              <LoaderCircle size={20} aria-hidden="true" className="spin" />
            ) : (
              <Mail size={20} aria-hidden="true" />
            )} Enviar consulta
          </button>
          <button
            className="btn request-whatsapp"
            type="submit"
            value="whatsapp"
          >
            <WhatsIcon /> WhatsApp
          </button>
        </div>
        {!draft && !url && (
          <p className="text-sm mt-4">
            Tu solicitud se enviará directamente al equipo. Evita incluir
            información médica.
          </p>
        )}
        {sendStatus === "success" && (
          <p role="status" className="draft-help">
            <strong>Solicitud enviada.</strong> Hemos recibido tus datos y te
            responderemos pronto.
          </p>
        )}
        {sendStatus === "error" && (
          <p role="alert" className="draft-help">
            No pudimos enviar la solicitud. Inténtalo de nuevo en unos minutos
            o contáctanos por WhatsApp.
          </p>
        )}
        {draft && <EmailHelp draft={draft} />}
        {url && (
          <p role="status" className="draft-help" ref={reveal}>
            Mensaje preparado. Si no se abrió la aplicación,{" "}
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              abre WhatsApp aquí
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
  if (!defaultPreview) return form;
  const preview = chosen?.preview ?? defaultPreview;
  return (
    <div className="book">
      <div className="book-intro">
        {children}
        <Image
          src={preview.src}
          alt={preview.alt}
          width={500}
          height={500}
          sizes="(min-width:941px) 35vw, 1px"
        />
      </div>
      {form}
    </div>
  );
}
