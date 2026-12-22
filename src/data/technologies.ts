export const technologies = {
  tensamax: {
    name: "TENSAMAX",
    subtitle: "Radiofrecuencia monopolar capacitiva y resistiva",
    description:
      "Permite trabajar con distintos aplicadores en el cuidado de la piel y en protocolos de reafirmación y remodelación estética. Según la valoración se puede considerar para rostro, cuello, papada, abdomen, brazos, muslos, piernas, espalda y glúteos.",
    image: "electrodo",
    alt: "Detalle de un aplicador circular de radiofrecuencia",
  },
  alta: {
    name: "Alta frecuencia facial",
    subtitle: "Higiene facial",
    description:
      "El equipo utiliza un electrodo de vidrio que se selecciona según la zona del rostro. Podemos considerar su uso como parte de una limpieza facial personalizada.",
    image: "alta",
    alt: "Electrodo facial de alta frecuencia",
  },
  ozono: {
    name: "Vapor de ozono",
    subtitle: "Preparación de la piel",
    description:
      "El vaporizador dirige una fina corriente de vapor hacia el rostro. La tolerancia de la piel orienta la decisión de incluir esta etapa en la higiene facial.",
    image: "ozono",
    alt: "Salida de vapor de un equipo de higiene facial",
  },
  led: {
    name: "Lámpara LED facial",
    subtitle: "Luz y cuidado facial",
    description:
      "La lámpara distribuye luz sobre el rostro sin contacto directo. Se valora como complemento del cuidado cosmético según el tipo de piel y el objetivo de la sesión.",
    image: "led",
    alt: "Lámpara LED en forma de arco para el rostro",
  },
  diodo: {
    name: "Láser diodo tri-onda",
    subtitle: "Depilación personalizada",
    description:
      "Combina tres longitudes de onda para trabajar sobre el vello. El color y grosor del vello y las características de la piel orientan la elección del protocolo.",
    image: "diodo",
    alt: "Ventana de un aplicador de depilación láser",
  },
  yag: {
    name: "Láser ND:YAG Q-Switched",
    subtitle: "Pulsos breves de luz",
    description:
      "Se estudia su uso para ciertos pigmentos, tintas de tatuaje y carbon peeling. La evaluación profesional determina si procede y quién puede realizarlo. Los lunares y las lesiones pigmentadas requieren evaluación médica previa.",
    image: "yag",
    alt: "Primer plano de una pieza de mano láser",
  },
  multi: {
    name: "Lipólisis multifuncional 6 en 1",
    subtitle: "Aplicadores faciales y corporales",
    description:
      "Una plataforma reúne seis modalidades. La zona y el objetivo de cuidado guían la elección de cada aplicador.",
    image: "multi",
    alt: "Cabezales metálicos para protocolos estéticos",
  },
  vapor: {
    name: "Vaporizador frío y caliente",
    subtitle: "Higiene y observación de la piel",
    description:
      "La lupa de precisión facilita la observación de la superficie cutánea. El vapor complementa la higiene facial cuando resulta adecuado para la piel.",
    image: "vapor",
    alt: "Lámpara con lupa y vapor facial",
  },
};
export type Tech = keyof typeof technologies;
export const modalities = [
  [
    "Lipoláser",
    "Placas de luz de baja intensidad para protocolos de contorno corporal.",
  ],
  ["Cavitación de 40 kHz", "Ultrasonido para zonas con adiposidad localizada."],
  ["Vacuumterapia", "Succión controlada para un masaje mecánico localizado."],
  [
    "Radiofrecuencia sextopolar",
    "Cabezal de seis polos para el cuidado de la firmeza corporal.",
  ],
  [
    "Radiofrecuencia cuadrupolar",
    "Aplicador de cuatro polos para trabajar zonas corporales delimitadas.",
  ],
  [
    "Radiofrecuencia tripolar facial",
    "Tres polos en un aplicador pensado para el rostro.",
  ],
];
