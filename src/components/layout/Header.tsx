"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { categories, categoryKeys, nav } from "@/config/site";
import Brand from "./Brand";
import { Agenda } from "../ui/common";
function Categories({ close }: { close: () => void }) {
  return (
    <div className="dropdown" id="categories">
      <Link href="/tratamientos" onClick={close}>
        Todos los tratamientos
      </Link>
      {categoryKeys.map((key) => (
        <Link key={key} href={"/tratamientos/" + key} onClick={close}>
          {categories[key]}
        </Link>
      ))}
    </div>
  );
}
export function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const scroll = () => setSolid(window.scrollY > 30);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <header className={path !== "/" || solid ? "solid" : ""}>
      <div className="head-inner">
        <Brand />
        <nav aria-label="Principal" className="desktop-nav">
          {nav.map(([url, name]) =>
            url === "/tratamientos" ? (
              <div
                className="drop"
                key={url}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget))
                    setOpen(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setOpen(false);
                    trigger.current?.focus();
                  }
                }}
              >
                <button
                  className={path.startsWith(url) ? "active" : ""}
                  ref={trigger}
                  aria-expanded={open}
                  aria-controls={open ? "categories" : undefined}
                  onClick={() => setOpen(!open)}
                >
                  {name}
                  <ChevronDown size={14} />
                </button>
                {open && <Categories close={() => setOpen(false)} />}
              </div>
            ) : (
              <Link
                href={url}
                key={url}
                aria-current={url === path ? "page" : undefined}
              >
                {name}
              </Link>
            ),
          )}
        </nav>
        <Agenda outline />
        <button
          className="hamburger"
          aria-label="Abrir menú"
          aria-haspopup="dialog"
          onClick={() => drawer.current?.showModal()}
        >
          <Menu />
        </button>
      </div>
      <dialog
        ref={drawer}
        aria-label="Menú de navegación"
        onClick={(e) => {
          if (e.target === drawer.current || (e.target as Element).closest("a"))
            drawer.current?.close();
        }}
      >
        <div className="panel">
          <div className="flex justify-between items-center">
            <Brand />
            <button
              aria-label="Cerrar menú"
              onClick={() => drawer.current?.close()}
            >
              <X />
            </button>
          </div>
          <nav aria-label="Móvil">
            {nav.map(([url, name]) =>
              url === "/tratamientos" ? (
                <details key={url}>
                  <summary>
                    {name}
                    <ChevronDown size={18} />
                  </summary>
                  <Link href={url}>Ver catálogo</Link>
                  {categoryKeys.map((k) => (
                    <Link href={url + "/" + k} key={k}>
                      {categories[k]}
                    </Link>
                  ))}
                </details>
              ) : (
                <Link key={url} href={url}>
                  {name}
                </Link>
              ),
            )}
          </nav>
          <Agenda />
        </div>
      </dialog>
    </header>
  );
}
