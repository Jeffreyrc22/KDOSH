import { technologies, modalities, type Tech } from "@/data/technologies";
import { treatments } from "@/data/treatments";
import { metadata as seo } from "@/lib/seo";
import { Intro } from "@/components/ui/common";
import Link from "next/link";
import Zoom from "@/components/technology/Zoom";
export const metadata = seo(
  "/tecnologia",
  "Tecnología y aparatología",
  "Conoce TENSAMAX, los equipos láser, las seis modalidades de la plataforma corporal y los equipos de higiene facial.",
);
export default function Technology() {
  return (
    <>
      <Intro
        title="Tecnología y aparatología"
        path="/tecnologia"
        desc="Conoce las herramientas que acompañan cada protocolo. Las imágenes son ilustrativas y no representan los modelos exactos del centro."
      />
      <div className="wrap">
        <nav aria-label="Equipos y tecnologías" className="tech-nav">
          {Object.entries(technologies).map(([key, tech]) => (
            <a key={key} href={"#" + key}>
              {tech.name}
            </a>
          ))}
        </nav>
        {(Object.keys(technologies) as Tech[]).map((k) => {
          const tech = technologies[k];
          return (
            <section key={k} id={k} className="split section device">
              <Zoom
                src={"/images/technology/" + tech.image + ".webp"}
                alt={tech.alt}
              />
              <div>
                <span className="kicker">{tech.subtitle}</span>
                <h2>{tech.name}</h2>
                <p>{tech.description}</p>
                {k === "multi" && (
                  <ol className="list-decimal pl-5 space-y-2 mb-6">
                    {modalities.map(([name, description]) => (
                      <li key={name}>
                        <strong>{name}. </strong>
                        {description}
                      </li>
                    ))}
                  </ol>
                )}
                <h3>Tratamientos asociados</h3>
                <div className="flex flex-wrap gap-x-5 gap-y-3 mt-4 text-sm">
                  {treatments
                    .filter((t) => t.technologies.includes(k))
                    .map((t) => (
                      <Link
                        className="underline underline-offset-4"
                        key={t.slug}
                        href={"/tratamientos/" + t.slug}
                      >
                        {t.name}
                      </Link>
                    ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
