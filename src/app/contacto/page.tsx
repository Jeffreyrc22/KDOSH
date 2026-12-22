import Request from "@/components/booking/Request";
import { site, number } from "@/config/site";
import { metadata as seo } from "@/lib/seo";
import { Agenda, Crumbs, WhatsLink } from "@/components/ui/common";
import { Phone, Mail } from "lucide-react";
import Image from "next/image";
import { FAQ } from "@/components/home/sections";
export const metadata = seo(
  "/contacto",
  "Contacto",
  "Habla con Karina Caballero & Asociados por WhatsApp, correo o llamada. Consulta precios, tratamientos y valoraciones.",
);
export default function Contact() {
  return (
    <>
      <div className="wrap">
        <Crumbs items={[["/contacto", "Contacto"]]} />
      </div>
      <div className="wrap contact split">
        <div>
          <span className="kicker">Atención personalizada</span>
          <h1>Contacto</h1>
          <div className="contact-person">
            {site.portrait && (
              <Image
                src={site.portrait}
                alt="Karina Caballero"
                width={88}
                height={88}
              />
            )}
            <div>
              <strong>{site.name}</strong>
              <p>{site.specialty}.</p>
            </div>
          </div>
          <a className="contact-link" href={"tel:+" + number}>
            <Phone size={19} aria-hidden="true" />
            {site.phone}
          </a>
          <a className="contact-link" href={"mailto:" + site.email}>
            <Mail size={19} aria-hidden="true" />
            {site.email}
          </a>
          {[site.city, site.address, site.hours].filter(Boolean).map((x) => (
            <p key={x}>{x}</p>
          ))}
          {site.maps && <a href={site.maps}>Google Maps</a>}
          <div className="flex flex-wrap gap-3 mt-7">
            <WhatsLink>WhatsApp</WhatsLink>
            <Agenda />
          </div>
        </div>
        <div id="consulta">
          <h2>
            Haz una <em>consulta</em>
          </h2>
          <Request />
        </div>
      </div>
      <FAQ contactHref="#consulta" />
    </>
  );
}
