import { Campaign } from "@/components/home/sections";
import { Intro } from "@/components/ui/common";
import { metadata as seo } from "@/lib/seo";
import { launch } from "@/config/campaigns";
export const metadata = seo(
  "/promociones",
  "Promociones",
  launch.enabled
    ? launch.subtitle
    : "Consulta las novedades en tratamientos estéticos.",
  launch.enabled ? launch.image : undefined,
);
export default function Promotions() {
  return (
    <>
      <Intro title="Promociones" path="/promociones" />
      <Campaign standalone />
    </>
  );
}
