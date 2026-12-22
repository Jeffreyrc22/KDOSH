import { site } from "@/config/site";
import { Intro } from "@/components/ui/common";
import { metadata as seo } from "@/lib/seo";
export const metadata = seo(
  "/terminos-y-condiciones",
  "Términos y condiciones",
  "Condiciones de uso del catálogo, las promociones y las solicitudes de valoración estética.",
);
export default function Terms() {
  return (
    <>
      <Intro path="/terminos-y-condiciones" title="Términos y condiciones" />
      <article className="wrap legal">
        <h2>Información estética</h2>
        <p>
          El catálogo de {site.name} tiene carácter informativo. Las fotografías
          editoriales son ilustrativas. No documentan resultados de clientes.{" "}
          {site.disclaimer}
        </p>
        <p>
          Este sitio no proporciona diagnósticos ni sustituye la atención
          médica. La realización de cada procedimiento depende de la evaluación
          previa, la disponibilidad del equipo y las competencias y
          autorizaciones correspondientes.
        </p>
        <h2>Solicitudes y promociones</h2>
        <p>
          Enviar una solicitud no reserva un horario ni genera cobros. El
          establecimiento confirma la cita y comunica precios, disponibilidad y
          condiciones de las promociones por sus canales de atención. Para
          cambiar o cancelar una solicitud, contáctanos directamente.
        </p>
        <h2>Uso del sitio</h2>
        <p>
          Utiliza datos propios y correctos. WhatsApp y tu proveedor de correo
          tienen sus propias condiciones de uso. Para cualquier
          aclaración escribe a <a href={"mailto:" + site.email}>{site.email}</a>
          .
        </p>
      </article>
    </>
  );
}
