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
        es: 'Hice 140 horas de prácticas en el departamento de Matemáticas del CITIC en julio de 2025. Empecé con sumas de vectores para medir cuándo compensaba repartir el cálculo entre varios hilos. Después pasé a la advección lineal, que describe cómo un flujo desplaza un perfil sin deformarlo.',
        en: 'I spent 140 hours in the mathematics department at CITIC in July 2025. I started with vector addition to measure when splitting the work across threads paid off. I then moved on to linear advection, where a flow carries a profile along without changing its shape.',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Dividí el dominio unidimensional en celdas y apliqué un método de volúmenes finitos. Para calcular el siguiente paso, cada celda necesita los valores del paso anterior. Los guardé en un búfer separado para actualizar varias celdas en paralelo. La animación muestra una onda senoidal que avanza a velocidad constante.',
        en: 'I divided the one-dimensional domain into cells and used a finite-volume method. Each cell needs values from the previous time step. I kept those values in a separate buffer so several cells could be updated in parallel. The animation shows a sine wave travelling at constant speed.',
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
        es: 'En dos dimensiones probé ondas senoidales y perfiles gaussianos en una malla periódica. Al salir por un borde, el perfil reaparece por el opuesto. Con OpenMP repartí filas entre los hilos de la CPU. En CUDA asigné un hilo de la GPU a cada celda.',
        en: 'In two dimensions I tested sine waves and Gaussian profiles on a periodic grid. A profile leaving one edge reappears at the opposite edge. With OpenMP I split the rows across CPU threads. In CUDA I assigned one GPU thread to each cell.',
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
        es: 'En la ecuación de Burgers sin viscosidad, la velocidad de cada parte de la onda depende del valor local de la solución. Una parte puede alcanzar a otra y hacer más pronunciado el perfil. Escribí un prototipo con OpenMP que actualiza cada celda con la diferencia entre el flujo entrante y el saliente.',
        en: 'In the inviscid Burgers equation, the speed of each part of the wave depends on the local value of the solution. One part can catch up with another and steepen the profile. I wrote an OpenMP prototype that updates each cell using the difference between its incoming and outgoing fluxes.',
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
        es: 'Medí el error comparando la aproximación con la solución analítica. Dibujé ambas con ROOT y monté los fotogramas con FFmpeg para ver en qué se separaban los perfiles a medida que avanzaba la onda.',
        en: 'I measured the error against the analytical solution. I plotted both solutions with ROOT and assembled the frames with FFmpeg to see where the profiles diverged as the wave travelled.',
      },
    },
    {
      kind: 'timings',
      caption: {
        es: 'Tiempos de advección 2D registrados durante las prácticas',
        en: '2D advection runtimes recorded during the internship',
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
    {
      kind: 'paragraph',
      text: {
        es: 'La CPU era un Intel Core i5-11400H. La memoria no identifica el modelo de GPU. El cronómetro de CUDA arrancaba después de reservar memoria y copiar los datos a la GPU, y se detenía antes de recuperar el resultado. Los 78 ms corresponden a ese tramo del cálculo. La comparación queda pendiente de reproducir con el mismo alcance de medida en CPU y GPU.',
        en: 'The CPU was an Intel Core i5-11400H. The report does not identify the GPU model. The CUDA timer started after allocating memory and copying data to the GPU, and stopped before the result was copied back. The 78 ms figure covers that part of the computation. The comparison still needs to be reproduced with equivalent timing on the CPU and GPU.',
      },
    },
  ],
} satisfies Project
