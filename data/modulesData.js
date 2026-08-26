export const modulesData = [
  {
    id: 'pnl',
    slug: 'pnl',
    number: '01',
    badge: 'Módulo 1',
    navTitle: 'PNL',
    title: 'Programación Neurolingüística (PNL) y Creatividad',
    subtitle: 'Exploración de los mecanismos internos del pensamiento humano, neuroplasticidad y herramientas cognitivas.',
    accentColor: 'from-purple-500 to-indigo-500',
    glowColor: 'rgba(168, 85, 247, 0.15)',
    graphicRecommendation: 'Esquema de doble cerebro destacando hemisferio izquierdo (lógico) y derecho (holístico).',
    subtopics: [
      {
        anchorId: '1-1',
        id: '1.1',
        title: '1.1 Definición de Creatividad',
        concept: 'Facultad mental y cognitiva que permite concebir ideas originales, establecer nuevas conexiones entre conceptos preexistentes y formular enfoques inéditos para resolver problemas. No se limita al arte; es la materia prima de cualquier avance técnico o empresarial.',
        detail: 'Desde la perspectiva de la PNL, la creatividad surge cuando el cerebro rompe sus patrones habituales de procesamiento lineal (pensamiento vertical) y adopta una postura flexible que combina percepciones visuales, auditivas y kinestésicas.',
        example: 'Un desarrollador web que utiliza una metáfora de videojuegos de estrategia para diseñar una interfaz de usuario intuitiva y gamificada.',
        illustrationPlaceholder: {
          title: 'Ilustración 1.1: Conexiones Neuronales & Creatividad',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo1-creatividad.png'
        }
      },
      {
        anchorId: '1-2',
        id: '1.2',
        title: '1.2 Definición de Innovación',
        concept: 'Mientras la creatividad se queda en el plano de las ideas, la innovación es la ejecución exitosa de dichas ideas en la realidad, generando un valor económico, social u operativo comprobable.',
        formula: '\\text{Innovación} = \\text{Creatividad} \\times \\text{Implementación}',
        detail: 'Si la implementación es nula, el resultado final de innovación es cero sin importar la calidad de la idea.',
        example: 'Tener la idea de vender té en cápsulas personalizadas es creatividad; diseñar la cadena de suministro, la plataforma de e-commerce y lanzarlo al mercado con éxito es innovación.',
        illustrationPlaceholder: {
          title: 'Ilustración 1.2: Matriz Creatividad vs Implementación',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo1-innovacion.png'
        }
      },
      {
        anchorId: '1-3',
        id: '1.3',
        title: '1.3 Funcionamiento del Cerebro y la Mente',
        concept: 'El cerebro opera mediante redes neuronales complejas que comunican información a través de impulsos electroquímicos y sinapsis. La mente es el producto funcional de esa actividad cerebral, encargada de la consciencia y la percepción.',
        list: [
          { label: 'Hemisferio Izquierdo', desc: 'Análisis lógico, secuenciación, cálculo matemático, gramática y procesamiento lineal.' },
          { label: 'Hemisferio Derecho', desc: 'Enfoque holístico, intuición, reconocimiento espacial, síntesis artística y pensamiento abstracto.' }
        ],
        example: 'Un equipo multidisciplinario donde los ingenieros estructuran la arquitectura lógica (hemisferio izquierdo) y los diseñadores aportan la visión estética y emocional (hemisferio derecho).',
        youtubeVideo: {
          videoId: 'lUYT8sZ4l18',
          title: 'Video Educativo: Hemisferios Cerebrales & PNL',
          caption: 'Explicación dinámica sobre cómo la lateralidad cerebral influye en las decisiones creativas y el pensamiento analítico.'
        },
        illustrationPlaceholder: {
          title: 'Ilustración 1.3: Lateralidad Cerebral (Hemisferio Izquierdo vs Derecho)',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo1-hemisferios.png'
        }
      },
      {
        anchorId: '1-4',
        id: '1.4',
        title: '1.4 Potencialidad del Cerebro y Neuroplasticidad',
        concept: 'El cerebro humano destaca por su neuroplasticidad: la capacidad innata para modificar su estructura y conexiones en función del aprendizaje, las experiencias y los retos intelectuales.',
        detail: 'Esto demuestra que la creatividad no es un talento innato e inalterable ("se nace creativo o no"), sino una competencia que se entrena, expande y fortalece mediante la práctica deliberada.',
        example: 'Un profesional de contabilidad que aprende a programar en Python a los 40 años, creando nuevas conexiones cerebrales para la automatización de datos.',
        isInteractiveMemorama: true
      },
      {
        anchorId: '1-5',
        id: '1.5',
        title: '1.5 Formas de Impulsar la Creatividad',
        techniques: [
          { title: 'Brainstorming (Lluvia de ideas)', desc: 'Suspensión temporal de juicios para priorizar la cantidad sobre la calidad en una primera fase.' },
          { title: 'Mapas Mentales', desc: 'Representaciones gráficas radiales que imitan la asociación natural de ideas en el cerebro.' },
          { title: 'Pensamiento Lateral', desc: 'Concepto de Edward de Bono para resolver problemas mediante métodos indirectos y creativos, alterando los puntos de partida lógicos.' }
        ],
        example: 'Utilizar el pensamiento lateral para rediseñar una aspiradora eliminando la bolsa de polvo tradicional y aplicando la fuerza centrífuga (caso Dyson).',
        illustrationPlaceholder: {
          title: 'Ilustración 1.5: Diagrama de Técnicas de Estimulación Creativa',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo1-tecnicas.png'
        }
      },
      {
        anchorId: '1-6',
        id: '1.6',
        title: '1.6 Los Obstáculos para la Innovación',
        barriers: [
          { title: 'El miedo al error', desc: 'El temor social o personal a equivocarse paraliza la experimentación.' },
          { title: 'Conformismo (Statu Quo)', desc: 'La trampa mental de aceptar que "las cosas siempre se han hecho así".' },
          { title: 'Falta de diversidad cognitiva', desc: 'Rodearse de personas que piensan igual limita el espectro analítico.' }
        ],
        example: 'Kodak inventó la cámara digital en 1975 pero archivó el proyecto por miedo a canibalizar su negocio tradicional de película fotográfica.',
        illustrationPlaceholder: {
          title: 'Ilustración 1.6: Barreras de la Innovación Corporativa',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo1-obstaculos.png'
        }
      },
      {
        anchorId: '1-7',
        id: '1.7',
        title: '1.7 Aprovechando los Recursos de Nuestro Cerebro (PNL)',
        concept: 'Aplicación de PNL consistente en gestionar de manera consciente los estados emocionales mediante anclajes, visualización positiva y control del diálogo interno.',
        detail: 'Cuando un profesional logra alinear su enfoque mental y calmar la ansiedad ante un reto complejo, su capacidad de resolución analítica y creativa se incrementa exponencialmente.',
        example: 'Un emprendedor que utiliza anclajes emocionales de confianza antes de presentar su startup ante inversionistas de alto nivel.',
        illustrationPlaceholder: {
          title: 'Ilustración 1.7: Triángulo de Estado Mental de PNL',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo1-anclajes.png'
        }
      },
      {
        anchorId: '1-8',
        id: '1.8',
        title: '1.8 Reconocimiento y Transformación de Paradigmas',
        sublist: [
          { title: '1.8.1 El Aprendizaje', desc: 'El motor mediante el cual asimilamos nueva información, transformándola en conocimiento aplicado a través de la asimilación y la acomodación cognitiva.' },
          { title: '1.8.2 La Formación de Hábitos', desc: 'Automatización conductual basada en el ciclo neurológico de Señal → Rutina → Recompensa, optimizando energía cerebral para tareas rutinarias.' },
          { title: '1.8.3 Parálisis Paradigmática', desc: 'La resistencia radical a aceptar modelos alternativos de la realidad cuando un paradigma previo bloquea por completo la capacidad de adaptación.' }
        ],
        example: 'La industria relojera suiza ignorando la tecnología de cuarzo en sus inicios, perdiendo cuota de mercado global temporalmente por parálisis paradigmática.',
        illustrationPlaceholder: {
          title: 'Ilustración 1.8: Ciclo del Hábito & Cambio de Paradigma',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo1-paradigmas.png'
        }
      }
    ]
  },
  {
    id: 'oportunidades',
    slug: 'oportunidades',
    number: '02',
    badge: 'Módulo 2',
    navTitle: 'Oportunidades',
    title: 'Oportunidades de Innovación',
    subtitle: 'El recorrido metodológico desde la detección de una necesidad insatisfecha hasta la validación comercial de una idea de negocio viable.',
    accentColor: 'from-blue-500 to-cyan-400',
    glowColor: 'rgba(59, 130, 246, 0.15)',
    subtopics: [
      {
        anchorId: '2-1',
        id: '2.1',
        title: '2.1 Definición de una Idea',
        concept: 'Representación abstracta o conceptual en la mente sobre algo que podría ser implementado. Es el punto de partida caracterizado por su ductilidad antes de requerir recursos materiales.',
        example: 'Imaginar un servicio de entrega de comida a domicilio que utilice drones autónomos para reducir el tiempo de transporte.',
        illustrationPlaceholder: {
          title: 'Ilustración 2.1: Embudo de Generación de Ideas',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo2-idea.png'
        }
      },
      {
        anchorId: '2-2',
        id: '2.2',
        title: '2.2 Definición de una Idea de Negocio',
        concept: 'Descripción estructurada y lógica de un producto o servicio que resuelve un problema específico del mercado, dirigida a un segmento de clientes definido y respaldada por un modelo capaz de generar ingresos recurrentes y rentabilidad económica.',
        example: 'Estructurar una plataforma SaaS que cobra $29 USD/mes a pequeños restaurantes para gestionar reservas y pedidos en línea.',
        illustrationPlaceholder: {
          title: 'Ilustración 2.2: Estructura de la Idea de Negocio Viable',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo2-idea-negocio.png'
        }
      },
      {
        anchorId: '2-3',
        id: '2.3',
        title: '2.3 Fuentes Ampliadas para Generar Ideas de Negocio',
        concept: 'Las fuentes de ideas de negocio van mucho más allá de la inspiración espontánea; se derivan del análisis sistemático de fricciones y transformaciones del entorno:',
        sources: [
          { title: 'Frustraciones Cotidianas (Dolores del cliente)', desc: 'Ineficiencias o trámites lentos en servicios actuales que provocan molestia en los usuarios.' },
          { title: 'Tendencias Macroambientales (PESTEL)', desc: 'Cambios tecnológicos, ecológicos, demográficos o regulatorios (ej. transición energéticas, telemedicina).' },
          { title: 'Combinación de Industrias (Cross-Industry)', desc: 'Fusionar conceptos de sectores dispares (ej. gamificación de videojuegos aplicada a finanzas corporativas).' },
          { title: 'Cambios Regulatorios y Nuevas Leyes', desc: 'Creación de nuevos marcos normativos (ej. ley fintech o regulaciones de protección de datos GDPR).' },
          { title: 'Análisis de Patentes Libres o Vencidas', desc: 'Aprovechar invenciones cuyo período de exclusividad ha expirado para crear versiones accesibles.' },
          { title: 'Ineficiencias de Cadena de Suministro', desc: 'Eliminar intermediarios innecesarios (desintermediación) para vender directamente al consumidor (D2C).' }
        ],
        example: 'La startup Stripe nació al detectar la enorme complejidad reglamentaria y técnica de procesar pagos en línea, simplificándolo a pocas líneas de código.',
        illustrationPlaceholder: {
          title: 'Ilustración 2.3: Mapa Extendido de las 6 Fuentes de Oportunidad',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo2-fuentes.png'
        }
      },
      {
        anchorId: '2-4',
        id: '2.4',
        title: '2.4 Identificación de la Idea de Negocio',
        concept: 'Proceso analítico que implica observar el entorno de manera sistemática, realizar entrevistas de empatía, analizar tendencias de búsqueda y detectar nichos desatendidos.',
        example: 'Detectar mediante Google Trends un aumento del 300% en búsquedas de "alimentos orgánicos para mascotas" y entrevistar a dueños de mascotas.',
        illustrationPlaceholder: {
          title: 'Ilustración 2.4: Investigación de Empatía & Detección de Nichos',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo2-identificacion.png'
        }
      },
      {
        anchorId: '2-5',
        id: '2.5',
        title: '2.5 Evaluación de la Idea de Negocio',
        criteria: [
          { title: 'Viabilidad Técnica', desc: '¿Contamos con la tecnología, infraestructura y habilidades para construirlo?' },
          { title: 'Atractivo de Mercado', desc: '¿Existe un volumen de clientes suficientemente grande dispuesto a pagar?' },
          { title: 'Sostenibilidad Financiera', desc: '¿Los costos operativos permitirán márgenes de ganancia saludables?' }
        ],
        example: 'Evaluar una app de traducción en tiempo real: técnicamente posible con IA, mercado masivo, pero requiere calcular costos de API vs suscripción.',
        illustrationPlaceholder: {
          title: 'Ilustración 2.5: Triángulo de Evaluación de Oportunidades',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo2-evaluacion.png'
        }
      },
      {
        anchorId: '2-6',
        id: '2.6',
        title: '2.6 Herramientas: Matriz de Evaluación Multicriterio',
        concept: 'Tabla comparativa donde se enlistan diversas ideas de negocio en las filas y criterios ponderados en las columnas (inversión requerida, tiempo de desarrollo, diferenciación y retorno estimado) para calificar cuantitativamente cada opción.',
        example: 'Ponderar 3 ideas de negocio asignando un 30% a la inversión, 40% al tamaño del mercado y 30% a la facilidad técnica para obtener una calificación de 1 a 10.',
        illustrationPlaceholder: {
          title: 'Ilustración 2.6: Matriz Multicriterio Ponderada',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo2-multicriterio.png'
        }
      },
      {
        anchorId: '2-7',
        id: '2.7',
        title: '2.7 Selección de la Idea Final de Negocio',
        concept: 'Tras aplicar los filtros analíticos, se selecciona aquella idea que obtenga la puntuación más alta en equilibrio entre viabilidad técnica, atractivo comercial y alineación con las metas profesionales del emprendedor.',
        example: 'Elegir desarrollar un software de facturación electrónica por sobre una tienda física al obtener un 8.8/10 en escalabilidad y rentabilidad.',
        illustrationPlaceholder: {
          title: 'Ilustración 2.7: Embudo de Selección de la Idea Ganadora',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo2-seleccion.png'
        }
      },
      {
        anchorId: '2-8',
        id: '2.8',
        title: '2.8 Proceso de Innovación (Pipeline)',
        formula: '\\text{Ideación} \\rightarrow \\text{Validación de Demanda} \\rightarrow \\text{Prototipado (MVP)} \\rightarrow \\text{Pruebas Piloto} \\rightarrow \\text{Escalamiento}',
        concept: 'Pipeline continuo que minimiza los riesgos financieros al validar hipótesis antes de desembolsar grandes capitales de trabajo.',
        example: 'Lanzar primero una landing page con un botón de pre-compra para validar interés real antes de escribir una sola línea de código del producto final.',
        illustrationPlaceholder: {
          title: 'Ilustración 2.8: Pipeline Completo del Proceso de Innovación',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo2-pipeline.png'
        }
      }
    ]
  },
  {
    id: 'estrategia-tecnologica',
    slug: 'estrategia-tecnologica',
    number: '03',
    badge: 'Módulo 3',
    navTitle: 'Estrategia Tecnológica',
    title: 'La Tecnología como Estrategia de Innovación',
    subtitle: 'El habilitador fundamental que permite a las organizaciones escalar operaciones, optimizar procesos y competir eficazmente.',
    accentColor: 'from-emerald-500 to-teal-400',
    glowColor: 'rgba(16, 185, 129, 0.15)',
    subtopics: [
      {
        anchorId: '3-1',
        id: '3.1 & 3.2',
        title: '3.1 & 3.2 Introducción a la Tecnología y la Innovación',
        concept: 'La tecnología comprende el conjunto de conocimientos científicos, métodos, técnicas y herramientas sistematizadas que permiten transformar insumos en bienes y servicios útiles para la sociedad.',
        example: 'La transición de los registros contables en libros de papel a sistemas ERP basados en la nube.',
        illustrationPlaceholder: {
          title: 'Ilustración 3.1: Transformación Tecnológica de Insumos a Valor',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo3-tecnologia-intro.png'
        }
      },
      {
        anchorId: '3-3',
        id: '3.3',
        title: '3.3 Ciclo de Vida de la Tecnología (Curva S)',
        concept: 'La Curva S representa gráficamente cómo la tecnología evoluciona a lo largo del tiempo: desde una lenta fase inicial de inversión en I+D, pasando por un crecimiento exponencial de adopción y rendimiento, hasta alcanzar un límite superior de madurez donde se requiere un salto discontinuo hacia una nueva tecnología.',
        phases: [
          { phase: '1. Introducción (I+D)', desc: 'Fase inicial de experimentación con alto costo, baja rentabilidad e incertidumbre técnica.' },
          { phase: '2. Crecimiento Exponencial', desc: 'Aceptación acelerada en el mercado, optimización de costos y dominancia de estándar.' },
          { phase: '3. Madurez & Saturación', desc: 'Rendimiento decreciente del sistema; los costos marginales de mejora superan el beneficio.' },
          { phase: '4. Declive / Disrupción', desc: 'Sustitución irreversible por una nueva Curva S tecnológica más eficiente.' }
        ],
        example: 'La tecnología de almacenamiento físico: Disquetes (Declive) vs SSD NVMe (Madurez) vs Almacenamiento Cuántico/ADN (Introducción).',
        youtubeVideo: {
          videoId: 'Rm1v7ll2iMk',
          title: 'Video Educativo: La Curva S del Ciclo Tecnológico',
          caption: 'Explicación dinámica sobre cómo las tecnologías nacen, crecen exponencialmente y alcanzan límites de rendimiento superados por nuevas disrupciones.'
        },
        illustrationPlaceholder: {
          title: 'Ilustración 3.3: Curva S del Ciclo de Vida Tecnológico',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo3-curva-s.png'
        }
      },
      {
        anchorId: '3-4',
        id: '3.4',
        title: '3.4 Estrategias de Ingreso de la Tecnología',
        strategies: [
          { title: 'First Mover (Pionero)', desc: 'Asumir altos riesgos financieros y de mercado para capturar el liderazgo absoluto.' },
          { title: 'Fast Follower (Seguidor Rápido)', desc: 'Observar los errores del pionero para replicar la tecnología con menores costos y menor riesgo.' }
        ],
        example: 'Apple actuando como Seguidor Rápido al perfeccionar la interfaz gráfica y la pantalla táctil que Xerox y otros iniciaron.',
        illustrationPlaceholder: {
          title: 'Ilustración 3.4: Comparativa First Mover vs Fast Follower',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo3-estrategias-ingreso.png'
        }
      },
      {
        anchorId: '3-5',
        id: '3.5 & 3.6',
        title: '3.5 & 3.6 Tipos y Formas Tecnológicas (Análisis Profundo)',
        concept: 'La clasificación tecnológica abarca dimensiones estructurales (tipos) e intangibles (formas), determinando la ventaja competitiva de la empresa:',
        types: [
          { title: 'Tecnología de Producto', desc: 'Conocimientos e ingeniería incorporados directamente en el bien o servicio final que consume el usuario.' },
          { title: 'Tecnología de Proceso', desc: 'Métodos, secuencias y optimizaciones técnicas aplicadas en la fabricación u operación interna.' },
          { title: 'Tecnología Dura (Hardware)', desc: 'Maquinaria física, microprocesadores, equipos de laboratorio e infraestructura tangibles.' },
          { title: 'Tecnología Blanda (Know-how)', desc: 'Software, algoritmos propietarios, manuales organizacionales, patentes y metodologías de gestión.' },
          { title: 'Tecnología Embebida', desc: 'Firmware y código intrínseco dentro de hardware que permite su funcionamiento automático.' }
        ],
        detail: 'Una estrategia tecnológica óptima busca sinergia: la tecnología dura sin tecnología blanda (know-how) es ineficiente, mientras que la tecnología blanda sin tecnología dura carece de escala.',
        example: 'Tesla: la tecnología dura comprende las celdas de batería y chasís; la tecnología blanda comprende el software Autopilot y algoritmos de carga.',
        illustrationPlaceholder: {
          title: 'Ilustración 3.5: Clasificación Matriz de Tecnología Dura vs Blanda vs Embebida',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo3-tipos-formas.png'
        }
      },
      {
        anchorId: '3-7',
        id: '3.7',
        title: '3.7 Sistemas y Paquetes Tecnológicos',
        concept: 'Un paquete tecnológico es la combinación integrada de tecnologías duras y blandas, acompañada de la asistencia técnica y los manuales operativos necesarios para que un sistema funcione armónicamente.',
        example: 'Una solución de cobro en punto de venta que incluye la terminal física (dura), el software de punto de venta (blanda) y la capacitación al personal.',
        illustrationPlaceholder: {
          title: 'Ilustración 3.7: Componentes del Paquete Tecnológico',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo3-paquete-tecnologico.png'
        }
      },
      {
        anchorId: '3-8',
        id: '3.8',
        title: '3.8 Tecnología Óptima y Subóptima',
        concept: 'La tecnología óptima es aquella cuyo nivel de complejidad, costo y escala se ajusta perfectamente a los recursos reales y necesidades de la empresa. La subóptima puede ser excesiva (incosteable) o insuficiente (obsoleta).',
        example: 'Una PyME de 5 empleados comprando un sistema ERP empresarial sobredimensionado de $500,000 USD que no logra operar (subóptima por exceso).',
        illustrationPlaceholder: {
          title: 'Ilustración 3.8: Zona de Encaje Tecnológico Óptimo',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo3-tecnologia-optima.png'
        }
      },
      {
        anchorId: '3-9',
        id: '3.9',
        title: '3.9 Bloqueo Tecnológico (Technology Lock-in)',
        concept: 'Situación en la cual una organización o usuario se encuentra atado a una tecnología específica debido a los costos prohibitivos de migración, la incompatibilidad con otros sistemas o la dependencia crítica de proveedores exclusivos.',
        example: 'Empresas atadas a sistemas legados construidos en COBOL porque migrar las bases de datos costaría decenas de millones de dólares.',
        illustrationPlaceholder: {
          title: 'Ilustración 3.9: Factores del Technology Lock-in',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo3-lock-in.png'
        }
      },
      {
        anchorId: '3-10',
        id: '3.10 & 3.11',
        title: '3.10 & 3.11 Administración Estratégica & Hoja de Ruta (Roadmap)',
        concept: 'Herramienta de gestión que alinea las inversiones tecnológicas a 3, 5 y 10 años con los objetivos comerciales generales de la compañía, determinando qué capacidades desarrollar internamente y cuáles adquirir.',
        example: 'Un roadmap tecnológico que establece migrar a la nube en el Año 1, implementar IA en el Año 3 y automatización robótica en el Año 5.',
        illustrationPlaceholder: {
          title: 'Ilustración 3.10: Technology Roadmap Multianual (3-5-10 Años)',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo3-roadmap.png'
        }
      }
    ]
  },
  {
    id: 'triz',
    slug: 'triz',
    number: '04',
    badge: 'Módulo 4',
    navTitle: 'TRIZ',
    title: 'Innovación en TI con la Metodología TRIZ',
    subtitle: 'Teoría para Resolver Problemas de Inventiva desarrollada por Genrich Altshuler tras estudiar miles de patentes mundiales.',
    accentColor: 'from-amber-500 to-orange-400',
    glowColor: 'rgba(245, 158, 11, 0.15)',
    subtopics: [
      {
        anchorId: '4-1',
        id: '4.1',
        title: '4.1 Principios Fundamentales de TRIZ',
        concept: 'TRIZ postula que los problemas técnicos se repiten en diferentes industrias y que las soluciones inventivas también siguen patrones comunes. En lugar de depender de la lluvia de ideas espontánea, TRIZ ofrece algoritmos y matrices estructuradas.',
        example: 'Resolver el enfriamiento de microprocesadores aplicando principios térmicos utilizados originalmente en motores de aviación.',
        youtubeVideo: {
          videoId: 'e9ygDMzBT6g',
          title: 'Video Educativo: Introducción y Metodología TRIZ',
          caption: 'Explicación clara sobre cómo Genrich Altshuler estructuró la solución sistemática de problemas de ingeniería analizando patentes globales.'
        },
        illustrationPlaceholder: {
          title: 'Ilustración 4.1: Algoritmo General de TRIZ',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo4-algoritmo-triz.png'
        }
      },
      {
        anchorId: '4-2',
        id: '4.2',
        title: '4.2 Niveles de Innovación (Altshuler)',
        levels: [
          { level: 'Nivel 1', desc: 'Solución de problemas aparentes (mejora menor dentro del sistema existente).' },
          { level: 'Nivel 2', desc: 'Pequeña mejora utilizando métodos conocidos dentro de la misma industria.' },
          { level: 'Nivel 3', desc: 'Mejora sustancial que combina principios de industrias diferentes.' },
          { level: 'Nivel 4', desc: 'Invención radical basada en el uso de nuevos principios científicos.' },
          { level: 'Nivel 5', desc: 'Descubrimiento pionero que crea una nueva rama tecnológica completa.' }
        ],
        example: 'El descubrimiento del láser (Nivel 5) vs añadir un puerto USB extra a una laptop (Nivel 1).',
        illustrationPlaceholder: {
          title: 'Ilustración 4.2: La Pirámide de los 5 Niveles de Innovación de Altshuler',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo4-niveles.png'
        }
      },
      {
        anchorId: '4-3',
        id: '4.3',
        title: '4.3 La Evolución de Sistemas e Idealidad',
        concept: 'Los sistemas técnicos evolucionan predeciblemente a lo largo del tiempo buscando incrementar su idealidad (maximizar funciones útiles y minimizar costos o efectos perjudiciales).',
        formula: '\\text{Idealidad} = \\frac{\\sum \\text{Funciones Útiles}}{\\sum \\text{Costos} + \\sum \\text{Efectos Nocivos}}',
        example: 'Los teléfonos móviles evolucionando hacia pantallas completas sin teclados físicos, maximizando el área útil y eliminando partes mecánicas propensas a fallos.',
        illustrationPlaceholder: {
          title: 'Ilustración 4.3: Gráfico de Incremento de la Idealidad Sistémica',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo4-idealidad.png'
        }
      },
      {
        anchorId: '4-4',
        id: '4.4',
        title: '4.4 Contradicciones Técnicas y Físicas (Análisis Teórico Extendido)',
        concept: 'En la ingeniería tradicional, cuando un parámetro mejora (ej. mayor aceleración), otro parámetro se deteriora (ej. mayor consumo de combustible). TRIZ rechaza los compromisos de ingeniería mediocre y busca resolver la contradicción de raíz:',
        types: [
          { title: 'Contradicción Técnica', desc: 'Conflicto entre dos parámetros distintos del sistema. Para solucionar una contradicción técnica se utiliza la Matriz 39x39 y los 40 principios inventivos.' },
          { title: 'Contradicción Física', desc: 'Exigencia donde un solo parámetro del sistema debe tener dos propiedades físicamente opuestas de forma simultánea.' }
        ],
        detail: 'Las contradicciones físicas se resuelven aplicando 4 principios de separación de Altshuler: 1. Separación en el espacio, 2. Separación en el tiempo, 3. Separación por condición/estado, 4. Separación entre partes y el todo.',
        example: 'Un chaleco antibalas (Contradicción Física): debe ser rígido al impacto pero flexible para el movimiento. Solución: usar fluidos no newtonianos que se endurecen instantáneamente al impacto térmico o de presión (separación por condición).',
        illustrationPlaceholder: {
          title: 'Ilustración 4.4: Métodos de Separación para Contradicciones Físicas',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo4-contradicciones.png'
        }
      },
      {
        anchorId: '4-5',
        id: '4.5',
        title: '4.5 Catálogo e Explorador de los 40 Principios Inventivos',
        concept: 'Lista interactiva completa de los 40 principios estandarizados de Altshuler para eliminar contradicciones de ingeniería sin compromisos intermediarios.',
        isInteractive40Principles: true
      },
      {
        anchorId: '4-6',
        id: '4.6',
        title: '4.6 Matriz de Contradicciones Técnicas (Tabla Interactiva 39x39)',
        concept: 'Matriz algorítmica donde se cruzan 39 parámetros estandarizados de ingeniería para obtener las soluciones inventivas sugeridas por Altshuler.',
        isInteractiveMatrix: true
      }
    ]
  },
  {
    id: 'modelos-de-negocio',
    slug: 'modelos-de-negocio',
    number: '05',
    badge: 'Módulo 5',
    navTitle: 'Modelos de Negocio',
    title: 'Innovación de Modelos de Negocio',
    subtitle: 'Reinventando cómo se crea, se entrega y se captura valor en mercados globales altamente competitivos.',
    accentColor: 'from-rose-500 to-pink-500',
    glowColor: 'rgba(244, 63, 94, 0.15)',
    subtopics: [
      {
        anchorId: '5-1',
        id: '5.1 & 5.2',
        title: '5.1 & 5.2 Entorno Competitivo y Ventaja Sostenible (Análisis Extendido)',
        concept: 'En mercados globales dinámicos e hipercompetitivos, los productos excepcionales son replicados rápidamente. La verdadera ventaja competitiva sostenible radica en diseñar una arquitectura de modelo de negocio defensible que combine el análisis de las 5 Fuerzas de Porter con la innovación de Océano Azul.',
        fiveForces: [
          { title: '1. Rivalidad entre Competidores', desc: 'Intensidad de la lucha de precios y diferenciación en el mercado existente.' },
          { title: '2. Amenaza de Nuevos Entrantes', desc: 'Barreras de acceso como requerimientos de capital inicial y economías de escala.' },
          { title: '3. Poder de Negociación de Proveedores', desc: 'Dominio ejercido por suministradores clave de insumos o tecnologías exclusivas.' },
          { title: '4. Poder de Negociación de Clientes', desc: 'Sensibilidad al precio y facilidad para migrar hacia competidores directos.' },
          { title: '5. Amenaza de Productos Sustitutos', desc: 'Alternativas tecnológicas que satisfacen la misma necesidad fundamental por vías distintas.' }
        ],
        sustainabilityMechanisms: [
          { title: 'Efectos de Red Directos e Indirectos', desc: 'El valor de la plataforma aumenta exponencialmente a medida que más usuarios e integradores se suman.' },
          { title: 'Costos de Cambio / Migración (Switching Costs)', desc: 'Fricción operativa o financiera que desincentiva al cliente a cambiarse a un competidor.' },
          { title: 'Propiedad Intelectual y Know-how Propietario', desc: 'Patentes, algoritmos y procesos de fabricación difíciles de copiar por terceros.' }
        ],
        detail: 'Mientras que el Océano Rojo implica competir en mercados saturados sangrientos por precio, el Océano Azul busca crear espacios de mercado no disputados donde la competencia se vuelve irrelevante al romper la disyuntiva entre valor y costo.',
        example: 'Apple construyó su ventaja sostenible no solo en el hardware del iPhone, sino en la sinergia con el App Store y el ecosistema iCloud (efectos de red y switching costs elevados).',
        youtubeVideo: {
          videoId: 'QoAOzMTLP5s',
          title: 'Video Educativo: ¿Qué es la Innovación en Modelos de Negocio?',
          caption: 'Explicación profunda sobre el Business Model Canvas, la creación de ventaja competitiva y la arquitectura de captura de valor.'
        },
        illustrationPlaceholder: {
          title: 'Ilustración 5.1: Triángulo de Valor (Crear, Entregar, Capturar) & Fuerzas de Porter',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo5-triangulo-valor.png'
        }
      },
      {
        anchorId: '5-3',
        id: '5.3',
        title: '5.3 Las Cuatro Áreas de la Innovación en Modelos de Negocio',
        areas: [
          { title: 'Innovación en la Oferta', desc: 'Nuevos productos o propuestas de valor radicalmente distintas.' },
          { title: 'Innovación en el Cliente', desc: 'Nuevos segmentos atendidos o canales de relación optimizados.' },
          { title: 'Innovación en la Cadena de Valor', desc: 'Procesos de producción, logística y alianzas estratégicas disruptivas.' },
          { title: 'Innovación Financiera', desc: 'Nuevos esquemas de monetización (suscripción, freemium, pago por uso, economía colaborativa).' }
        ],
        example: 'Spotify aplicando innovación financiera al reemplazar la compra de CDs individuales por la suscripción mensual ilimitada.',
        illustrationPlaceholder: {
          title: 'Ilustración 5.3: Las 4 Áreas de Innovación (Oferta, Cliente, Cadena, Finanzas)',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo5-4-areas.png'
        }
      },
      {
        anchorId: '5-4',
        id: '5.4',
        title: '5.4 Tabla Comparativa: Modelo de Negocios Tradicional vs. Ideal Disruptivo',
        concept: 'Comparación exhaustiva de las 6 dimensiones clave que diferencian una operación tradicional de una empresa altamente escalable.',
        isInteractiveComparisonTable: true
      }
    ]
  },
  {
    id: 'plan-de-negocios',
    slug: 'plan-de-negocios',
    number: '06',
    badge: 'Módulo 6',
    navTitle: 'Plan de Negocios',
    title: 'Plan de Negocios Ejecutable',
    subtitle: 'La herramienta formal y estructurada que traduce una estrategia de innovación en un proyecto ejecutable y financiable.',
    accentColor: 'from-cyan-500 to-blue-600',
    glowColor: 'rgba(6, 182, 212, 0.15)',
    subtopics: [
      {
        anchorId: '6-1',
        id: '6.1',
        title: '6.1 Descripción de la Empresa & Caso de Estudio Nokia',
        concept: 'Detalle formal de la misión, visión, valores corporativos, propuesta de valor única y especificaciones técnicas de la solución comercializada.',
        nokiaCaseStudy: {
          title: 'Caso de Estudio Académico: Misión, Visión y Valores de Nokia',
          mission: '"Connecting People" (Conectando a las personas): Construir puentes para unir a las personas a través de las tecnologías móviles sin importar la distancia.',
          vision: 'Un mundo donde todos estén conectados sin fisuras mediante dispositivos portátiles inteligentes e infalibles.',
          values: '1. Respeto (Respect), 2. Logro (Achievement), 3. Renovación (Renewal), 4. Pasión por la Excelencia (Passion for Excellence).',
          lesson: 'Lección estratégica para Planes de Negocio: Nokia tenía una de las declaraciones de misión más poderosas del mundo, pero la falta de actualización tecnológica en su software de sistema operativo (Symbian vs iOS/Android) provocó su caída frente al iPhone. Un plan de negocios debe alinear la misión con la agilidad tecnológica real.'
        },
        youtubeVideo: {
          videoId: 'lsDMOjhpo9A',
          title: 'Video Educativo: Historia y Caída de Nokia',
          caption: 'Documental académico sobre cómo Nokia pasó del liderazgo global absoluto en telefonía móvil a perder su mercado por subestimar la revolución de los sistemas operativos inteligentes.'
        },
        example: 'Definir una misión clara alineada con la tecnología real como lo hizo Nokia en su época dorada de conectividad móvil.',
        illustrationPlaceholder: {
          title: 'Ilustración 6.1: Caso Nokia: Misión, Visión y Evolución Tecnológica',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo6-nokia-mision.png'
        }
      },
      {
        anchorId: '6-2',
        id: '6.2 & 6.3',
        title: '6.2 & 6.3 Mercado Potencial (TAM, SAM, SOM) y Estudio de Mercado',
        concept: 'Análisis cuantitativo del tamaño del mercado (TAM: Total, SAM: Direccionable, SOM: Alcanzable) y evaluación cualitativa de la competencia directa e indirecta.',
        example: 'TAM: Mercado global de software ($600B), SAM: Software de gestión médica en Latinoamérica ($15B), SOM: Captura del 5% en México en 3 años ($750M).',
        illustrationPlaceholder: {
          title: 'Ilustración 6.2: Círculos Concéntricos del Mercado TAM, SAM y SOM',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo6-tam-sam-som.png'
        }
      },
      {
        anchorId: '6-4',
        id: '6.4',
        title: '6.4 Estrategias de Comercialización y Ventas (4Ps & Funnel)',
        concept: 'Definición de las 4Ps (Producto, Precio, Plaza, Promoción), estrategias de marketing digital y embudos de conversión (funnel de ventas).',
        example: 'Un funnel de ventas digital: 100,000 visitas al sitio web → 5,000 registros de prueba gratis → 250 clientes de pago.',
        illustrationPlaceholder: {
          title: 'Ilustración 6.4: Embudo de Ventas Digital & Las 4Ps',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo6-funnel-ventas.png'
        }
      },
      {
        anchorId: '6-5',
        id: '6.5',
        title: '6.5 Administración y Operaciones',
        concept: 'Estructura organizacional, organigrama, perfiles de puestos, flujos operativos cotidianos, requerimientos de infraestructura tecnológica y gestión de proveedores clave.',
        example: 'El flujo operativo de un e-commerce: Recepción de orden API → Verificación de inventario → Empacado en almacén → Despacho con paquetería.',
        illustrationPlaceholder: {
          title: 'Ilustración 6.5: Organigrama & Flujo Operativo de la Cadena de Suministro',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo6-operaciones.png'
        }
      },
      {
        anchorId: '6-6',
        id: '6.6',
        title: '6.6 Estudio Financiero: Costos Fijos, Variables, Totales & Punto de Equilibrio',
        concept: 'El análisis financiero clasifica los egresos en Costos Fijos (CF: renta, salarios administrativos, seguros) y Costos Variables (CV: materias primas, comisiones de venta, empaque).',
        costBreakdown: [
          { type: 'Costos Fijos (CF)', desc: 'Gastos constantes que la empresa debe cubrir independientemente de su nivel de producción o ventas (ej. renta de instalaciones, salarios base, seguros).' },
          { type: 'Costos Variables (CV)', desc: 'Egresos que cambian en proporción directa al volumen de unidades producidas o servicios prestados (ej. materias primas, mano de obra directa, empaque, comisiones).' },
          { type: 'Costos Totales (CT)', formula: 'CT = CF + CV', desc: 'Consolidado financiero total resultante de la suma de la totalidad de costos fijos y variables del período.' }
        ],
        formula: 'Q = \\frac{CF}{P - CV_u}',
        detail: 'Regla de Redondeo de Equilibrio: Si el cálculo del número de unidades Q resulta en una cifra decimal (ej. 416.3 unidades), se aplica la función techo \\lceil Q \\rceil (o se añade +1 entero al redondeo) para garantizar que la empresa cubra el 100% de sus costos fijos y variables sin incurrir en pérdidas.',
        example: 'Si los CF = $10,000 USD, Precio (P) = $50 USD y Costo Variable Unitario (CV_u) = $26 USD, el Margen = $24. La fórmula da Q = 10,000 / 24 = 416.66 unidades. Aplicando la regla de redondeo (+1 decimal), se requieren 417 unidades vendidas para lograr el equilibrio perfecto.',
        isInteractiveCostQuiz: true,
        isInteractiveBreakEvenCalc: true
      },
      {
        anchorId: '6-7',
        id: '6.7',
        title: '6.7 Aspectos Legales y Regulatorios',
        concept: 'Constitución jurídica de la empresa (ej. S.A. de C.V.), registro y protección de marcas y patentes ante las instancias correspondientes, obligaciones fiscales, contratos laborales y normativas regulatorias sectoriales.',
        example: 'Registrar la marca del software ante el IMPI (México) y establecer contratos de confidencialidad (NDA) con todos los desarrolladores.',
        illustrationPlaceholder: {
          title: 'Ilustración 6.7: Hoja de Ruta de Cumplimiento Legal & Propiedad Intelectual',
          desc: 'Espacio reservado para cualquier formato de imagen (PNG, JPG, WebP, SVG, GIF, AVIF).',
          suggestedDimensions: '1200 x 800 px',
          suggestedFileName: 'public/images/modulo6-aspectos-legales.png'
        }
      }
    ]
  }
];
