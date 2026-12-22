import { z } from "zod";
import { categoryKeys, type Category } from "@/config/site";
export type Option = {
  preview: { src: string; alt: string };
  medicalAssessment?: boolean;
  name: string;
  slug: string;
  categories: Category[];
};
export function today() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Bogota",
  }).format(new Date());
}
const contact = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Escribe tu nombre completo.")
    .max(80, "Usa hasta 80 caracteres.")
    .regex(/^[\p{L}\p{M} .'’-]+$/u, "Revisa tu nombre.")
    .regex(/\p{L}/u, "Escribe tu nombre."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d ()-]{7,22}$/, "Escribe un teléfono válido.")
    .refine(
      (v) => /^\d{7,15}$/.test(v.replace(/\D/g, "")),
      "El número debe tener de 7 a 15 dígitos.",
    ),
  consent: z
    .boolean()
    .refine(Boolean, "Debes autorizar el uso de tus datos para continuar."),
  email: z
    .string()
    .trim()
    .max(150, "Usa hasta 150 caracteres.")
    .pipe(z.union([z.literal(""), z.email("Revisa tu correo electrónico.")])),
});
export function schema(options?: Option[]) {
  const fields = options
    ? {
        category: z
          .string()
          .refine(
            (c) => categoryKeys.some((k) => k === c),
            "Selecciona una categoría.",
          ),
        treatment: z.string().min(1, "Selecciona un tratamiento."),
        date: z.iso
          .date("Elige una fecha válida.")
          .refine((d) => d >= today(), "Elige hoy o una fecha posterior."),
        shift: z
          .string()
          .refine(
            (v) => ["Mañana", "Tarde"].includes(v),
            "Selecciona una jornada.",
          ),
      }
    : {
        category: z.string(),
        treatment: z.string(),
        date: z.string(),
        shift: z.string(),
      };
  return contact
    .extend({
      ...fields,
      subject: options
        ? z.string().optional()
        : z
            .string()
            .refine(
              (v) => subjects.includes(v),
              "Selecciona el motivo de tu consulta.",
            ),
    })
    .superRefine((data, ctx) => {
      if (
        options &&
        data.treatment &&
        !options.some(
          (o) =>
            o.slug === data.treatment &&
            o.categories.some((c) => c === data.category),
        )
      )
        ctx.addIssue({
          code: "custom",
          path: ["treatment"],
          message: "Elige un tratamiento de esta categoría.",
        });
    });
}
export const subjects = [
  "Información sobre tratamientos",
  "Precios y promociones",
  "Horarios y ubicación",
  "Consultar una solicitud",
];
