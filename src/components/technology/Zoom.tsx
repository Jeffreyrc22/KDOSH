"use client";
import Image from "next/image";
import { useRef } from "react";
import { Maximize2, X } from "lucide-react";
export default function Zoom({ src, alt }: { src: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="zoom"
        aria-label={"Ampliar imagen. " + alt}
        onClick={() => dialog.current?.showModal()}
      >
        <Image
          width={615}
          height={615}
          src={src}
          alt={alt}
          sizes="(max-width:760px) 92vw, 500px"
        />
        <Maximize2 />
      </button>
      <dialog
        className="lightbox"
        ref={dialog}
        onClick={() => dialog.current?.close()}
        aria-label={alt}
      >
        <button aria-label="Cerrar imagen">
          <X />
        </button>
        <Image src={src} width={615} height={615} alt={alt} quality={90} />
      </dialog>
    </>
  );
}
