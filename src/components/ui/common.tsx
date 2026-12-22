import Link from "next/link";
import { ArrowRight, CalendarDays, ChevronRight } from "lucide-react";
import { base } from "@/lib/seo";
import { whatsapp } from "@/lib/whatsapp";
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function Agenda({
  slug = "",
  outline = false,
}: {
  slug?: string;
  outline?: boolean;
}) {
  return (
    <Link
      href={"/agendar" + (slug ? "?tratamiento=" + slug : "")}
      className={"btn " + (outline ? "outline-btn" : "")}
    >
      <CalendarDays size={18} strokeWidth={1.6} />
      Agenda tu valoración
    </Link>
  );
}
export function WhatsIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      width="24"
      height="24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M16 1.5a14.4 14.4 0 0 0-12.5 21.6L1.4 31l8-2.1A14.4 14.4 0 1 0 16 1.5Zm0 2.5a12 12 0 1 1-6.2 22.2l-4.9 1.3 1.3-4.8A12 12 0 0 1 16 4Z"
      />
      <path d="M11.1 9c-.7 0-2.5 1.6-2.5 3.8 0 3.2 4.5 8.7 9.7 10.1 3.2.9 5.4-1.2 5.2-3.3 0-.5-3.7-2.3-4.1-2.2-.6.2-1.4 2.1-2 2-1.5-.4-4.8-3-5.1-4.5-.1-.4 1.7-1.5 1.5-2.2L12.5 9.5c-.2-.5-.8-.5-1.4-.5Z" />
    </svg>
  );
}
export function WhatsLink({
  message,
  children,
}: {
  message?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      className="btn"
      href={whatsapp(message)}
      target="_blank"
      rel="noreferrer"
    >
      <WhatsIcon />
      {children}
    </a>
  );
}
export function More({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link className="more" href={href}>
      {children}
      <ArrowRight size={20} />
    </Link>
  );
}
export function Crumbs({ items }: { items: [string, string][] }) {
  const all = [["/", "Inicio"], ...items];
  return (
    <nav className="crumbs" aria-label="Ruta de navegación">
      {all.map(([url, title], i) =>
        i === all.length - 1 ? (
          <span key={url} aria-current="page">
            {title}
          </span>
        ) : (
          <span key={url}>
            <Link href={url}>{title}</Link>
            <ChevronRight size={13} />
          </span>
        ),
      )}
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: all.map(([url, name], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: new URL(url, base).href,
          })),
        }}
      />
    </nav>
  );
}
export function Intro({
  title,
  path,
  desc,
  sub = false,
}: {
  title: string;
  path: string;
  desc?: string;
  sub?: boolean;
}) {
  return (
    <div className="wrap intro">
      <Crumbs
        items={
          sub
            ? [
                ["/tratamientos", "Tratamientos"],
                [path, title],
              ]
            : [[path, title]]
        }
      />
      <h1>{title}</h1>
      {desc && <p>{desc}</p>}
    </div>
  );
}
