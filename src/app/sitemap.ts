import { base } from "@/lib/seo";
import { nav, categoryKeys } from "@/config/site";
import { treatments } from "@/data/treatments";
export default function sitemap() {
  return [
    ...nav.map(([path]) => path),
    "/agendar",
    "/politica-de-privacidad",
    "/terminos-y-condiciones",
    ...[...categoryKeys, ...treatments.map((t) => t.slug)].map(
      (s) => "/tratamientos/" + s,
    ),
  ].map((path) => ({ url: new URL(path, base).href }));
}
