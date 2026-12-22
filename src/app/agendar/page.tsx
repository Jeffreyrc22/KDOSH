import { bookingOptions, imagePath, photos } from "@/data/treatments";
import { Crumbs } from "@/components/ui/common";
import { metadata as seo } from "@/lib/seo";
import Request from "@/components/booking/Request";
const description =
  "Elige el tratamiento y la fecha que prefieres. Envía tu solicitud por correo o WhatsApp y espera nuestra confirmación de la cita.";
export const metadata = seo("/agendar", "Agenda tu valoración", description);
export default async function Booking({
  searchParams,
}: {
  searchParams: Promise<{ tratamiento?: string }>;
}) {
  const { tratamiento } = await searchParams;
  return (
    <div className="wrap">
      <Crumbs items={[["/agendar", "Agenda tu valoración"]]} />
      <Request
        key={tratamiento}
        options={bookingOptions}
        initial={tratamiento}
        defaultPreview={{ src: imagePath("serum"), alt: photos.serum }}
      >
        <span className="kicker">Atención personalizada</span>
        <h1>
          Agenda tu <em>valoración</em>
        </h1>
        <p>{description}</p>
      </Request>
    </div>
  );
}
