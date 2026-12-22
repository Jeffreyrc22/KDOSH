"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowDown, ArrowUpRight } from "lucide-react";
import { Agenda, More } from "../ui/common";
import { site } from "@/config/site";
import "./hero.css";

const stories = [
  {
    image: "cuidado",
    alt: "Una gota de sérum sobre la mejilla",
    label: "Estética avanzada · Cosmiatría · Bienestar",
    lines: ["La ciencia de la", "estética, el arte de", "realzar tu belleza."],
    body: "Descubre una experiencia de cuidado facial y corporal personalizada, donde la tecnología estética avanzada y la atención profesional se unen para ayudarte a realzar tu belleza natural.",
    href: "/tratamientos",
    action: "Explora nuestros tratamientos",
  },
  {
    image: "tecnica",
    alt: "Aplicador de radiofrecuencia sobre el rostro",
    label: "Tecnología estética · Radiofrecuencia",
    lines: ["Tecnología que", "se adapta a", "tu piel."],
    body: "Conoce la radiofrecuencia facial y corporal. Elegimos el equipo y el aplicador según la zona que quieres cuidar y tus objetivos.",
    href: "/tecnologia",
    action: "Descubre la tecnología",
  },
  {
    image: "belleza",
    alt: "Retrato editorial de belleza con luz cálida",
    label: "Cosmiatría · Cuidado facial",
    lines: ["Un ritual de", "cuidado para", "cada rostro."],
    body: "Higiene, hidratación y luminosidad. El primer paso es conocer tu piel y elegir contigo un protocolo facial que responda a sus necesidades.",
    href: "/tratamientos/faciales",
    action: "Explora los tratamientos faciales",
  },
];
export default function Hero() {
  const [index, setIndex] = useState(0);
  const origin = useRef<{ x: number; y: number } | null>(null);
  const item = stories[index];
  function step(n: number) {
    setIndex((i) => (i + n + stories.length) % stories.length);
  }
  return (
    <section
      className="hero dark"
      aria-label="Estética y cuidado personal"
      aria-roledescription="carrusel"
      onTouchStart={(e) => {
        const t = e.touches[0];
        origin.current =
          e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
      }}
      onTouchEnd={(e) => {
        const start = origin.current;
        origin.current = null;
        if (!start) return;
        const t = e.changedTouches[0],
          dx = t.clientX - start.x;
        if (
          Math.abs(dx) > 55 &&
          Math.abs(dx) > 2 * Math.abs(t.clientY - start.y)
        )
          step(dx < 0 ? 1 : -1);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <Image
        key={item.image}
        className={"hero-img " + item.image}
        src={"/images/branding/" + item.image + ".webp"}
        alt={item.alt}
        sizes="100vw"
        quality={90}
        fill
        fetchPriority="high"
        preload={index === 0}
        loading={index === 0 ? undefined : "eager"}
      />
      <div className="hero-content wrap">
        <div aria-live="polite" aria-atomic="true" className="story">
          <div className="story-copy" key={item.image}>
            <span className="kicker">
              <i aria-hidden>✦</i>
              {item.label}
            </span>
            <h1>
              {item.lines[0]}
              <br /> {item.lines[1]}
              <br /> <em>{item.lines[2]}</em>
            </h1>
            <p>{item.body}</p>
          </div>
          <div className="hero-actions">
            <Agenda />
            <More href={item.href}>{item.action}</More>
          </div>
        </div>
        <div className="story-footer">
          <div className="story-controls">
            <button onClick={() => step(-1)} aria-label="Diapositiva anterior">
              <ArrowLeft />
            </button>
            <button onClick={() => step(1)} aria-label="Diapositiva siguiente">
              <ArrowRight />
            </button>
            <span
              className="slide-index"
              role="img"
              aria-label={`Diapositiva ${index + 1} de ${stories.length}`}
            >
              0{index + 1}
              <span className="progress">
                <span
                  style={{
                    transform: `translateX(${index * 100}%)`,
                    width: 100 / stories.length + "%",
                  }}
                />
              </span>
              <span>0{stories.length}</span>
            </span>
          </div>
          <a
            href="#especialidades"
            className="explore-down"
            aria-label="Descubre más sobre nuestras especialidades"
          >
            <ArrowDown size={16} />
            Descubre más
          </a>
          {site.portrait && (
            <Link href="/nosotros" className="meet">
              <Image src={site.portrait} width={48} height={48} alt="" />
              <span>
                Conoce a<strong>Karina Caballero</strong>
              </span>
              <ArrowUpRight size={18} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
