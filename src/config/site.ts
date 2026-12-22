export const site = {
  name: "Karina Caballero & Asociados",
  specialty: "Estética avanzada, cosmiatría y armonización facial",
  email: "dr.karina2418@gmail.com",
  phone: "+57 301 575 9234",
  city: "",
  address: "",
  hours: "",
  instagram: "https://www.instagram.com/bellaskdosh.2027?utm_source=qr&knvt=NWJkaXJwM3NsMjM4",
  facebook: "https://www.facebook.com/share/1FiA99T6fM/",
  tiktok: "https://www.tiktok.com/@bellaskadosh?_r=1&_t=ZS-9CRkIm3ZpFE",
  maps: "",
  portrait: "/images/branding/karina.webp",
  practice: "/images/branding/practica.webp",
  tagline: "La ciencia de la estética, el arte de realzar tu belleza.",
  secondary:
    "Tecnología avanzada, cuidado personalizado y una experiencia diseñada para ti.",
  disclaimer:
    "Los resultados estéticos pueden variar. Cada protocolo requiere una valoración individual.",
};
export const number = site.phone.replace(/\D/g, "");
export const nav = [
  ["/", "Inicio"],
  ["/nosotros", "Nosotros"],
  ["/tratamientos", "Tratamientos"],
  ["/tecnologia", "Tecnología"],
  ["/promociones", "Promociones"],
  ["/contacto", "Contacto"],
] as const;
export const categories = {
  faciales: "Faciales",
  corporales: "Corporales",
  laser: "Láser",
  postoperatorios: "Postoperatorios",
} as const;
export type Category = keyof typeof categories;
export const categoryKeys = Object.keys(categories) as Category[];
export const categoryNames: Record<Category, string> = {
  faciales: "Tratamientos faciales",
  corporales: "Tratamientos corporales",
  laser: "Tratamientos láser",
  postoperatorios: "Cuidados postoperatorios",
};
export const recovery =
  "Los cuidados postoperatorios requieren una valoración individual y la autorización del médico tratante cuando corresponda. No sustituyen el seguimiento médico ni tratan complicaciones quirúrgicas.";
export const categoryInfo: Record<Category, string> = {
  faciales:
    "Explora el plasma facial (PRP), la limpieza profunda, la hidratación y el rejuvenecimiento, junto con opciones como alta frecuencia, vapor de ozono y luz LED.",
  corporales:
    "Conoce TENSAMAX y otras opciones de moldeamiento, tonificación y reafirmación según la zona que quieres cuidar.",
  laser:
    "Conoce las opciones de depilación, cuidado del tono y valoración de tatuajes. La aplicación depende de tu piel, el equipo y las competencias del profesional.",
  postoperatorios: recovery,
};
