import { site } from "@/config/site";
import { Intro } from "@/components/ui/common";
import { metadata as seo } from "@/lib/seo";
export const metadata = seo(
  "/politica-de-privacidad",
  "Política de privacidad",
  "Cómo se gestionan los datos de contacto en las consultas y solicitudes de valoración por correo o WhatsApp.",
);
export default function Privacy() {
  return (
    <>
      <Intro path="/politica-de-privacidad" title="Política de privacidad" />
      <article className="wrap legal">
        <h2>Responsable y finalidad</h2>
        <p>
          {site.name} utiliza los datos que compartes voluntariamente para
          responder a tus consultas, coordinar la valoración y confirmar
          disponibilidad. No usamos estos datos para campañas de publicidad.
        </p>
        <h2>Datos y canales</h2>
        <p>
          Solicitamos tu nombre y teléfono. El correo de contacto es opcional.
          Para consultas incluimos el motivo y para valoraciones, el
          tratamiento, la fecha y la jornada que prefieres. No incluyas
          información clínica, diagnósticos ni fotografías.
        </p>
        <p>
          El formulario prepara un borrador en tu dispositivo. El enlace que
          abre tu aplicación de correo o WhatsApp incluye los datos del
          formulario y puede quedar en el historial. Si copias el mensaje,
          también quedará en el portapapeles. Cada servicio aplica su propia
          política de privacidad. Para hacernos llegar tu solicitud debes
          enviarla desde la aplicación.
        </p>
        <h2>Conservación y derechos</h2>
        <p>
          La web no mantiene una base de datos de solicitudes. El proveedor de
          alojamiento puede registrar datos técnicos de las visitas. Los
          mensajes se gestionan en los canales de atención durante el tiempo
          necesario para responder y cumplir las obligaciones aplicables.
        </p>
        <p>
          Para conocer, actualizar o corregir tus datos, solicitar prueba de la
          autorización, revocarla o pedir la supresión cuando proceda, escribe a{" "}
          <a href={"mailto:" + site.email}>{site.email}</a>. Puedes presentar
          una consulta o reclamo y acudir a la Superintendencia de Industria y
          Comercio conforme al trámite aplicable.
        </p>
      </article>
    </>
  );
}
