import type { Project } from '../model'

export default {
  activityId: 'monte-carlo',
  repository: 'https://github.com/PRIM2/particleFlow',
  blocks: [
    {
      kind: 'paragraph',
      text: {
        es: 'La búsqueda de partículas de vida larga que puedan desintegrarse en partículas ordinarias requiere conocer el fondo del detector. Para ello, he estudiado qué partículas procedentes de las colisiones o generadas en el propio blindaje alcanzan las cámaras de detección.',
        en: 'Searching for long-lived particles that may decay into ordinary particles requires an estimate of detector background. I studied which particles produced in the collisions or in the shielding itself reach the detector chambers.',
      },
    },
    {
      kind: 'heading',
      text: {
        es: 'De C++ a las primeras simulaciones',
        en: 'From C++ to the first simulations',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'He comenzado por aprender C++ y familiarizarme con Geant4. Para comprobar cómo se propagan las partículas en el modelo, he simulado primero un haz de protones en el vacío. Este caso sencillo me ha permitido comprobar la geometría y el registro de partículas antes de introducir materiales.',
        en: 'I started by learning C++ and then learnt to use Geant4 to describe materials and track particles through them. A beam of protons travelling through a vacuum towards a detector gave me a simple case with a predictable outcome.',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Después he integrado Pythia para generar colisiones de protones y HepMC3 para guardar los eventos. Al separar la generación, el transporte y el análisis en Python, he aprendido a diseñar módulos que puedo probar de forma independiente.',
        en: 'I integrated Pythia to generate proton collisions and HepMC3 to store events. Separating generation, transport and Python analysis taught me to design modules that I could test independently.',
      },
    },
    {
      kind: 'heading',
      text: {
        es: 'Comprobaciones con FastDigi',
        en: 'Cross-checks with FastDigi',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'He utilizado FastDigi como referencia para contrastar casos concretos en vacío, en aire y con un muro de hormigón. A partir de los mismos eventos, he comparado el número de partículas, su energía y la dirección de llegada.',
        en: 'I used FastDigi as a reference for specific tests in vacuum, in air and with a concrete wall. Using identical input events, I compared particle counts, energies and arrival directions.',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Trabajar con el repositorio de otros colaboradores me ha enseñado a interpretar estilos de programación distintos y a identificar qué supuestos debía mantener para que las comparaciones fueran válidas.',
        en: 'Working with collaborators’ code taught me to navigate different programming styles and identify the assumptions I needed to preserve for a valid comparison.',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'En ParticleFlow he generalizado la definición de las geometrías. Al separar la configuración del código de transporte, he podido modificar los materiales, las posiciones y las dimensiones de cada elemento sin recompilar el programa.',
        en: 'In ParticleFlow I generalised the geometry definition. Separating configuration from transport code allowed me to change materials, positions and dimensions without recompiling the program.',
      },
    },
    {
      kind: 'heading',
      text: {
        es: 'Aplicación al diseño de CODEX-β',
        en: 'Applying the model to CODEX-β',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Finalmente, he modelado una geometría realista del entorno de CODEX-β, con dos bloques de plomo, un centelleador, un muro de hormigón y las cámaras de detección. Las gráficas muestran cómo cambian la energía, la dirección y el número de partículas que llegan a distintas partes del montaje.',
        en: 'I then modelled the proposed CODEX-β layout with two lead blocks, a scintillator, a concrete wall and the detector chambers. The plots show how the energy, direction and number of particles vary across the assembly.',
      },
    },
    {
      kind: 'image',
      file: 'particleflow.png',
      width: 884,
      height: 177,
      caption: {
        es: 'Dos vistas de las trayectorias simuladas. El punto de colisión está a la izquierda y las cámaras de detección, a la derecha.',
        en: 'Two views of simulated tracks. The collision point is on the left and the detector chambers on the right.',
      },
    },
    {
      kind: 'image',
      file: 'impacts.svg',
      width: 1152,
      height: 504,
      caption: {
        es: 'En 100.000 eventos simulados se registraron, de media, 19,45 entradas por evento en el primer bloque de plomo y 2,10 en el centelleador.',
        en: 'Over 100,000 simulated events, the first lead block averaged 19.45 entries per event and the scintillator averaged 2.10.',
      },
      lazy: true,
    },
    {
      kind: 'image',
      file: 'chambers.svg',
      width: 1152,
      height: 504,
      caption: {
        es: 'En la misma geometría, las cámaras RPC registraron solo 0,0027 entradas por evento. La distancia y la geometría también influyen en esta diferencia.',
        en: 'In the same geometry, the RPC chambers recorded only 0.0027 entries per event. Distance and geometry also contribute to this difference.',
      },
      lazy: true,
    },
    {
      kind: 'paragraph',
      text: {
        es: 'He automatizado un barrido de 175 configuraciones con 1.000 eventos por configuración. La escasez de entradas en las cámaras me ha llevado a revisar cómo interpretar los resultados. Para estudiar el efecto del plomo he utilizado las entradas en el muro como indicador indirecto del flujo hacia las cámaras, donde la variabilidad estadística dificultaba identificar una tendencia.',
        en: 'I automated a scan of 175 configurations with 1,000 events each. Too few particles reached the chambers to distinguish a reliable trend. To study the effect of lead, I used entries into the wall as a proxy for the flux towards the chambers.',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'En simulaciones independientes he observado que el beneficio de aumentar el espesor del blindaje empieza a disminuir a partir de unos 1,8 m de plomo y 2,6 m de hormigón.',
        en: 'In separate simulations I found diminishing gains beyond approximately 1.8 m of lead and 2.6 m of concrete.',
      },
    },
  ],
} satisfies Project
