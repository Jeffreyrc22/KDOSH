import type { Category } from "@/config/site";
import { recovery } from "@/config/site";
import type { Tech } from "./technologies";
export const photos = {
  plasma: "Imagen ilustrativa de una muestra de plasma junto al rostro",
  alta: "Electrodo de vidrio para alta frecuencia facial",
  ozono: "Boquilla de un vaporizador facial con vapor",
  led: "Arco de luz LED para cuidado facial",
  tensamax: "Pieza de mano de radiofrecuencia corporal",
  pecas: "Detalle de la piel con pecas",
  higiene: "Higiene del rostro de un hombre",
  perfil: "Perfil de una mujer con la mano en el mentón",
  masajefacial: "Masaje estético de la mejilla",
  tatuaje: "Tatuaje botánico en el antebrazo",
  tono: "Detalle de la pigmentación natural de la piel",
  plan: "Diseño de un plan individual",
  toallas: "Toallas y producto cosmético",
  cosmetico: "Preparación de crema para cuidado externo",
  cinta: "Cinta métrica sobre una superficie beige",
  ultrasonido: "Aplicador circular sobre la piel",
  succion: "Copa de succión para masaje",
  pierna: "Manos en reposo sobre una rodilla",
  crema: "Textura de crema corporal",
  pads: "Placas de luz de baja intensidad",
  polos: "Aplicador con múltiples polos",
  seda: "Pliegues de seda champagne",
  actividad: "Mujer con ropa deportiva en movimiento",
  faciales: "Aplicación de una mascarilla facial con pincel",
  corporales: "Aplicador corporal sobre un brazo",
  laser: "Pieza de mano para depilación del antebrazo",
  postoperatorios: "Manos durante una sesión de acompañamiento",
  serum: "Sérum hidratante aplicado en la mejilla",
  carbon: "Aplicación facial de una mascarilla de carbón",
  masaje: "Masaje manual de la pierna",
  multi: "Cabezales para protocolos corporales",
  electrodo: "Aplicador de radiofrecuencia con gel",
  yag: "Pieza de mano láser",
};
export type Photo = keyof typeof photos;
export function imagePath(key: Photo) {
  return (
    "/images/" +
    (["multi", "electrodo", "yag", "alta", "ozono", "led", "tensamax"].includes(
      key,
    )
      ? "technology"
      : "treatments") +
    "/" +
    key +
    ".webp"
  );
}
type Entry = {
  slug: string;
  name: string;
  category: Category;
  additional: Category[];
  shortDescription: string;
  description: string;
  aestheticGoals: string[];
  technologies: Tech[];
  image: Photo;
  relatedTreatments: string[];
  treatmentAreas: string[];
  featured: boolean;
  enabled: boolean;
  aliases?: string[];
  medicalAssessment?: boolean;
  technique?: string;
  considerations?: string;
};
const entries: Entry[] = [
  {
    slug: "plasma-facial",
    name: "Plasma facial rico en plaquetas (PRP)",
    aliases: ["Plasma rico en plaquetas", "PRP facial", "Plasma facial PRP"],
    category: "faciales",
    additional: [],
    shortDescription:
      "Valoración médica para quienes buscan cuidar la textura y la apariencia de la piel del rostro.",
    description:
      "El plasma rico en plaquetas se obtiene de una muestra de tu propia sangre. La evidencia sobre su eficacia en el rejuvenecimiento facial es limitada y los resultados pueden variar.",
    aestheticGoals: ["Textura", "Rejuvenecimiento"],
    technologies: [],
    technique: "Plasma rico en plaquetas de la propia persona (PRP autólogo).",
    image: "plasma",
    relatedTreatments: ["rejuvenecimiento-facial", "hidratacion-facial"],
    treatmentAreas: ["Rostro"],
    medicalAssessment: true,
    considerations:
      "El procedimiento requiere valoración médica previa. El profesional responsable revisará si es adecuado para ti y te explicará los posibles riesgos, las alternativas y los cuidados. La solicitud es únicamente para la valoración.",
    featured: true,
    enabled: true,
  },
  {
    slug: "limpieza-facial-profunda",
    name: "Limpieza facial profunda",
    category: "faciales",
    additional: [],
    shortDescription:
      "Higiene, exfoliación y cuidado adaptados a tu tipo de piel.",
    description:
      "Revisamos la textura y la sensibilidad de tu rostro para elegir los productos de limpieza y el tipo de exfoliación.",
    aestheticGoals: ["Higiene", "Luminosidad"],
    technologies: ["vapor", "ozono", "alta"],
    image: "faciales",
    relatedTreatments: [
      "hidratacion-facial",
      "alta-frecuencia-facial",
      "vapor-de-ozono-facial",
      "antiacne",
    ],
    treatmentAreas: ["Rostro"],
    featured: true,
    enabled: true,
  },
  {
    slug: "rejuvenecimiento-facial",
    name: "Rejuvenecimiento facial",
    category: "faciales",
    additional: [],
    shortDescription:
      "Cuidado de la textura, la luminosidad y las líneas de expresión.",
    description:
      "La valoración distingue entre falta de hidratación y cambios de firmeza para priorizar el cuidado que más te interesa.",
    aestheticGoals: ["Rejuvenecimiento", "Luminosidad", "Firmeza"],
    technologies: ["tensamax"],
    image: "perfil",
    relatedTreatments: [
      "plasma-facial",
      "radiofrecuencia-facial",
      "hidratacion-facial",
      "lampara-led-facial",
    ],
    treatmentAreas: ["Rostro"],
    featured: false,
    enabled: true,
  },
  {
    slug: "antimanchas",
    name: "Protocolos antimanchas",
    category: "faciales",
    additional: [],
    shortDescription:
      "Cuidado cosmético del tono desigual y la apariencia de las manchas.",
    description:
      "Valoramos la distribución de las diferencias de tono. Las lesiones pigmentadas deben ser evaluadas por un médico antes de plantear un protocolo.",
    aestheticGoals: ["Tono uniforme", "Luminosidad"],
    technologies: [],
    image: "pecas",
    relatedTreatments: ["pigmentacion", "hidratacion-facial"],
    treatmentAreas: ["Rostro"],
    featured: false,
    enabled: true,
  },
  {
    slug: "antiacne",
    name: "Protocolos antiacné",
    category: "faciales",
    additional: [],
    shortDescription:
      "Higiene y cuidado cosmético para piel con tendencia acneica.",
    description:
      "Adaptamos la exfoliación y las texturas cosméticas a la tolerancia de la piel, con remisión médica cuando corresponda.",
    aestheticGoals: ["Higiene", "Textura"],
    technologies: [],
    image: "higiene",
    relatedTreatments: ["limpieza-facial-profunda", "hidratacion-facial"],
    treatmentAreas: ["Rostro"],
    featured: false,
    enabled: true,
  },
  {
    slug: "hidratacion-facial",
    name: "Hidratación y regeneración facial",
    category: "faciales",
    additional: [],
    shortDescription:
      "Cuidado de la barrera cutánea y la apariencia de la piel.",
    description:
      "La sensación de tirantez y la textura orientan la elección de productos hidratantes y de un cuidado cosmético confortable.",
    aestheticGoals: ["Hidratación", "Luminosidad", "Rejuvenecimiento"],
    technologies: [],
    image: "serum",
    relatedTreatments: ["limpieza-facial-profunda", "rejuvenecimiento-facial"],
    treatmentAreas: ["Rostro"],
    featured: false,
    enabled: true,
  },
  {
    slug: "radiofrecuencia-facial",
    name: "Radiofrecuencia facial",
    category: "faciales",
    additional: [],
    shortDescription:
      "Un protocolo centrado en la apariencia de firmeza de la piel.",
    description:
      "Elegimos entre radiofrecuencia monopolar y tripolar según la zona del rostro, el estado de la piel y la compatibilidad del equipo.",
    aestheticGoals: ["Firmeza", "Rejuvenecimiento"],
    technologies: ["tensamax", "multi"],
    image: "masajefacial",
    relatedTreatments: ["rejuvenecimiento-facial", "hidratacion-facial"],
    treatmentAreas: ["Rostro", "Cuello", "Papada"],
    featured: false,
    enabled: true,
  },

  {
    slug: "alta-frecuencia-facial",
    name: "Alta frecuencia facial",
    category: "faciales",
    additional: [],
    shortDescription:
      "Una opción complementaria para tu rutina de higiene facial.",
    description:
      "Durante la valoración revisamos si conviene incorporar el electrodo de alta frecuencia al protocolo de limpieza, según el estado y la sensibilidad de tu piel.",
    aestheticGoals: ["Higiene", "Textura"],
    technologies: ["alta"],
    image: "alta",
    relatedTreatments: ["limpieza-facial-profunda", "hidratacion-facial"],
    treatmentAreas: ["Rostro"],
    featured: false,
    enabled: true,
  },
  {
    slug: "vapor-de-ozono-facial",
    name: "Vapor de ozono facial",
    category: "faciales",
    additional: [],
    shortDescription:
      "Vaporización como parte de la preparación para la limpieza facial.",
    description:
      "La valoración permite elegir si la higiene de tu piel se realiza con vapor de ozono o si conviene una alternativa sin vapor.",
    aestheticGoals: ["Higiene"],
    technologies: ["ozono"],
    image: "ozono",
    relatedTreatments: ["limpieza-facial-profunda", "alta-frecuencia-facial"],
    treatmentAreas: ["Rostro"],
    featured: false,
    enabled: true,
  },
  {
    slug: "lampara-led-facial",
    name: "Lámpara LED facial",
    category: "faciales",
    additional: [],
    shortDescription:
      "Luz LED como complemento del cuidado estético del rostro.",
    description:
      "Si buscas cuidar la apariencia y luminosidad de tu piel, revisamos contigo si la luz LED encaja en tu protocolo y qué cuidados cosméticos pueden acompañarla.",
    aestheticGoals: ["Luminosidad", "Textura"],
    technologies: ["led"],
    image: "led",
    relatedTreatments: ["hidratacion-facial", "rejuvenecimiento-facial"],
    treatmentAreas: ["Rostro"],
    featured: false,
    enabled: true,
    considerations:
      "Antes de considerar la luz LED, el profesional revisa la sensibilidad a la luz y la compatibilidad del equipo con tu piel.",
  },
  {
    slug: "hollywood-peeling",
    name: "Hollywood Peeling / Carbon Peeling",
    category: "faciales",
    additional: ["laser"],
    shortDescription:
      "Valoración para un protocolo especializado con carbón y láser.",
    description:
      "Se estudia la combinación de una capa de carbón y pulsos de luz. Su realización depende de la compatibilidad del equipo, las competencias y la habilitación del profesional.",
    aestheticGoals: ["Luminosidad", "Textura"],
    technologies: ["yag"],
    image: "carbon",
    relatedTreatments: ["limpieza-facial-profunda", "laser-nd-yag"],
    treatmentAreas: ["Rostro"],
    featured: false,
    enabled: true,
  },
  {
    slug: "armonizacion-facial",
    name: "Armonización facial",
    category: "faciales",
    additional: [],
    shortDescription:
      "Orientación sobre proporciones, contornos y armonía del rostro.",
    description:
      "Conversamos sobre tus rasgos y preferencias para revisar opciones estéticas no invasivas dentro de las competencias profesionales. Esta ficha es informativa y no ofrece procedimientos médicos.",
    aestheticGoals: ["Armonía facial"],
    technologies: [],
    image: "seda",
    relatedTreatments: ["radiofrecuencia-facial", "rejuvenecimiento-facial"],
    treatmentAreas: ["Rostro"],
    featured: false,
    enabled: true,
  },

  {
    slug: "tensamax-corporal",
    name: "TENSAMAX corporal",
    category: "corporales",
    additional: [],
    shortDescription:
      "Radiofrecuencia monopolar para el cuidado de la firmeza y el contorno corporal.",
    description:
      "Según las características de cada zona, valoramos el uso de las modalidades capacitiva y resistiva de TENSAMAX en tu plan de reafirmación o moldeamiento.",
    aestheticGoals: ["Firmeza", "Moldeamiento corporal"],
    technologies: ["tensamax"],
    image: "tensamax",
    relatedTreatments: [
      "reafirmacion-corporal",
      "moldeamiento-corporal",
      "radiofrecuencia-corporal",
    ],
    treatmentAreas: [
      "Abdomen",
      "Brazos",
      "Muslos",
      "Piernas",
      "Espalda",
      "Glúteos",
    ],
    featured: true,
    enabled: true,
  },
  {
    slug: "moldeamiento-corporal",
    name: "Moldeamiento corporal",
    category: "corporales",
    additional: [],
    shortDescription: "Un plan individual de cuidado del contorno corporal.",
    description:
      "Partimos de la zona que quieres cuidar para distinguir objetivos de firmeza, textura y contorno y seleccionar las técnicas adecuadas.",
    aestheticGoals: ["Moldeamiento corporal", "Firmeza"],
    technologies: ["multi", "tensamax"],
    image: "crema",
    relatedTreatments: [
      "tensamax-corporal",
      "reafirmacion-corporal",
      "adiposidad-localizada",
    ],
    treatmentAreas: [],
    featured: true,
    enabled: true,
  },
  {
    slug: "adiposidad-localizada",
    name: "Adiposidad localizada",
    category: "corporales",
    additional: [],
    shortDescription: "Valoración de zonas específicas del contorno corporal.",
    description:
      "Revisamos si conviene considerar la cavitación o los aplicadores de luz dentro de un protocolo estético localizado.",
    aestheticGoals: ["Moldeamiento corporal"],
    technologies: ["multi"],
    image: "multi",
    relatedTreatments: ["cavitacion", "lipolaser"],
    treatmentAreas: [],
    featured: false,
    enabled: true,
  },
  {
    slug: "celulitis",
    name: "Apariencia de la celulitis",
    category: "corporales",
    additional: [],
    shortDescription:
      "Cuidado de la textura y del aspecto irregular de la piel.",
    description:
      "Se observa el relieve de la zona en reposo para orientar la elección de técnicas de masaje mecánico o radiofrecuencia.",
    aestheticGoals: ["Textura", "Firmeza"],
    technologies: ["multi", "tensamax"],
    image: "pierna",
    relatedTreatments: ["vacuumterapia", "radiofrecuencia-corporal"],
    treatmentAreas: [],
    featured: false,
    enabled: true,
  },
  {
    slug: "flacidez-corporal",
    name: "Flacidez corporal",
    category: "corporales",
    additional: [],
    shortDescription: "Valoración de las zonas que percibes con menor firmeza.",
    description:
      "Revisamos las características de la piel y las diferencias entre zonas antes de proponer aparatología para el cuidado de la firmeza.",
    aestheticGoals: ["Firmeza"],
    technologies: ["tensamax"],
    image: "corporales",
    relatedTreatments: ["radiofrecuencia-corporal", "reafirmacion-corporal"],
    treatmentAreas: [],
    featured: false,
    enabled: true,
  },
  {
    slug: "reafirmacion-corporal",
    name: "Reafirmación corporal",
    category: "corporales",
    additional: [],
    shortDescription: "Cuidado de la apariencia de tonicidad y elasticidad.",
    description:
      "Seleccionamos el aplicador según la extensión de la zona y valoramos cómo integrar el cuidado cosmético de la piel.",
    aestheticGoals: ["Firmeza", "Moldeamiento corporal"],
    technologies: ["tensamax", "multi"],
    image: "electrodo",
    relatedTreatments: ["flacidez-corporal", "moldeamiento-corporal"],
    treatmentAreas: [],
    featured: false,
    enabled: true,
  },
  {
    slug: "tonificacion-gluteos",
    name: "Levantamiento y tonificación estética de glúteos",
    category: "corporales",
    additional: [],
    shortDescription:
      "Atención localizada en el contorno y la apariencia de firmeza.",
    description:
      "El diseño del protocolo tiene en cuenta la forma natural y la textura de la piel de los glúteos para elegir los cuidados estéticos.",
    aestheticGoals: ["Moldeamiento corporal", "Firmeza"],
    technologies: ["tensamax"],
    image: "actividad",
    relatedTreatments: ["reafirmacion-corporal", "radiofrecuencia-corporal"],
    treatmentAreas: ["Glúteos"],
    featured: false,
    enabled: true,
  },
  {
    slug: "reductores",
    name: "Tratamientos reductores",
    category: "corporales",
    additional: [],
    shortDescription: "Protocolos enfocados en la apariencia del contorno.",
    description:
      "La valoración define un objetivo estético para una zona concreta. El cuidado del contorno no constituye un programa de pérdida de peso.",
    aestheticGoals: ["Moldeamiento corporal"],
    technologies: ["multi"],
    image: "cinta",
    relatedTreatments: ["lipolaser", "cavitacion"],
    treatmentAreas: [],
    featured: false,
    enabled: true,
  },
  {
    slug: "radiofrecuencia-corporal",
    name: "Radiofrecuencia corporal",
    category: "corporales",
    additional: [],
    shortDescription:
      "Cuidado localizado de la firmeza por medio de radiofrecuencia.",
    description:
      "El tamaño de la superficie y la respuesta de la piel orientan la selección entre modalidades monopolar, cuadrupolar y sextopolar.",
    aestheticGoals: ["Firmeza", "Moldeamiento corporal"],
    technologies: ["tensamax", "multi"],
    image: "polos",
    relatedTreatments: ["flacidez-corporal", "reafirmacion-corporal"],
    treatmentAreas: [
      "Abdomen",
      "Brazos",
      "Muslos",
      "Piernas",
      "Espalda",
      "Glúteos",
    ],
    featured: false,
    enabled: true,
  },
  {
    slug: "cavitacion",
    name: "Cavitación",
    category: "corporales",
    additional: [],
    shortDescription: "Ultrasonido en protocolos para adiposidad localizada.",
    description:
      "La plataforma multifuncional incluye un cabezal de 40 kHz. Valoramos la zona de interés y la idoneidad del ultrasonido antes de incluirlo en tu plan.",
    aestheticGoals: ["Moldeamiento corporal"],
    technologies: ["multi"],
    image: "ultrasonido",
    relatedTreatments: ["adiposidad-localizada", "moldeamiento-corporal"],
    treatmentAreas: [],
    featured: false,
    enabled: true,
  },
  {
    slug: "vacuumterapia",
    name: "Vacuumterapia",
    category: "corporales",
    additional: [],
    shortDescription: "Masaje mecánico con succión controlada.",
    description:
      "Se considera para el cuidado de la textura corporal. La sensibilidad y las condiciones de la zona guían la selección de esta modalidad.",
    aestheticGoals: ["Textura", "Moldeamiento corporal"],
    technologies: ["multi"],
    image: "succion",
    relatedTreatments: ["celulitis", "radiofrecuencia-corporal"],
    treatmentAreas: [],
    featured: false,
    enabled: true,
  },
  {
    slug: "lipolaser",
    name: "Lipoláser",
    category: "corporales",
    additional: [],
    shortDescription: "Luz de baja intensidad aplicada mediante placas.",
    description:
      "Los aplicadores se distribuyen sobre las zonas seleccionadas para el cuidado del contorno, según valoración y compatibilidad.",
    aestheticGoals: ["Moldeamiento corporal"],
    technologies: ["multi"],
    image: "pads",
    relatedTreatments: ["reductores", "adiposidad-localizada"],
    treatmentAreas: ["Abdomen", "Brazos", "Piernas"],
    featured: false,
    enabled: true,
  },
  {
    slug: "drenaje-linfatico-manual",
    name: "Drenaje linfático manual",
    category: "corporales",
    additional: ["postoperatorios"],
    shortDescription:
      "Maniobras manuales suaves orientadas al bienestar corporal.",
    description:
      "El profesional adapta el contacto y la zona de trabajo a tus necesidades. Si estás en recuperación, se revisan primero las indicaciones del médico tratante.",
    aestheticGoals: ["Bienestar", "Recuperación"],
    technologies: [],
    image: "masaje",
    relatedTreatments: ["cuidados-complementarios", "acompanamiento"],
    treatmentAreas: [],
    featured: true,
    enabled: true,
  },
  {
    slug: "depilacion-laser",
    name: "Depilación láser diodo tri-onda",
    category: "laser",
    additional: [],
    shortDescription:
      "Valoración de la piel y el vello para un plan de depilación.",
    description:
      "La luz se dirige al pigmento del vello. El color, el grosor y el contraste con la piel influyen en la elección del protocolo y en su respuesta.",
    aestheticGoals: ["Depilación"],
    technologies: ["diodo"],
    image: "laser",
    relatedTreatments: ["laser-nd-yag"],
    treatmentAreas: [],
    featured: true,
    enabled: true,
  },
  {
    slug: "laser-nd-yag",
    name: "Láser ND:YAG Q-Switched",
    category: "laser",
    additional: [],
    shortDescription:
      "Orientación sobre pulsos de luz y pigmentos específicos.",
    description:
      "Los pulsos breves interactúan con ciertos pigmentos. La aplicación depende del tipo de pigmento y de la valoración del profesional habilitado.",
    aestheticGoals: ["Tono uniforme", "Tatuajes"],
    technologies: ["yag"],
    image: "yag",
    relatedTreatments: ["tatuajes", "pigmentacion"],
    treatmentAreas: [],
    featured: false,
    enabled: true,
  },
  {
    slug: "tatuajes",
    name: "Valoración para eliminación de tatuajes",
    category: "laser",
    additional: [],
    shortDescription:
      "Estudio de la tinta, los colores y las características de la piel.",
    description:
      "Revisamos si el tipo de tinta y la zona son compatibles con la tecnología disponible. No se garantiza la eliminación completa del tatuaje.",
    aestheticGoals: ["Tatuajes"],
    technologies: ["yag"],
    image: "tatuaje",
    relatedTreatments: ["laser-nd-yag"],
    treatmentAreas: [],
    featured: false,
    enabled: true,
  },
  {
    slug: "pigmentacion",
    name: "Pigmentación cutánea",
    category: "laser",
    additional: [],
    shortDescription: "Valoración del tono y de los cambios de pigmentación.",
    description:
      "Los lunares y lesiones pigmentadas requieren evaluación médica previa. Se estudia la compatibilidad del láser sin garantizar la desaparición de manchas.",
    aestheticGoals: ["Tono uniforme"],
    technologies: ["yag"],
    image: "tono",
    relatedTreatments: ["antimanchas", "laser-nd-yag"],
    treatmentAreas: [],
    featured: false,
    enabled: true,
  },
  {
    slug: "cuidados-complementarios",
    name: "Cuidados estéticos complementarios",
    category: "postoperatorios",
    additional: [],
    shortDescription:
      "Atención personalizada de la piel durante la recuperación.",
    description:
      "Acordamos contigo qué necesidades de confort pueden abordarse dentro de las recomendaciones de tu equipo médico.",
    aestheticGoals: ["Recuperación", "Bienestar"],
    technologies: [],
    image: "toallas",
    relatedTreatments: ["acompanamiento", "drenaje-linfatico-manual"],
    treatmentAreas: [],
    featured: false,
    enabled: true,
  },
  {
    slug: "recuperacion-postoperatoria",
    name: "Protocolos de recuperación postoperatoria",
    category: "postoperatorios",
    additional: [],
    shortDescription:
      "Planificación de cuidados según la etapa de recuperación.",
    description:
      "Revisamos los límites y las zonas autorizadas por tu médico antes de definir qué atención estética es posible en cada etapa.",
    aestheticGoals: ["Recuperación"],
    technologies: [],
    image: "plan",
    relatedTreatments: ["cuidados-complementarios", "acompanamiento"],
    treatmentAreas: [],
    featured: false,
    enabled: true,
  },
  {
    slug: "acompanamiento",
    name: "Acompañamiento estético durante la recuperación",
    category: "postoperatorios",
    additional: [],
    shortDescription:
      "Un espacio de orientación sobre el cuidado estético permitido.",
    description:
      "Resolvemos dudas sobre el alcance del acompañamiento y revisamos el plan a medida que cambian las indicaciones de tu médico.",
    aestheticGoals: ["Recuperación", "Bienestar"],
    technologies: [],
    image: "postoperatorios",
    relatedTreatments: [
      "recuperacion-postoperatoria",
      "complementarios-no-quirurgicos",
    ],
    treatmentAreas: [],
    featured: false,
    enabled: true,
  },
  {
    slug: "complementarios-no-quirurgicos",
    name: "Tratamientos complementarios no quirúrgicos",
    category: "postoperatorios",
    additional: [],
    shortDescription:
      "Alternativas de cuidado externo sin intervención quirúrgica.",
    description:
      "Exploramos opciones cosméticas o manuales compatibles con tu momento de recuperación y con las restricciones que indique tu especialista.",
    aestheticGoals: ["Bienestar", "Recuperación"],
    technologies: [],
    image: "cosmetico",
    relatedTreatments: ["drenaje-linfatico-manual", "cuidados-complementarios"],
    treatmentAreas: [],
    featured: false,
    enabled: true,
  },
];
const before: Record<Category, string> = {
  faciales:
    "Antes de elegir productos o equipos, revisaremos la sensibilidad y el estado actual de tu piel.",
  corporales:
    "La elección de técnicas requiere evaluar la zona y tus objetivos. Los resultados varían y no se garantiza pérdida de peso ni eliminación definitiva de grasa.",
  laser:
    "Es necesaria una valoración previa de la piel y del equipo. Cualquier aplicación queda sujeta a la habilitación y las competencias del profesional responsable.",
  postoperatorios: recovery,
};
export const treatments = entries
  .filter((e) => e.enabled)
  .map((e) => {
    const requiresMedicalAuthorization =
      e.medicalAssessment === true ||
      e.category === "postoperatorios" ||
      e.additional.includes("postoperatorios");
    return {
      ...e,
      id: e.slug,
      requiresMedicalAuthorization,
      considerations:
        e.considerations ??
        (requiresMedicalAuthorization
          ? recovery
          : before[e.additional.includes("laser") ? "laser" : e.category]),
    };
  });
export type Treatment = (typeof treatments)[number];
export function bySlug(slug: string) {
  return treatments.find((t) => t.slug === slug);
}
export const bookingOptions = treatments.map(
  ({ name, slug, category, additional, medicalAssessment, image }) => ({
    preview: { src: imagePath(image), alt: photos[image] },
    medicalAssessment,
    name,
    slug,
    categories: [category, ...additional],
  }),
);
