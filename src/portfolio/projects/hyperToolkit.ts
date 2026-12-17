import type { Project } from '../model'

export default {
  activityId: 'hypertoolkit',
  repository: 'https://github.com/PRIM2/hyperToolkit',
  demo: {
    url: 'https://prim2.github.io/hyperToolkit/',
    label: {
      es: 'Abrir HyPer TolKit',
      en: 'Launch HyPer TolKit',
    },
  },
  blocks: [
    {
      kind: 'heading',
      text: {
        es: 'De las publicaciones a una base de datos',
        en: 'From papers to a database',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Para comparar perovskitas híbridas necesitaba relacionar la composición de cada material con el tamaño y la forma de sus iones. He recopilado datos de la bibliografía y los he complementado con medidas del grupo UDCsolids.',
        en: 'To compare hybrid perovskites, I needed to relate each material’s composition to the size and shape of its ions. I compiled data from published studies and incorporated measurements by the solid-state group at CICA.',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'He organizado los datos en cuatro tablas JSON y he empleado identificadores químicos SMILES para relacionar cada composición con sus iones. Los 136 registros de materiales remiten a 71 identificadores bibliográficos DOI distintos.',
        en: 'I organised the data into four JSON tables. I linked each composition to its ions through SMILES chemical identifiers and kept references to the original papers. The 136 material records link to 71 distinct publication DOIs.',
      },
    },
    {
      kind: 'image',
      file: 'perovskites.png',
      width: 1000,
      height: 750,
      caption: {
        es: 'Datos de HyPer TolKit. Cada punto relaciona la globularidad con el factor de tolerancia. El color identifica el anión.',
        en: 'HyPer TolKit data. Each point plots tolerance factor against globularity. Colour identifies the anion.',
      },
    },
    {
      kind: 'heading',
      text: {
        es: 'Cómo comparar candidatos',
        en: 'Comparing candidates',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'He desarrollado dos formas de explorar esos datos en el navegador. Si se conocen los tres iones, la calculadora estima su encaje geométrico mediante el factor de tolerancia extendido de Goldschmidt. Si se parte de un intervalo de tolerancia, el buscador encuentra combinaciones candidatas.',
        en: 'I built two ways to explore the data in a browser. Given three ions, the calculator estimates their geometric fit using the extended Goldschmidt tolerance factor. Given a tolerance range, the search tool finds candidate combinations.',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Con HTML, CSS y JavaScript he añadido gráficos interactivos, consulta de referencias y exportación de resultados. La herramienta permite seleccionar qué composiciones merece la pena investigar después en el laboratorio.',
        en: 'Using HTML, CSS and JavaScript, I added interactive plots, reference lookup and data export. The tool helps narrow down which compositions to investigate in the lab.',
      },
    },
  ],
} satisfies Project
