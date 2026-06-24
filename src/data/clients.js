// ============================================================
// DATOS DE CLIENTES
// ------------------------------------------------------------
// Edita este archivo para agregar, quitar o modificar clientes.
// Cada cliente alimenta tanto la tarjeta en "Clientes" como su
// página de detalle en /cliente/:id.
//
// Campos:
// - id: identificador único usado en la URL (/cliente/<id>)
// - name: nombre del cliente
// - category: etiqueta de categoría (se muestra como chip flotante)
// - shortDescription: texto corto para la tarjeta del grid
// - logo: ruta a la imagen del logo (opcional)
// - cover: pieza destacada en la tarjeta del grid { format, src }
//   (siempre se muestra cuadrada y recortada con "cover", para que todas
//   las tarjetas del grid tengan el mismo tamaño; no necesita "aspect")
// - objective: objetivo de contenido (texto grande en el detalle)
// - formats: lista de formatos trabajados (chips)
// - enfoque: enfoque creativo (texto del detalle)
// - featured: pieza destacada grande en el detalle { title, format, aspect, src }
// - gallery: arreglo de piezas { title, format, aspect, src }
//   (las miniaturas de la galería siempre se ven cuadradas en el grid;
//   "aspect" solo se usa para la pieza "featured", no para "gallery")
//
// Aspect ratios sugeridos: '9:16' (reels/historias), '4:5' (posts/carruseles
// de feed), '4:3' (covers/portadas), '1:1' (cuadrado).
//
// CÓMO AGREGAR IMÁGENES Y VIDEOS:
// 1. Coloca los archivos dentro de public/images/clients/<id>/
//    (ej. public/images/clients/gigis-cleaning/cover.jpg)
// 2. Agrega el campo "src" con la ruta desde la raíz pública:
//    - Imagen: src: '/images/clients/gigis-cleaning/cover.jpg'
//    - Video: src: '/images/clients/gigis-cleaning/cover.mp4'
//      (se detecta solo por la extensión .mp4/.webm/.mov/.ogg y se muestra
//      con controles de reproducción)
// 3. Si un elemento no tiene "src", se sigue mostrando el placeholder
//    automáticamente — no es necesario completar todas las imágenes a la vez.
//
// CARRUSELES (varias piezas en un mismo slot, ej. "featured" o un item de
// "gallery" con format: 'Carrusel'):
// En vez de un string, pon un arreglo de rutas en "src". Se renderiza con
// flechas ‹ › y puntos para navegar entre ellas. Puedes mezclar imágenes
// y videos en el mismo arreglo:
//   featured: {
//     title: 'Catálogo de servicios',
//     format: 'Carrusel',
//     aspect: '4:5',
//     src: [
//       '/images/clients/gigis-cleaning/carrusel-1.jpg',
//       '/images/clients/gigis-cleaning/carrusel-2.jpg',
//       '/images/clients/gigis-cleaning/carrusel-3.mp4',
//     ],
//   }
// Lo mismo aplica para cualquier pieza dentro de "gallery".
// ============================================================

export const clients = [
  {
    id: 'gigis-cleaning',
    name: "Gigi's Cleaning Services",
    category: 'Limpieza residencial y comercial',
    shortDescription:
      'Contenido para promocionar servicios de limpieza y generar solicitudes de cotización.',
    // logo: '/images/clients/gigis-cleaning/logo.png',
    cover: {
      format: 'Post',
      src: '/images/clients/gigis-cleaning/Reliable-Cleaning-services.png',
    },
    objective:
      "Posicionar a Gigi's Cleaning Services como la opción confiable para limpieza de hogares y negocios, mostrando resultados reales y facilitando el contacto para cotizar.",
    formats: ['Posts', 'Reels antes/después', 'Historias', 'Carruseles'],
    enfoque:
      'Transformaciones antes/después con ritmo dinámico, copies que transmiten confianza e higiene, y llamados a la acción directos hacia la cotización.',
    featured: {
      title: 'La limpieza, parte de tu rutina',
      format: 'Reel',
      aspect: '9:16',
      src: '/images/clients/gigis-cleaning/CleaningParts.mp4',
    },
    gallery: [
      {
        title: 'Un comienzo limpio',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/gigis-cleaning/A-clean-start.png',
      },
      {
        title: 'Antes y después',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/gigis-cleaning/BEFORE-AND-AFTER.png',
      },
      {
        title: 'POV: día de limpieza',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/gigis-cleaning/Cleaning-pov.png',
      },
      {
        title: 'Un día con el equipo',
        format: 'Reel',
        aspect: '9:16',
        src: '/images/clients/gigis-cleaning/CleaningGigis.mp4',
      },
      {
        title: 'Una casa limpia es una casa feliz',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/gigis-cleaning/a-clean-home-is-a-happy.png',
      },
      {
        title: 'Haz de la limpieza tu rutina',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/gigis-cleaning/make-cleaning-part-your-routine.png',
      },
      {
        title: '¿Necesitas servicios de limpieza?',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/gigis-cleaning/nEED-CLEANING-SERVICES.png',
      },
      {
        title: '¿Quién está limpiando ahora?',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/gigis-cleaning/whos-cleaning-right-now.png',
      },
      {
        title: 'No solo limpiamos',
        format: 'Reel',
        aspect: '9:16',
        src: '/images/clients/gigis-cleaning/We-dont-just-clean.mp4',
      },
      {
        title: 'Catálogo de servicios',
        format: 'Carrusel',
        aspect: '4:5',
        src: [
          '/images/clients/gigis-cleaning/cards-0.png',
          '/images/clients/gigis-cleaning/cards-1.png',
          '/images/clients/gigis-cleaning/cards-2.png',
          '/images/clients/gigis-cleaning/cards-3.png',
          '/images/clients/gigis-cleaning/cards-4.png',
        ],
      },
      {
        title: 'Una casa limpia lo cambia todo',
        format: 'Carrusel',
        aspect: '4:5',
        src: [
          '/images/clients/gigis-cleaning/a-clean-home-changes-1.png',
          '/images/clients/gigis-cleaning/a-clean-home-changes-2.png',
        ],
      },
      {
        title: 'Power washing',
        format: 'Carrusel',
        aspect: '4:5',
        src: [
          '/images/clients/gigis-cleaning/power-washing-1.png',
          '/images/clients/gigis-cleaning/power-washing-2.png',
        ],
      },
      {
        title: 'No eres mala limpiando',
        format: 'Carrusel',
        aspect: '4:5',
        src: [
          '/images/clients/gigis-cleaning/your-not-bad-at-cleaning-1.jpg',
          '/images/clients/gigis-cleaning/your-not-bad-at-cleaning-2.jpg',
        ],
      },
    ],
  },
  {
    id: 'krystal-clear',
    name: 'Krystal Clear',
    category: 'Limpieza profunda premium',
    shortDescription:
      'Piezas para posicionar un servicio de limpieza premium con resultados impecables.',
    cover: {
      format: 'Post',
      src: '/images/clients/krystal-clear/Quality.png',
    },
    objective:
      'Comunicar el estándar premium del servicio de limpieza profunda y generar agendamientos para hogares de alto cuidado.',
    formats: ['Posts', 'Reels', 'Carruseles', 'Historias'],
    enfoque:
      'Estética clean y minimalista, planos cercanos al detalle, y mensajes que destacan precisión, productos de calidad y resultados impecables.',
    featured: {
      title: '65% de descuento',
      format: 'Reel',
      aspect: '9:16',
      src: '/images/clients/krystal-clear/65_off.mp4',
    },
    gallery: [
      {
        title: 'Un feed que construye confianza',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/krystal-clear/Feed-that-build-first.png',
      },
      {
        title: '¿Cómo se siente tu hogar?',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/krystal-clear/Feeling.png',
      },
      {
        title: 'Reseña de clienta',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/krystal-clear/Review.png',
      },
      {
        title: 'Menos estrés, más limpieza',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/krystal-clear/Stress.png',
      },
      {
        title: '¿Tu hogar necesita limpieza profunda?',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/krystal-clear/is-your-home-needing-deep-cleaning.png',
      },
      {
        title: 'No dejes que el polvo gane',
        format: 'Reel',
        aspect: '9:16',
        src: '/images/clients/krystal-clear/let-dust-and-mess.mp4',
      },
      {
        title: 'La productividad empieza en un espacio limpio',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/krystal-clear/productivity-starts.png',
      },
      {
        title: 'Cotiza tu servicio',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/krystal-clear/quote.jpg',
      },
      {
        title: '¿Qué tipo de limpieza necesitas?',
        format: 'Post',
        aspect: '4:5',
        src: '/images/clients/krystal-clear/which-cleaning-do-you-need.png',
      },
    ],
  },
  /*
  // Swiney Housekeeping: comentado por ahora hasta que se decida publicarlo.
  {
    id: 'swiney-housekeeping',
    name: 'Swiney Housekeeping',
    category: 'Housekeeping doméstico',
    shortDescription: 'Contenido para captar clientes recurrentes de limpieza del hogar.',
    cover: { format: 'Historia' },
    objective:
      'Generar reconocimiento de marca y reservas recurrentes para el servicio de housekeeping doméstico semanal.',
    formats: ['Posts', 'Historias', 'Reels', 'Carruseles'],
    enfoque:
      'Contenido cálido y cercano que muestra rutinas de limpieza, organización del hogar y la tranquilidad de delegar las tareas domésticas.',
    featured: { title: 'Rutina de limpieza semanal', format: 'Reel', aspect: '9:16' },
    gallery: [
      { title: 'Organización de closet', format: 'Carrusel', aspect: '4:5' },
      { title: 'Plan de visitas mensuales', format: 'Post', aspect: '4:5' },
      { title: 'Detrás de cámara del equipo', format: 'Historia', aspect: '9:16' },
      { title: 'Antes y después de habitación', format: 'Reel', aspect: '9:16' },
      { title: 'Beneficios de delegar la limpieza', format: 'Carrusel', aspect: '4:5' },
      { title: 'Opiniones de clientes recurrentes', format: 'Post', aspect: '4:5' },
    ],
  },
  */
  {
    id: 'stop23-autodetailing',
    name: 'Stop 23 Autodetailing',
    category: 'Detailing automotriz',
    shortDescription: 'Transformaciones de detailing y contenido que motiva cotizaciones.',
    cover: {
      format: 'Post',
      src: '/images/clients/stop23-autodetailing/encerado.jpeg',
    },
    objective:
      'Mostrar transformaciones de detailing automotriz que generen cotizaciones y posicionen a Stop 23 como referencia en cuidado vehicular.',
    formats: ['Reels', 'Posts', 'Carruseles', 'Historias'],
    enfoque:
      'Transformaciones de alto impacto visual, tomas del proceso en cámara lenta, y llamados a la acción directos para agendar el servicio.',
    featured: {
      title: 'Proceso de encerado',
      format: 'Post',
      aspect: '1:1',
      src: '/images/clients/stop23-autodetailing/encerado.jpeg',
    },
    gallery: [
      {
        title: 'El amor que tu auto necesita',
        format: 'Post',
        aspect: '1:1',
        src: '/images/clients/stop23-autodetailing/amor-que-necesita.jpeg',
      },
      {
        title: 'Conoce nuestro horario',
        format: 'Post',
        aspect: '1:1',
        src: '/images/clients/stop23-autodetailing/nuestro-horario.jpeg',
      },
      {
        title: 'Tu vehículo como nuevo',
        format: 'Post',
        aspect: '1:1',
        src: '/images/clients/stop23-autodetailing/vehiculo-como-nuevo.jpeg',
      },
    ],
  },
  {
    id: 'cepeda-dotel',
    name: 'Cepeda Dotel',
    category: 'Venta y financiamiento de vehículos',
    shortDescription:
      'Contenido para promover vehículos disponibles y financiamiento accesible.',
    cover: {
      format: 'Post',
      src: '/images/clients/cepeda-dotel/hyundai-santo.jpeg',
    },
    objective:
      'Dar a conocer los vehículos disponibles y las opciones de financiamiento para generar solicitudes y cierres de venta.',
    formats: ['Posts', 'Carruseles', 'Reels', 'Historias'],
    enfoque:
      'Presentación atractiva de vehículos disponibles, mensajes claros sobre requisitos de financiamiento y llamados a la acción directos para aplicar.',
    featured: {
      title: 'Hyundai disponible para financiar',
      format: 'Post',
      aspect: '1:1',
      src: '/images/clients/cepeda-dotel/hyundai-santo.jpeg',
    },
    gallery: [
      {
        title: 'Papá merece andar montao',
        format: 'Post',
        aspect: '1:1',
        src: '/images/clients/cepeda-dotel/papa-merece-andar-montao.jpeg',
      },
      {
        title: 'Requisitos para financiar',
        format: 'Post',
        aspect: '1:1',
        src: '/images/clients/cepeda-dotel/requeisitos-financiaer.jpeg',
      },
      {
        title: 'Tú lo eliges',
        format: 'Post',
        aspect: '1:1',
        src: '/images/clients/cepeda-dotel/tu-lo-eliges.jpeg',
      },
    ],
  },
]

export function getClientById(id) {
  return clients.find((client) => client.id === id)
}
