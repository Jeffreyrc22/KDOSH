"use client";
import { usePathname } from "next/navigation";
import { whatsapp, aboutTreatment } from "@/lib/whatsapp";
import { WhatsIcon } from "../ui/common";
import { launch } from "@/config/campaigns";
export default function Float({ names }: { names: Record<string, string> }) {
  const path = usePathname();
  const name = names[path];
  const msg = name
    ? aboutTreatment(name)
    : path === "/promociones" && launch.enabled
      ? launch.message
      : undefined;
  return (
    <a
      href={whatsapp(msg)}
      aria-label="Consultar por WhatsApp"
      className="floating"
      target="_blank"
      rel="noreferrer"
    >
      <WhatsIcon />
    </a>
  );
}
