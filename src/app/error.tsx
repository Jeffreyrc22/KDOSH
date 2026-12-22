"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap section">
      <h1>No pudimos cargar esta página</h1>
      <button className="btn my-6 mr-5" onClick={reset}>
        Volver a intentar
      </button>
      <Link href="/">Ir al inicio</Link>
    </div>
  );
}
