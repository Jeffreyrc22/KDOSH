import { More } from "@/components/ui/common";
export default function NotFound() {
  return (
    <div className="wrap section">
      <span className="kicker">404</span>
      <h1>Página no encontrada</h1>
      <More href="/">Volver al inicio</More>
    </div>
  );
}
