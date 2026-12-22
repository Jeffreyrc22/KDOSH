# Karina Caballero & Asociados

Sitio comercial en español para estética facial y corporal, cosmiatría y armonización facial. Contiene 46 páginas públicas, con cuatro categorías y 33 fichas únicas. Hollywood Peeling aparece en faciales y láser. El drenaje linfático manual aparece en corporales y postoperatorios.

## Ejecución local

Usa Node.js 24 LTS y npm. Se incluye el archivo de bloqueo de versiones. En PowerShell puedes usar `npm.cmd` en lugar de `npm`.

```sh
npm ci
npm run dev
```

Abre [el sitio local](http://localhost:3000). Para probar la compilación de producción, detén primero el servidor de desarrollo y ejecuta los siguientes comandos en orden.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

El sitio utiliza Next.js 16 con App Router, React 19, TypeScript estricto, Tailwind CSS 4, Framer Motion, Lucide, React Hook Form y Zod. Next Image sirve WebP con tamaños adaptables. Next Font carga localmente las fuentes Cormorant Garamond y Manrope de Fontsource. No requiere claves para funcionar.

## Estructura y edición

- `src/app` contiene páginas, estilos, metadatos, rutas dinámicas, política y términos. La generación estática cubre catálogo, categorías, tecnología y páginas editoriales. La solicitud de valoración lee el tratamiento de la URL al abrirse.
- `src/components` agrupa navegación, pie, portada, interfaz común, catálogo, ampliación de imágenes y formularios. Los menús, filtros, formularios y diálogos son interactivos. El resto del contenido se renderiza en servidor.
- `src/config/site.ts` concentra nombre, teléfono internacional, correo, campos opcionales, categorías, navegación y mensajes. Los enlaces de llamada y WhatsApp se derivan del teléfono. Completa ciudad, dirección, horario y enlaces oficiales HTTPS solo con datos confirmados.
- `src/config/campaigns.ts` controla la promoción. Cambia `launch.enabled` a `false` para retirarla de la portada y mostrar el estado sin promociones. Cambia imagen, título, puntos y mensaje para una nueva campaña. Confirma la vigencia antes de publicar.
- `src/data` reúne tratamientos, tecnologías y preguntas frecuentes. `internal.ts` mantiene desactivados Dermapen facial, carboxiterapia, centrífuga para plasma y sueroterapia. No se importa en las páginas. El inventario no contiene secretos.
- `src/lib` concentra validación, enlaces de WhatsApp y SEO. `next.config.ts` establece encabezados y opciones de imágenes.
- `tests/e2e` y `scripts/lighthouse.mjs` verifican el sitio. `reports` y las carpetas temporales están excluidas del repositorio y del despliegue.

### Añadir una ficha

1. Añade una entrada en `entries` de `src/data/treatments.ts`. Usa un slug único sin tildes que no coincida con una categoría. El identificador se deriva del slug.
2. Define nombre, categoría principal, categorías adicionales, resumen, descripción, objetivos, imagen, zonas confirmadas, tecnologías y slugs de fichas relacionadas. Indica `featured` y `enabled`. Las consideraciones se pueden personalizar. La vinculación a postoperatorios incorpora el aviso de autorización.
3. Añade el recurso a `public/images/treatments` en WebP y su texto alternativo a `photos`. Para una tecnología nueva actualiza `technologies.ts` y usa su clave en las fichas. Revisa las asociaciones.
4. Vuelve a compilar y prueba. Las rutas, el buscador, los filtros, el formulario, los enlaces de tecnología y el sitemap salen de los datos habilitados. Para contenido restringido utiliza el inventario interno separado y mantén la revisión profesional previa.

### Material gráfico

La campaña de inauguración, el retrato de Karina y la foto de práctica proceden de materiales aportados. El retrato utiliza únicamente la parte superior de la primera imagen autorizada. La segunda conserva su encuadre y marca de agua. Para reemplazarlas, añade los archivos autorizados en `public/images/branding` y actualiza `site.portrait` y `site.practice`. Las tres escenas del carrusel y las imágenes de referencia de servicios y equipos se generaron para el proyecto. No documentan instalaciones, resultados de clientes ni modelos exactos.

El plasma facial rico en plaquetas (PRP) figura en Faciales con valoración médica previa. La confirmación de la habilitación y del profesional responsable fue aportada por el establecimiento. La solicitud de valoración no confirma el procedimiento. Referencia informativa sobre el alcance de la evidencia del PRP en estética facial [American Academy of Dermatology](https://www.aad.org/public/cosmetic/younger-looking/platelet-rich-plasma-secret-to-younger-skin).

La portada admite gestos horizontales, botones y flechas del teclado. Edita las escenas en `src/components/home/Hero.tsx`. Las vistas en cuadrícula y lista del catálogo comparten filtros. El buscador admite variantes de escritura de alta frecuencia, vapor de ozono y TENSAMAX.

Los dos PDF aportaron los mismos diez recursos binarios. Se extrajeron con PyMuPDF y se conservaron en PNG y WebP en la carpeta local `private/folleto`, excluida de Git y Vercel. Los identificadores corresponden a TENSAMAX (32 y 33), bloque compartido de láser diodo y ND:YAG (38 y 39), lipólisis (44 y 45), carboxiterapia (46 y 47), vaporizador (52) y centrífuga (53). No se encontró constancia de licencia comercial. Antes de sustituir una imagen ilustrativa, verifica modelo, derechos de uso, consentimiento de personas identificables y publicación permitida. Copia únicamente el archivo autorizado a `public/images/technology`, ajusta su referencia y texto alternativo y revisa el aviso de ilustraciones.

## Privacidad y reservas

Los formularios de contacto y valoración permiten elegir entre correo y WhatsApp después de validar los campos y el consentimiento. La fecha mínima se calcula para Bogotá. «Abrir correo» crea un enlace `mailto:` con destinatario definido en `site.email`, asunto y cuerpo codificados. El visitante revisa y envía el borrador desde su propia aplicación. Si no se abre, puede volver a intentarlo, copiar el mensaje o seleccionar el texto manualmente cuando el portapapeles esté bloqueado. WhatsApp también ofrece un enlace de respaldo. La web no necesita credenciales de envío y no puede verificar la entrega, consultar disponibilidad ni confirmar una cita automáticamente.

No hay base de datos de pacientes, analítica de formularios ni API de reservas. Los enlaces de ambos canales incluyen los datos del mensaje y podrían permanecer en el historial. Evita registrar esos enlaces o capturarlos en analítica. El motivo de contacto se elige en una lista para evitar solicitar información clínica.

Los textos legales son borradores para revisión del establecimiento. Antes del lanzamiento confirma identificación y domicilio del responsable, canal de reclamos, retención, proveedores, condiciones comerciales y alcance de cada servicio, en particular láser y postoperatorios. Referencias de revisión en Colombia: [Ley 1581 de 2012](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981) y [orientación del Ministerio de Salud sobre procedimientos estéticos](https://www.minsalud.gov.co/Normatividad_Nuevo/Concepto%20Jur%C3%ADdico%20No%202026423000046632%20ID%201563882.pdf).

## Cloudflare Workers

El proyecto incluye la configuración de OpenNext en `wrangler.jsonc`. El nombre del Worker es `kdosh` y el binding `WORKER_SELF_REFERENCE` apunta al mismo Worker. En Cloudflare Workers Builds usa `npm run cloudflare:build` como comando de build y `npx wrangler deploy` como comando de deploy. También puedes ejecutar `npm run deploy` desde un entorno autenticado con Wrangler. No uses `npm run build` como único paso de publicación porque genera `.next` y todavía no genera el bundle `.open-next` que necesita Workers.

## Verificación

Con Chrome instalado y una compilación vigente, ejecuta en otra terminal los siguientes comandos.

```sh
npm test
npm run auditweb
npm audit --omit=dev
```

Playwright arranca el servidor si no hay uno en el puerto 3000. Lighthouse necesita el servidor activo. Para otra dirección local, define `TEST_URL` apuntando al servidor ya iniciado. Para usar Chromium de Playwright, instala `npx playwright install chromium` y define `PW_BUNDLED=1`. Las pruebas interceptan la apertura de WhatsApp y correo sin enviar mensajes.

Se comprueban rutas, 404, enlaces, SEO, menú, búsqueda, filtros, solicitudes, imágenes, teclado y reglas de accesibilidad axe. Las capturas en `reports` cubren 360, 390, 768, 1024, 1440 y 1920 px. Lighthouse mide el inicio con emulación móvil y en escritorio sin limitación simulada. Repite la medición en el dominio final. Las condiciones de red y los dispositivos pueden cambiar los resultados. Para aplicar Prettier usa `npm run format`.

## Despliegue en Vercel

1. Revisa `git status`. Sube los archivos del proyecto y `package-lock.json` a un repositorio Git autorizado. Conserva fuera de Git los originales privados, el entorno y los informes.
2. En [Vercel](https://vercel.com/new) importa el repositorio, selecciona Next.js, raíz del proyecto y Node.js 24.x. Usa los comandos predeterminados de instalación y compilación. Consulta la [guía de integración Git](https://vercel.com/docs/git).
3. Configura `SITE_URL` con el origen HTTPS definitivo, sin ruta ni barra final. En desarrollo es opcional. En Vercel, si se omite, se usa `VERCEL_PROJECT_PRODUCTION_URL` cuando esté disponible. En local el origen predeterminado es `http://localhost:3000`. No almacenes credenciales en variables públicas.
4. Genera una vista previa para la revisión del establecimiento. Comprueba textos, campaña, teléfono, consentimiento y contenido profesional antes de promover a producción.
5. Asocia el dominio y recompila después de cambiar `SITE_URL`. Verifica las URL canónicas, metadatos sociales, `/robots.txt`, `/sitemap.xml`, WhatsApp en un teléfono y las métricas en producción. Las vistas previas de Vercel se excluyen mediante robots.
