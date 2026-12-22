import Link from "next/link";
import { site } from "@/config/site";
export function Monogram() {
  return (
    <span className="monogram" aria-hidden="true">
      <span />
      <i />
    </span>
  );
}
export default function Brand() {
  return (
    <Link href="/" className="brand">
      <Monogram />
      <span>
        {site.name.split(" & ")[0]}{" "}
        <small>&amp; {site.name.split(" & ")[1]}</small>
      </span>
      <span className="sr-only">Inicio</span>
    </Link>
  );
}
