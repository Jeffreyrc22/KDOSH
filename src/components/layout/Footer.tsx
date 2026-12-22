import Link from "next/link";
import { site, nav, number, categoryKeys, categories } from "@/config/site";
import { whatsapp } from "@/lib/whatsapp";
import Brand from "./Brand";
export default function Footer() {
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="footer-cols">
          <div>
            <Brand />
            <p>{site.specialty}.</p>
          </div>
          <div>
            <h2>Explora</h2>
            {nav.map(([url, label]) => (
              <Link key={url} href={url}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h2>Tratamientos</h2>
            {categoryKeys.map((k) => (
              <Link key={k} href={"/tratamientos/" + k}>
                {categories[k]}
              </Link>
            ))}
            <Link href="/agendar">Agendar valoración</Link>
          </div>
          <div>
            <h2>Contacto</h2>
            <a href={"tel:+" + number}>{site.phone}</a>
            <a href={"mailto:" + site.email}>{site.email}</a>
            <a href={whatsapp()} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            {site.instagram && (
              <a href={site.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            )}
            {site.facebook && (
              <a href={site.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
            )}
            {site.tiktok && (
              <a href={site.tiktok} target="_blank" rel="noreferrer">
                TikTok
              </a>
            )}
          </div>
        </div>
        <p className="text-xs mb-6">{site.disclaimer}</p>
        <div className="foot-base">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <Link href="/politica-de-privacidad">Política de privacidad</Link>
          <Link href="/terminos-y-condiciones">Términos y condiciones</Link>
        </div>
      </div>
    </footer>
  );
}
