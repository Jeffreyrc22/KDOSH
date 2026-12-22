import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Agenda, Crumbs, Intro, JsonLd, More } from "@/components/ui/common";
import Catalog from "@/components/treatments/Catalog";
import {
  categoryKeys,
  categoryNames,
  categoryInfo,
  type Category,
} from "@/config/site";
import { metadata as seo, organization, base } from "@/lib/seo";
import { treatments, bySlug, imagePath, photos } from "@/data/treatments";
import { technologies } from "@/data/technologies";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return [...categoryKeys, ...treatments.map((t) => t.slug)].map((slug) => ({
    slug,
  }));
}
function isCategory(slug: string): slug is Category {
  return categoryKeys.some((k) => k === slug);
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    path = "/tratamientos/" + slug;
  if (isCategory(slug))
    return seo(path, categoryNames[slug], categoryInfo[slug], imagePath(slug));
  const t = bySlug(slug);
  if (!t) return notFound();
  return seo(path, t.name, t.shortDescription, imagePath(t.image));
}
export default async function Detail({ params }: Props) {
  const { slug } = await params,
    path = "/tratamientos/" + slug;
  if (isCategory(slug))
    return (
      <>
        <Intro
          title={categoryNames[slug]}
          path={path}
          desc={categoryInfo[slug]}
          sub
        />
        <Catalog initial={slug} />
      </>
    );
  const t = bySlug(slug);
  if (!t) return notFound();
  const category = "/tratamientos/" + t.category;
  return (
    <div className="wrap detail">
      <Crumbs
        items={[
          ["/tratamientos", "Tratamientos"],
          [category, categoryNames[t.category]],
          [path, t.name],
        ]}
      />
      <JsonLd
        data={{
          "@type": "Service",
          name: t.name,
          description: t.shortDescription,
          url: new URL(path, base).href,
          provider: organization,
        }}
      />
      <div className="split">
        <Image
          src={imagePath(t.image)}
          alt={photos[t.image]}
          width={615}
          height={615}
          sizes="(max-width:760px) 95vw, 540px"
        />
        <div>
          <span className="kicker">{categoryNames[t.category]}</span>
          <h1>{t.name}</h1>
          <p>
            {t.shortDescription} {t.description}
          </p>
          <dl>
            <dt>Objetivos estéticos</dt>
            <dd>{t.aestheticGoals.join(" · ")}</dd>
            {t.treatmentAreas.length > 0 && (
              <>
                <dt>Zonas de aplicación</dt>
                <dd>{t.treatmentAreas.join(" · ")}</dd>
              </>
            )}
            <dt>Técnica y tecnología</dt>
            <dd>
              {t.technique ??
                (t.technologies.length
                  ? t.technologies.map((key) => (
                      <Link
                        className="underline mr-4"
                        key={key}
                        href={"/tecnologia#" + key}
                      >
                        {technologies[key].name}
                      </Link>
                    ))
                  : t.requiresMedicalAuthorization
                    ? "Cuidado manual o estético según valoración"
                    : "Se define en la valoración personal.")}
            </dd>
            <dt>Antes de tu visita</dt>
            <dd>{t.considerations}</dd>
          </dl>
          <Agenda slug={slug} />
        </div>
      </div>
      <section className="section">
        <h2>
          {t.medicalAssessment
            ? "Otros tratamientos faciales"
            : "Tratamientos complementarios"}
        </h2>
        <div className="flex flex-wrap gap-x-8">
          {t.relatedTreatments.map(bySlug).map(
            (item) =>
              item && (
                <More key={item.slug} href={"/tratamientos/" + item.slug}>
                  {item.name}
                </More>
              ),
          )}
        </div>
      </section>
    </div>
  );
}
