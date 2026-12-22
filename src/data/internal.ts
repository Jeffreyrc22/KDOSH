// Inventario privado. Mantener fuera de los imports del sitio y de la carpeta public.
export const pending = [
  {
    name: "Dermapen facial",
    slug: "dermapen-facial",
    category: "faciales",
    enabled: false,
    review:
      "Confirmar habilitación del servicio, equipo y profesional responsable de las microagujas.",
  },
  { name: "Carboxiterapia", enabled: false },
  { name: "Centrífuga para plasma y componentes sanguíneos", enabled: false },
  { name: "Sueroterapia", enabled: false },
] as const;
