import type { Activity } from './model'

export const activities: Activity[] = [
  {
    id: 'ucm',
    start: 2026,
    end: 'ongoing',
    startsInSeptember: true,
    categories: ['education'],
    organization: 'UCM · Madrid',
    title: {
      es: 'Máster en Ciencias Actuariales',
      en: 'Master’s in Actuarial Science',
    },
    summary: {
      es: 'El máster incluye la valoración actuarial de seguros de vida y rentas a partir de hipótesis de mortalidad y descuento. En modelización del riesgo, la formación abarca el uso de cópulas para estudiar la dependencia en cola y su efecto sobre la distribución de pérdidas agregadas, así como la estimación del VaR y del Expected Shortfall mediante la teoría de valores extremos.',
      en: 'The master’s programme covers the actuarial valuation of life insurance and annuities under mortality and discounting assumptions. Risk modelling covers copulas and the effect of tail dependence on aggregate loss distributions, as well as the estimation of VaR and Expected Shortfall using extreme value theory.',
    },
    shortTitle: {
      es: 'Máster en Ciencias Actuariales',
      en: 'Master’s in Actuarial Science',
    },
  },
  {
    id: 'monte-carlo',
    timelineParent: 'udc',
    start: 2025,
    end: 2026,
    categories: ['projects', 'education'],
    organization: 'UDC · CODEX-β / LHCb / CERN',
    title: {
      es: 'ParticleFlow',
      en: 'ParticleFlow',
    },
    summary: {
      es: 'Desarrollé ParticleFlow en mi trabajo de fin de grado para estimar cuántas partículas ordinarias llegan a las cámaras de CODEX-β, el prototipo a escala de CODEX-b para el entorno de LHCb en el CERN.',
      en: 'For my undergraduate thesis I built ParticleFlow to estimate how many ordinary particles reach the chambers of CODEX-β, a small-scale CODEX-b demonstrator for the LHCb environment at CERN.',
    },
    shortTitle: {
      es: 'ParticleFlow (TFG)',
      en: 'ParticleFlow (thesis)',
    },
  },
  {
    id: 'citic',
    timelineParent: 'udc',
    start: 2025,
    end: 2025,
    categories: ['experience', 'projects'],
    organization: 'CITIC · UDC',
    title: {
      es: 'Simulación numérica en CPU y GPU',
      en: 'Numerical simulation on CPUs and GPUs',
    },
    summary: {
      es: 'En el CITIC escribí programas en C++ para simular la advección en una y dos dimensiones. Comparé la precisión y los tiempos de ejecución con OpenMP y CUDA. También preparé un prototipo para la ecuación de Burgers en una dimensión.',
      en: 'At CITIC I wrote C++ programs to simulate advection in one and two dimensions. I compared accuracy and runtime using OpenMP and CUDA. I also built a prototype for the one-dimensional Burgers equation.',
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
    startsInSeptember: true,
    categories: ['education'],
    organization: 'UOC',
    title: {
      es: 'Ingeniería Informática',
      en: 'Computer Engineering',
    },
    summary: {
      es: 'El grado en Ingeniería Informática me ha dado un método para diagnosticar fallos y resultados inesperados. Empiezo por reproducir el problema en un caso sencillo y reviso cada etapa del proceso hasta identificar su causa. Este enfoque me permite resolver incidencias con autonomía y, cuando son recurrentes, desarrollar soluciones que otros miembros del equipo puedan verificar y mantener.',
      en: 'Studying computer engineering has taught me a systematic way to diagnose failures and unexpected results. I start by reproducing the problem in a simple case, then review each step to identify its cause. This approach helps me resolve issues independently and develop solutions for recurring problems that other team members can verify and maintain.',
    },
    shortTitle: {
      es: 'Grado en Ingeniería Informática',
      en: 'Computer Engineering degree',
    },
  },
  {
    id: 'hypertoolkit',
    timelineParent: 'udc',
    start: 2024,
    end: 2025,
    categories: ['projects'],
    organization: 'CICA · UDCsolids',
    title: {
      es: 'HyPer TolKit',
      en: 'HyPer TolKit',
    },
    summary: {
      es: 'En segundo de Nanociencia y Nanotecnología, el grupo UDCsolids del CICA me encargó una herramienta para comparar perovskitas híbridas. Reuní los datos en una base y desarrollé HyPer TolKit para detectar tendencias y elegir qué composiciones estudiar en el laboratorio.',
      en: 'In my second year of Nanoscience and Nanotechnology, the UDCsolids group at CICA asked me to build a tool for comparing hybrid perovskites. I brought the data into one database and built HyPer TolKit to look for trends and shortlist compositions for lab testing.',
    },
    shortTitle: {
      es: 'HyPer TolKit',
      en: 'HyPer TolKit',
    },
  },
  {
    id: 'cica',
    timelineParent: 'udc',
    start: 2024,
    end: 2024,
    categories: ['experience'],
    organization: 'CICA · UDCsolids',
    title: {
      es: 'Laboratorio de estado sólido',
      en: 'Solid-state laboratory',
    },
    summary: {
      es: 'Durante mis prácticas preparé, sinteticé y caractericé muestras. En el laboratorio se planteaban retirar un medidor de tensión de 12.000 € porque no conseguían hacerlo funcionar. El aparato no tenía USB. Programé el intercambio de señales con el medidor y escribí una API para leer las mediciones y dibujar las gráficas.',
      en: 'During my internship I prepared, synthesised and characterised samples. The lab was considering retiring a €12,000 voltage meter because they couldn’t get it to work. The meter had no USB port. I programmed the signals to and from the instrument and wrote an API to read and plot its measurements.',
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
    startsInSeptember: true,
    endsBeforeSeptember: true,
    categories: ['experience'],
    organization: 'Play Code Academy / Freelance',
    title: {
      es: 'Docencia',
      en: 'Teaching',
    },
    summary: {
      es: 'Enseñé robótica básica, electrónica y Python a niños mediante ejercicios prácticos y pequeños proyectos con Arduino. También di clases de matemáticas a estudiantes de cursos anteriores de mi grado, con especial atención a la resolución de ecuaciones diferenciales.',
      en: 'I taught children basic robotics, electronics and Python through hands-on exercises and small Arduino projects. I also tutored students from earlier years of my degree in maths, mainly on solving differential equations.',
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
    startsInSeptember: true,
    endsBeforeSeptember: true,
    categories: ['personal'],
    organization: 'CEDA · A Coruña',
    title: {
      es: 'Ballet',
      en: 'Ballet',
    },
    summary: {
      es: 'Empecé ballet en A Coruña sin experiencia y llegué a dedicarle unas quince horas semanales en el conservatorio. Fue la etapa más exigente de mi formación. Aprender la técnica desde cero era tan difícil como el esfuerzo físico. Lo que más me impresionó fue ver cuánto se exigían mis compañeros sin esperar a que el profesor les corrigiera. Desde entonces me pido ese mismo rigor al trabajar.',
      en: 'I took up ballet in A Coruña with no prior training and ended up spending about fifteen hours a week at the conservatory. It was the hardest part of my education. Learning the technique from scratch was as demanding as the physical work. What stayed with me was how much my classmates expected of themselves without waiting for a teacher to correct them. I’ve tried to bring that same rigour to my work since then.',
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
    startsInSeptember: true,
    endsBeforeSeptember: true,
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
    startsInSeptember: true,
    endsBeforeSeptember: true,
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
    startsInSeptember: true,
    endsBeforeSeptember: true,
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
      es: 'Empecé a jugar al ajedrez a los seis años. Más adelante, un equipo de Alicante me invitó a competir como jugador federado. Cada vez dedicaba más horas a preparar las partidas. Al final decidí dejar de competir.',
      en: 'I started playing chess at six. A team in Alicante later invited me to play in federation competitions. As I moved up, I spent more and more time preparing for matches. Eventually I decided to stop competing.',
    },
    shortTitle: {
      es: 'Ajedrez federado',
      en: 'Competitive chess',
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
    startsInSeptember: true,
    endsBeforeSeptember: true,
    categories: ['personal'],
    organization: 'G. S. Khanhiwara · Alicante',
    title: {
      es: 'Scouts',
      en: 'Scouts',
    },
    summary: {
      es: 'Estuve doce años en el grupo scout Khanhiwara. Allí aprendí desde pequeño a organizar actividades con gente de distintas edades, a hacerme cargo de mi parte y a resolver los imprevistos que surgían.',
      en: 'I spent twelve years with the Khanhiwara scout group. It’s where I learned to organise activities with people of different ages, take responsibility for my part and deal with problems as they came up.',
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
    startsInSeptember: true,
    endsBeforeSeptember: true,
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
