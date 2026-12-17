import type { Activity } from './model'

export const activities: Activity[] = [
  {
    id: 'ucm',
    start: 2026,
    end: 'ongoing',
    categories: ['education'],
    organization: 'UCM · Madrid',
    title: {
      es: 'Máster en Ciencias Actuariales',
      en: 'Master’s in Actuarial Science',
    },
    summary: {
      es: 'Estudio la valoración de seguros de vida y rentas, las cópulas y el análisis de pérdidas extremas con R.',
      en: 'I study life insurance and annuity valuation, copulas and extreme losses using R.',
    },
    shortTitle: {
      es: 'Máster en Ciencias Actuariales',
      en: 'Master’s in Actuarial Science',
    },
  },
  {
    id: 'monte-carlo',
    start: 2025,
    end: 2026,
    categories: ['projects', 'education'],
    organization: 'UDC · CODEX-β / LHCb / CERN',
    title: {
      es: 'ParticleFlow',
      en: 'ParticleFlow',
    },
    summary: {
      es: 'En mi trabajo de fin de grado he desarrollado ParticleFlow para estimar el flujo de partículas ordinarias que llega a CODEX-β, el prototipo a escala de CODEX-b diseñado para el entorno del experimento LHCb del CERN.',
      en: 'For my undergraduate thesis I developed ParticleFlow to estimate the flux of ordinary particles reaching CODEX-β, a small-scale CODEX-b demonstrator designed for the LHCb environment at CERN.',
    },
    shortTitle: {
      es: 'ParticleFlow (TFG)',
      en: 'ParticleFlow (thesis)',
    },
  },
  {
    id: 'citic',
    start: 2025,
    end: 2025,
    categories: ['experience', 'projects'],
    organization: 'CITIC · UDC',
    title: {
      es: 'Simulación numérica en CPU y GPU',
      en: 'Numerical simulation on CPUs and GPUs',
    },
    summary: {
      es: 'En el CITIC desarrollé simulaciones de advección en una y dos dimensiones y exploré la ecuación de Burgers en una dimensión. Utilicé C++, OpenMP y CUDA para estudiar la precisión y el rendimiento de los métodos numéricos.',
      en: 'At CITIC I modelled advection in one and two dimensions and explored the one-dimensional Burgers equation. I studied numerical accuracy and performance using C++, OpenMP and CUDA.',
    },
    shortTitle: {
      es: 'Prácticas de investigación en el CITIC',
      en: 'Research internship at CITIC',
    },
  },
  {
    id: 'uoc',
    start: 2024,
    end: 'ongoing',
    categories: ['education'],
    organization: 'UOC',
    title: {
      es: 'Ingeniería Informática',
      en: 'Computer Engineering',
    },
    summary: {
      es: 'Empecé este grado durante mis estudios de Nanociencia y lo compagino con el máster.',
      en: 'I started this degree alongside Nanoscience and continue it alongside my master’s.',
    },
    shortTitle: {
      es: 'Grado en Ingeniería Informática',
      en: 'Computer Engineering degree',
    },
  },
  {
    id: 'hypertoolkit',
    start: 2024,
    end: 2025,
    categories: ['projects'],
    organization: 'CICA · UDCsolids',
    title: {
      es: 'HyPer TolKit',
      en: 'HyPer TolKit',
    },
    summary: {
      es: 'El objetivo de HyPer TolKit es reunir los datos de perovskitas híbridas en una única base de datos para identificar tendencias y mejorar las predicciones antes de realizar ensayos en el laboratorio. El grupo UDCsolids del CICA me encargó esta herramienta de apoyo a la investigación cuando cursaba segundo de Nanociencia y Nanotecnología.',
      en: 'HyPer TolKit brings hybrid perovskite data together in a single database to help researchers identify trends and refine predictions before laboratory testing. The UDCsolids group at CICA asked me to develop this research tool during the second year of my Nanoscience and Nanotechnology degree.',
    },
    shortTitle: {
      es: 'HyPer TolKit',
      en: 'HyPer TolKit',
    },
  },
  {
    id: 'cica',
    start: 2024,
    end: 2024,
    categories: ['experience'],
    organization: 'CICA · UDCsolids',
    title: {
      es: 'Laboratorio de estado sólido',
      en: 'Solid-state laboratory',
    },
    summary: {
      es: 'Durante mis prácticas preparé, sinteticé y caractericé muestras de materiales. También desarrollé una API para un medidor de tensión valorado en 12.000 € que el laboratorio se planteaba retirar porque no conseguía hacerlo funcionar. El equipo carecía de conexión USB, así que tuve que programar el envío y la recepción de cada señal para poder leer las mediciones y representarlas gráficamente.',
      en: 'During my internship I prepared, synthesised and characterised material samples. I also developed an API for a €12,000 voltage meter that the lab was considering retiring because it could no longer get it to work. The instrument had no USB connection, so I programmed the individual signals sent to and received from the device to read and plot the measurements.',
    },
    shortTitle: {
      es: 'Prácticas de laboratorio en el CICA',
      en: 'Lab internship at CICA',
    },
  },
  {
    id: 'teaching',
    start: 2023,
    end: 2026,
    categories: ['experience'],
    organization: 'Play Code Academy / Freelance',
    title: {
      es: 'Docencia',
      en: 'Teaching',
    },
    summary: {
      es: 'Enseñé robótica básica, electrónica y Python a niños mediante ejercicios prácticos y pequeños proyectos con Arduino. También di clases de matemáticas a estudiantes de cursos anteriores de mi grado, con especial atención a la resolución de ecuaciones diferenciales.',
      en: 'I taught children basic robotics, electronics and Python through hands-on exercises and small Arduino projects. I also tutored students in the earlier years of my degree programme in mathematics, focusing on how to solve differential equations.',
    },
    shortTitle: {
      es: 'Docencia en programación y matemáticas',
      en: 'Teaching programming and mathematics',
    },
  },
  {
    id: 'ballet',
    start: 2023,
    end: 2026,
    categories: ['personal'],
    organization: 'CEDA · A Coruña',
    title: {
      es: 'Ballet',
      en: 'Ballet',
    },
    summary: {
      es: 'En A Coruña empecé a estudiar ballet sin experiencia previa y llegué a dedicarle unas quince horas semanales en el conservatorio. Ha sido la etapa más exigente de mi formación. Al esfuerzo físico se sumaba la dificultad de aprender una técnica completamente nueva. Me impresionó especialmente el nivel de exigencia que mis compañeros se imponían incluso fuera de las correcciones del profesorado. Esa experiencia cambió mi forma de trabajar y el nivel de rigor que me pido.',
      en: 'I took up ballet in A Coruña with no prior training and spent around fifteen hours a week at the conservatory. It was the most demanding part of my education. Alongside the physical effort, I had to learn an unfamiliar technique from scratch. What struck me most was how much my classmates expected of themselves even without prompting from our teachers. That experience changed how I work and the standards I set for myself.',
    },
    shortTitle: {
      es: 'Ballet en el CEDA',
      en: 'Ballet at CEDA',
    },
  },
  {
    id: 'english',
    start: 2023,
    end: 2023,
    categories: ['education'],
    organization: 'Cambridge',
    title: {
      es: 'First Certificate',
      en: 'First Certificate',
    },
    summary: {
      es: 'Obtuve el Cambridge First Certificate en 2023 y actualmente preparo el examen C1 Advanced.',
      en: 'I earned the Cambridge First Certificate in 2023 and am currently preparing for C1 Advanced.',
    },
    shortTitle: {
      es: 'Cambridge First Certificate',
      en: 'Cambridge First Certificate',
    },
  },
  {
    id: 'udc',
    start: 2022,
    end: 2026,
    categories: ['education'],
    organization: 'UDC · A Coruña',
    title: {
      es: 'Nanociencia y Nanotecnología',
      en: 'Nanoscience and Nanotechnology',
    },
    summary: {
      es: 'El grado combinó química, biología, física y matemáticas con electrónica y computación científica. Para estudiar un material tenía que relacionar su composición química con su estructura y sus propiedades físicas. En el laboratorio aprendí a preparar y caracterizar muestras. En mi trabajo de fin de grado apliqué la parte matemática y computacional de esa formación a la simulación del transporte de partículas.',
      en: 'My degree combined chemistry, biology, physics and mathematics with electronics and scientific computing. Studying materials meant connecting their chemical composition with their structure and physical properties. In the laboratory I learned to prepare and characterise samples. For my final project I applied the mathematical and computational side of my training to particle transport simulation.',
    },
    shortTitle: {
      es: 'Grado en Nanociencia y Nanotecnología',
      en: 'Nanoscience and Nanotechnology degree',
    },
  },
  {
    id: 'ies',
    start: 2020,
    end: 2022,
    categories: ['education'],
    organization: 'IES Jorge Juan · Alicante',
    title: {
      es: 'Bachillerato de Ciencias',
      en: 'Science Baccalaureate',
    },
    summary: {
      es: 'Cursé el itinerario de ciencias antes de trasladarme a A Coruña.',
      en: 'I followed the science track before moving to A Coruña.',
    },
  },
  {
    id: 'sax',
    start: 2015,
    end: 2022,
    categories: ['personal'],
    organization: 'CPMA · Alicante',
    title: {
      es: 'Saxofón',
      en: 'Saxophone',
    },
    summary: {
      es: 'Cursé estudios profesionales de música en la especialidad de saxofón.',
      en: 'I completed professional music studies specialising in saxophone.',
    },
    shortTitle: {
      es: 'Estudios profesionales de saxofón',
      en: 'Professional saxophone studies',
    },
  },
  {
    id: 'chess',
    start: 2014,
    end: 2015,
    categories: ['personal'],
    organization: 'Alicante',
    title: {
      es: 'Ajedrez',
      en: 'Chess',
    },
    summary: {
      es: 'Empecé a jugar al ajedrez a los seis años. Más adelante, un equipo de Alicante me invitó a competir como jugador federado. Al subir de nivel, la preparación de las partidas requería cada vez más horas de estudio y finalmente decidí dejar la competición.',
      en: 'I started playing chess at six. A team in Alicante later invited me to join them as a registered competitive player. As the level of play rose, preparing for matches took increasingly long hours of study, and I eventually decided to step away from competition.',
    },
    shortTitle: {
      es: 'Ajedrez federado',
      en: 'Federated chess',
    },
  },
  {
    id: 'tennis',
    start: 2012,
    end: 2021,
    categories: ['personal'],
    organization: 'Alicante',
    title: {
      es: 'Tenis',
      en: 'Tennis',
    },
    summary: {
      es: 'Practiqué tenis como afición en la Escuela Municipal de Deportes de Alicante.',
      en: 'I played tennis recreationally at Alicante’s municipal sports school.',
    },
    shortTitle: {
      es: 'Escuela municipal de tenis',
      en: 'Municipal tennis school',
    },
  },
  {
    id: 'scouts',
    start: 2010,
    end: 2022,
    categories: ['personal'],
    organization: 'G. S. Khanhiwara · Alicante',
    title: {
      es: 'Scouts',
      en: 'Scouts',
    },
    summary: {
      es: 'Durante doce años formé parte del grupo scout Khanhiwara. Desde pequeño aprendí a organizar proyectos con personas de distintas edades, a asumir responsabilidades y a resolver por mi cuenta los imprevistos que surgían durante las actividades.',
      en: 'I spent twelve years with the Khanhiwara scout group. From an early age, I learned to organise projects with people of different ages, take responsibility for my work and handle unexpected problems independently.',
    },
    shortTitle: {
      es: 'Grupo scout Khanhiwara',
      en: 'Khanhiwara scout group',
    },
  },
  {
    id: 'band',
    start: 2009,
    end: 2022,
    categories: ['personal'],
    organization: 'UMCA · Alicante',
    title: {
      es: 'Formación musical y banda',
      en: 'Music studies and band',
    },
    summary: {
      es: 'Empecé mis estudios de música antes de entrar en el conservatorio. Seguí tocando en la banda como afición porque disfrutaba de los ensayos y quería mantener el contacto con mis compañeros fuera de clase.',
      en: 'I began studying music before entering the conservatory. I kept playing in the band as a hobby because I enjoyed rehearsing and wanted to stay in touch with my classmates outside lessons.',
    },
    shortTitle: {
      es: 'Formación musical y banda de la UMCA',
      en: 'Music studies and UMCA band',
    },
  },
]
