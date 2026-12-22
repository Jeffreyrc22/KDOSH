import { number, site } from "@/config/site";
export function whatsapp(
  message = "Hola, me gustaría recibir más información sobre los tratamientos disponibles en " +
    site.name,
) {
  return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
}
export function aboutTreatment(name: string) {
  return (
    "Hola, me gustaría recibir más información sobre " +
    name +
    " y solicitar una valoración en " +
    site.name +
    "."
  );
}
