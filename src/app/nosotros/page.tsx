import Image from "next/image";
import { site } from "@/config/site";
import { Profile } from "@/components/home/sections";
import { Agenda, Intro } from "@/components/ui/common";
import { metadata as seo } from "@/lib/seo";
export const metadata = seo(
  "/nosotros",
  "Karina Caballero",
  "Conoce el perfil de Karina Caballero, su formación en cosmiatría y armonización facial y su filosofía de atención.",
  site.portrait || undefined,
);
export default function About() {
  return (
    <>
      <Intro path="/nosotros" title="Nosotros" />
      <Profile full />
      <section className="dark">
        <div className="wrap section philosophy">
          <div>
            <span className="kicker">Karina Caballero &amp; Asociados</span>
            <h2>Nuestra filosofía</h2>
            <div className="principles">
              {[
                [
                  "Atención personalizada",
                  "Escuchamos qué quieres cuidar y valoramos tu piel antes de diseñar un protocolo contigo.",
                ],
                [
                  "Tecnología y especialización",
                  "Seleccionamos el equipo a partir de la zona, las características de tu piel y el objetivo de la valoración.",
                ],
                [
                  "Compromiso con el bienestar",
                  "Dedicamos tiempo a explicar las alternativas, sus límites y el seguimiento. Orientamos hacia atención médica cuando corresponde.",
                ],
                [
                  "Bioseguridad",
                  "La higiene de los espacios de atención, las manos y los elementos de trabajo forma parte del cuidado en cada visita.",
                ],
              ].map(([h, p]) => (
                <div key={h}>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
            <Agenda />
          </div>
          {site.practice && (
            <Image
              src={site.practice}
              alt="Práctica de cuidado estético de la mirada con iluminación de precisión"
              width={608}
              height={1080}
              quality={90}
              sizes="(max-width:760px) 90vw, 430px"
            />
          )}
        </div>
      </section>
    </>
  );
}
