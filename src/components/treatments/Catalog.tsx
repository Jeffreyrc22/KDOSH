"use client";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  ArrowUpRight,
  LayoutGrid,
  List,
  RotateCcw,
} from "lucide-react";
import { useState } from "react";
import { LazyMotion, domAnimation, useReducedMotion } from "framer-motion";
import * as m from "framer-motion/m";
import { categoryKeys, categories, type Category } from "@/config/site";
import {
  photos,
  treatments,
  imagePath,
  type Treatment,
} from "@/data/treatments";
function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "")
    .replaceAll("tensamas", "tensamax")
    .replaceAll("vapordeozono", "vaporozono");
}
function matches(t: Treatment, cat: Category | "") {
  return !cat || t.category === cat || t.additional.includes(cat);
}
export default function Catalog({ initial = "" }: { initial?: Category | "" }) {
  const [compact, setCompact] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initial);
  const [goal, setGoal] = useState("");
  const reduced = useReducedMotion();
  const options = treatments.filter((t) => matches(t, category));
  const goals = [...new Set(options.flatMap((t) => t.aestheticGoals))].sort(
    (a, b) => a.localeCompare(b, "es"),
  );
  const search = normalize(query);
  const shown = options.filter(
    (t) =>
      (!goal || t.aestheticGoals.includes(goal)) &&
      [t.name, ...(t.aliases ?? [])].some((name) =>
        normalize(name).includes(search),
      ),
  );
  function reset() {
    setQuery("");
    setCategory(initial);
    setGoal("");
  }
  return (
    <div className="wrap catalog">
      <div className="filters">
        <label>
          <Search size={19} />
          <input
            aria-label="Buscar tratamiento"
            type="search"
            placeholder="Buscar tratamiento"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        {!initial && (
          <select
            aria-label="Categoría"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as Category | "");
              setGoal("");
            }}
          >
            <option value="">Todas las categorías</option>
            {categoryKeys.map((k) => (
              <option key={k} value={k}>
                {categories[k]}
              </option>
            ))}
          </select>
        )}
        <select
          aria-label="Objetivo estético"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        >
          <option value="">Todos los objetivos</option>
          {goals.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>
        <button onClick={reset}>
          <RotateCcw size={15} />
          Limpiar filtros
        </button>
      </div>
      <div className="catalog-tools">
        <span role="status">
          {shown.length === 1
            ? "1 tratamiento"
            : shown.length + " tratamientos"}
        </span>
        <div className="flex items-center gap-5">
          {initial && (
            <Link className="underline" href="/tratamientos">
              Ver todos
            </Link>
          )}
          <div className="views" role="group" aria-label="Vista del catálogo">
            <button
              aria-pressed={!compact}
              aria-label="Ver en cuadrícula"
              onClick={() => setCompact(false)}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              aria-pressed={compact}
              aria-label="Ver en lista"
              onClick={() => setCompact(true)}
            >
              <List size={20} />
            </button>
          </div>
        </div>
      </div>
      {!shown.length ? (
        <div className="text-center py-16">
          <h2>Sin coincidencias</h2>
          <p>Prueba otro nombre o amplía tu selección.</p>
          <button className="btn" onClick={reset}>
            Ver tratamientos
          </button>
        </div>
      ) : (
        <LazyMotion features={domAnimation}>
          <div
            className={
              compact
                ? "compact"
                : "grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12"
            }
          >
            {shown.map((t) => (
              <m.article
                key={t.slug}
                initial={false}
                whileHover={reduced || compact ? undefined : { y: -5 }}
              >
                <Link href={"/tratamientos/" + t.slug}>
                  <div className="card-image">
                    <Image
                      fill
                      src={imagePath(t.image)}
                      alt={photos[t.image]}
                      sizes="(max-width:640px) 90vw, (max-width:1023px) 44vw, 390px"
                    />
                  </div>
                  <div className="summary">
                    <span className="kicker">
                      {[t.category, ...t.additional]
                        .map((k) => categories[k])
                        .join(" · ")}
                    </span>
                    <h2>{t.name}</h2>
                    <p>{t.shortDescription}</p>
                  </div>
                  <span className="open-item">
                    <ArrowUpRight size={20} />
                  </span>
                </Link>
              </m.article>
            ))}
          </div>
        </LazyMotion>
      )}
    </div>
  );
}
