import Image from "next/image";
import { Plus, Check } from "lucide-react";
import { faqs } from "@/data/faqs";
import { launch } from "@/config/campaigns";
import { More, WhatsLink } from "../ui/common";
import { site } from "@/config/site";
import { Monogram } from "../layout/Brand";
export function FAQ({ contactHref = "/contacto" }: { contactHref?: string }) {
  return (
    <section className="wrap split section faq">
      <div>
        <span className="kicker">Antes de tu visita</span>
        <h2>
          Preguntas <em>frecuentes</em>
        </h2>
        <More href={contactHref}>Hablemos</More>
      </div>
      <div>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={19} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function Campaign({ standalone = false }: { standalone?: boolean }) {
  if (!launch.enabled)
    return standalone ? (
      <section className="wrap section">
        <h2>Consulta las novedades</h2>
        <p>No hay promociones activas en este momento.</p>
        <WhatsLink>Consultar por WhatsApp</WhatsLink>
      </section>
    ) : null;
  return (
    <section className="dark">
      <div className="wrap section split campaign">
        <Image
          src={launch.image}
          alt="Se acerca una sorpresa… Karina Caballero. Campaña de inauguración."
          width={1127}
          height={1138}
          sizes="(max-width:760px) 95vw, 490px"
        />
        <div>
          <span className="kicker">{launch.label}</span>
          <h2>{launch.title}</h2>
          <p>{launch.subtitle}</p>
          <ul>
            {launch.points.map((text) => (
              <li className="flex gap-3 items-start" key={text}>
                <Check size={17} className="mt-1 text-[#e8d3a3]" />
                {text}
              </li>
            ))}
          </ul>
          <WhatsLink message={launch.message}>Consultar promociones</WhatsLink>
        </div>
      </div>
    </section>
  );
}
export function Profile({ full = false }: { full?: boolean }) {
  return (
    <section className="wrap split section profile">
      <div className="portrait">
        {site.portrait ? (
          <Image
            src={site.portrait}
            alt="Retrato de Karina Caballero"
            quality={90}
            fill
            sizes="(max-width:760px) 92vw, 520px"
          />
        ) : (
          <>
            <Image
              fill
              className="still"
              src="/images/treatments/toallas.webp"
              alt="Toallas y cosmética para el cuidado de la piel"
              sizes="(max-width:760px) 92vw, 520px"
            />
            <Monogram />
          </>
        )}
      </div>
      <div>
        <span className="kicker">Karina Caballero</span>
        <h2>
          Experiencia, dedicación y <em>cuidado personalizado.</em>
        </h2>
        <p>
          Karina Caballero es profesional en estética facial y corporal, con
          formación especializada en cosmiatría y armonización facial. Su
          enfoque está orientado a la valoración estética y al diseño de
          protocolos personalizados que respondan a las características y
          necesidades individuales de cada persona.
        </p>
        {full ? (
          <>
            <p>
              Cuenta con experiencia en limpieza facial profunda,
              rejuvenecimiento, hidratación, regeneración cutánea, protocolos
              antimanchas y antiacné, así como tratamientos corporales enfocados
              en el moldeamiento, la adiposidad localizada, la apariencia de la
              celulitis, la flacidez y la reafirmación corporal.
            </p>
            <p>
              Su filosofía de atención integra el cuidado humanizado, la
              valoración individual, la tecnología estética especializada y la
              aplicación de protocolos de bioseguridad.
            </p>
            <p>
              También contempla cuidados estéticos complementarios durante
              procesos de recuperación, sujetos a valoración y autorización
              médica cuando corresponda.
            </p>
          </>
        ) : (
          <More href="/nosotros">Conoce nuestra filosofía</More>
        )}
      </div>
    </section>
  );
}
