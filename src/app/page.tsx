import Hero from "@/components/home/Hero";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  HeartHandshake,
  ScanFace,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { site, categories, categoryKeys } from "@/config/site";
import { metadata as seo } from "@/lib/seo";
import { More } from "@/components/ui/common";
import { Campaign, FAQ, Profile } from "@/components/home/sections";
import { imagePath, photos } from "@/data/treatments";
export const metadata = seo(
  "/",
  "Estética facial y corporal",
  site.tagline + " " + site.secondary,
  "/images/branding/cuidado.webp",
);
const benefits = [
  [HeartHandshake, "Atención", "personalizada"],
  [ScanFace, "Tecnología", "especializada"],
  [SlidersHorizontal, "Protocolos", "individualizados"],
  [ShieldCheck, "Enfoque en", "bioseguridad"],
] as const;
export default function Home() {
  return (
    <>
      <Hero />
      <div className="benefits">
        <div className="wrap">
          {benefits.map(([Icon, a, b]) => (
            <div key={a}>
              <Icon strokeWidth={1.25} aria-hidden />
              <span>
                {a} {b}
              </span>
            </div>
          ))}
        </div>
      </div>
      <section
        className="wrap section border-b border-[#d8cdbb]"
        id="especialidades"
      >
        <div className="section-head">
          <div>
            <span className="kicker">Nuestras especialidades</span>
            <h2>
              Tratamientos <em>estéticos</em>
            </h2>
          </div>
          <More href="/tratamientos">Ver catálogo completo</More>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {categoryKeys.map((k, i) => (
            <Link href={"/tratamientos/" + k} key={k} className="tile">
              <Image
                src={imagePath(k)}
                alt={photos[k]}
                fill
                sizes="(max-width:1023px) 45vw, 300px"
              />
              <small>0{i + 1}</small>
              <span>
                {categories[k]}
                <ArrowUpRight size={22} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <Profile />
      <Campaign />
      <section className="tech-teaser">
        <div className="wrap split section">
          <div>
            <span className="kicker">Tecnología estética</span>
            <h2>
              Precisión en <em>cada detalle.</em>
            </h2>
            <p>{site.secondary}</p>
            <More href="/tecnologia">Conoce la aparatología</More>
          </div>
          <Image
            src="/images/technology/multi.webp"
            alt="Cabezales de la plataforma multifuncional"
            width={615}
            height={615}
            sizes="(max-width:760px) 95vw, 560px"
          />
        </div>
      </section>
      <FAQ />
    </>
  );
}
