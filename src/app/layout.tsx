import type { Metadata } from "next";
import localFont from "next/font/local";
import { base, organization } from "@/lib/seo";
import { JsonLd } from "@/components/ui/common";
import { Header } from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Float from "@/components/layout/Float";
import { treatments } from "@/data/treatments";
import { categoryNames } from "@/config/site";
import "./globals.css";
import "./collections.css";
const serif = localFont({
  variable: "--serif",
  src: [
    {
      path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2",
      weight: "300 700",
    },
    {
      path: "../../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
});
const sans = localFont({
  variable: "--sans",
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
});
export const metadata: Metadata = { metadataBase: base };
const names = Object.fromEntries(
  [
    ...treatments.map((t) => [t.slug, t.name]),
    ...Object.entries(categoryNames),
  ].map(([slug, name]) => ["/tratamientos/" + slug, name]),
);
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={serif.variable + " " + sans.variable}>
      <body>
        <a className="skip" href="#contenido">
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <Float names={names} />
        <JsonLd data={organization} />
      </body>
    </html>
  );
}
