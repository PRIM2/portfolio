import type { Project } from '../model'

export default {
  activityId: 'citic',
  blocks: [
    {
      kind: 'heading',
      text: {
        es: 'Simular el transporte de una onda',
        en: 'Simulating wave transport',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'En julio de 2025 hice 140 horas de prácticas en el departamento de Matemáticas del CITIC. Empecé sumando vectores para entender cuánto cuesta repartir un cálculo. Después estudié un problema de advección, que describe cómo se desplaza una magnitud arrastrada por un flujo.',
        en: 'In July 2025 I completed a 140-hour internship in the mathematics department at CITIC. I started by adding vectors to understand the cost of distributing a calculation. I then studied advection, which describes how a flow carries a quantity along.',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Para resolver el problema en una dimensión dividí el espacio en celdas y apliqué un método de volúmenes finitos. Guardé por separado el estado anterior y el siguiente para poder actualizar muchas celdas en paralelo. La animación ilustra uno de los casos que estudié, el transporte de una onda senoidal a velocidad constante.',
        en: 'For the one-dimensional problem I divided space into cells and implemented a finite-volume method. Keeping the current and next states separate let me update many cells in parallel. The animation illustrates one example, a sine wave travelling at constant speed.',
      },
    },
    {
      kind: 'wave',
    },
    {
      kind: 'heading',
      text: {
        es: 'De una línea a una superficie',
        en: 'From a line to a surface',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'En dos dimensiones trabajé con ondas senoidales y perfiles gaussianos. El reto era trasladar una superficie en dos direcciones y conservar su forma al cruzar los bordes de una malla periódica. Con OpenMP repartí las filas entre los hilos del procesador. Con CUDA asigné cada celda a un hilo de la GPU.',
        en: 'In two dimensions I worked with sinusoidal waves and Gaussian profiles. The challenge was to move a surface along both axes while preserving its shape across periodic boundaries. I distributed rows across CPU threads with OpenMP and assigned individual cells to GPU threads with CUDA.',
      },
    },
    {
      kind: 'heading',
      text: {
        es: 'Ecuación de Burgers en una dimensión',
        en: 'The one-dimensional Burgers equation',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Después exploré un problema no lineal. En la ecuación de Burgers sin viscosidad, cada parte de la onda se desplaza a una velocidad que depende de su amplitud. Esto permite que una parte alcance a otra y el perfil se vuelva cada vez más abrupto. Desarrollé un prototipo con OpenMP que actualiza cada celda a partir de la diferencia entre los flujos que entran y salen.',
        en: 'I then explored a nonlinear problem. In the inviscid Burgers equation, each part of the wave moves at a speed that depends on its amplitude. One part can catch up with another, steepening the profile. I developed an OpenMP prototype that updates each cell using the difference between incoming and outgoing fluxes.',
      },
    },
    {
      kind: 'heading',
      text: {
        es: 'Precisión y tiempo de ejecución',
        en: 'Accuracy and runtime',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Comparé la aproximación con la solución analítica y medí el error. Con ROOT y FFmpeg preparé animaciones para observar cómo cambiaba la forma de la onda a medida que avanzaba.',
        en: 'I compared the approximation with the analytical solution and measured the error. Using ROOT and FFmpeg, I created animations to examine how the wave changed shape as it travelled.',
      },
    },
    {
      kind: 'timings',
      caption: {
        es: 'Advección 2D · Ejemplo de tiempos de ejecución',
        en: '2D advection · Example execution times',
      },
      measurements: [
        {
          label: {
            es: 'CPU · 1 hilo',
            en: 'CPU · 1 thread',
          },
          milliseconds: 37242,
        },
        {
          label: {
            es: 'CPU · 2 hilos',
            en: 'CPU · 2 threads',
          },
          milliseconds: 21514,
        },
        {
          label: {
            es: 'CPU · 3 hilos',
            en: 'CPU · 3 threads',
          },
          milliseconds: 16827,
        },
        {
          label: {
            es: 'CPU · 4 hilos',
            en: 'CPU · 4 threads',
          },
          milliseconds: 14217,
        },
        {
          label: {
            es: 'CPU · 5 hilos',
            en: 'CPU · 5 threads',
          },
          milliseconds: 12945,
        },
        {
          label: {
            es: 'CPU · 6 hilos',
            en: 'CPU · 6 threads',
          },
          milliseconds: 11998,
        },
        {
          label: {
            es: 'GPU (cálculo)',
            en: 'GPU (compute)',
          },
          milliseconds: 78,
        },
      ],
    },
  ],
} satisfies Project
