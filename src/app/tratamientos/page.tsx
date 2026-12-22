import { Intro } from "@/components/ui/common";
import Catalog from "@/components/treatments/Catalog";
import { metadata as seo } from "@/lib/seo";
const description =
  "Explora el catálogo de estética facial y corporal, tecnología láser y cuidados postoperatorios según tu objetivo.";
export const metadata = seo(
  "/tratamientos",
  "Tratamientos estéticos personalizados",
  description,
);
export default function Treatments() {
  return (
    <>
      <Intro title="Tratamientos" path="/tratamientos" desc={description} />
      <Catalog />
    </>
  );
}
