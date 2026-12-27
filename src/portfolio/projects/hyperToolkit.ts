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
        es: 'Para comparar perovskitas híbridas, necesitaba saber qué iones tenía cada material y qué tamaño y forma tenían. Recopilé esos datos de la bibliografía e incorporé medidas que me facilitó el grupo UDCsolids.',
        en: 'To compare hybrid perovskites, I needed to know which ions each material contained, along with their size and shape. I collected data from published studies and added measurements from the UDCsolids group.',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Organicé los datos en cuatro tablas JSON y usé identificadores SMILES para enlazar cada composición con sus iones. Los 136 registros de materiales remiten a 71 DOI distintos, que permiten consultar las publicaciones de origen.',
        en: 'I organised the data into four JSON tables and used SMILES identifiers to link each composition to its ions. The 136 material records contain 71 distinct DOIs that point to the source publications.',
      },
    },
    {
      kind: 'image',
      file: 'perovskites.png',
      width: 1000,
      height: 750,
      caption: {
        es: 'Factor de tolerancia frente a la globularidad del catión A. El color de cada punto identifica el anión.',
        en: 'Tolerance factor plotted against the globularity of the A-site cation. Each point is coloured by anion.',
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
        es: 'La calculadora estima cómo encajan tres iones mediante el factor de tolerancia extendido de Goldschmidt. El buscador parte de un intervalo para ese factor y devuelve las combinaciones que caen dentro de él.',
        en: 'The calculator uses the extended Goldschmidt tolerance factor to estimate how three ions fit together. The search tool takes a range for that factor and returns combinations that fall within it.',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Desarrollé la aplicación con HTML, CSS y JavaScript. Desde el navegador se puede situar un candidato en el gráfico junto a los materiales publicados, consultar sus referencias y exportar el gráfico.',
        en: 'I built the app with HTML, CSS and JavaScript. In the browser you can plot a candidate alongside published materials, look up their references and export the plot.',
      },
    },
  ],
} satisfies Project
