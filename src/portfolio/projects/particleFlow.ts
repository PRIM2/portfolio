import type { Project } from '../model'

export default {
  activityId: 'monte-carlo',
  repository: 'https://github.com/PRIM2/particleFlow',
  blocks: [
    {
      kind: 'paragraph',
      text: {
        es: 'Para buscar desintegraciones de partículas de vida larga, primero hay que estimar el fondo del detector. Simulé el transporte de las partículas que nacen en las colisiones y de las que se generan en el blindaje para ver cuáles alcanzan las cámaras.',
        en: 'To search for decays of long-lived particles, you first need an estimate of the detector background. I simulated the transport of particles produced in collisions and in the shielding to see which reached the chambers.',
      },
    },
    {
      kind: 'heading',
      text: {
        es: 'Primeras simulaciones con Geant4',
        en: 'First simulations with Geant4',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Empecé aprendiendo C++ y Geant4. Mi primera prueba fue un haz de protones que viajaba por el vacío hacia un detector. Así pude comprobar la geometría y el registro de partículas antes de introducir materiales.',
        en: 'I started by learning C++ and Geant4. For my first test I sent a proton beam through a vacuum towards a detector. That let me check the geometry and how particle entries were recorded before introducing any materials.',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Usé Pythia para generar colisiones de protones y HepMC3 para guardar los eventos. Separé la generación, el transporte y el análisis en Python para poder probar cada etapa por su cuenta.',
        en: 'I used Pythia to generate proton collisions and HepMC3 to store the events. I separated event generation, transport and analysis in Python so I could test each stage on its own.',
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
        es: 'Probé ParticleFlow y FastDigi en vacío, en aire y con un muro de hormigón. Partí de los mismos eventos en ambos programas y comparé cuántas partículas llegaban al detector, con qué energía y desde qué dirección.',
        en: 'I tested ParticleFlow and FastDigi in vacuum, in air and with a concrete wall. I fed both programs the same events and compared how many particles reached the detector, their energies and their directions of arrival.',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Al leer el código de FastDigi tuve que distinguir los supuestos que podía mantener de las diferencias entre los programas, como las superficies donde registraban las partículas.',
        en: 'Reading the FastDigi code meant working out which assumptions I could match and where the programs differed, including the surfaces where they recorded particles.',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'En ParticleFlow dejé la geometría en un archivo de configuración. Para cambiar un material, mover un bloque o variar su espesor, bastaba con editar ese archivo. No hacía falta recompilar.',
        en: 'I put the ParticleFlow geometry in a configuration file. To change a material, move a block or adjust its thickness, I could edit that file without recompiling.',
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
        es: 'Modelé el diseño previsto de CODEX-β con dos bloques de plomo, un centelleador, un muro de hormigón y las cámaras de detección. Las gráficas recogen la energía, la dirección y el número de partículas que entraron en cada elemento.',
        en: 'I modelled the proposed CODEX-β layout with two lead blocks, a scintillator, a concrete wall and the detector chambers. The plots show how many particles entered each component, their energies and their directions of arrival.',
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
        es: 'En la misma simulación, las cámaras de placas resistivas (RPC) registraron 0,0027 entradas por evento. Las cámaras están más lejos del punto de colisión y cubren un ángulo sólido menor.',
        en: 'In the same simulation, the resistive plate chambers (RPCs) recorded 0.0027 entries per event. The chambers are further from the collision point and cover a smaller solid angle.',
      },
      lazy: true,
    },
    {
      kind: 'paragraph',
      text: {
        es: 'Automaticé un barrido de 175 configuraciones con 1.000 eventos cada una. Llegaron tan pocas partículas a las cámaras que las fluctuaciones ocultaban cualquier tendencia. Para estudiar el efecto del plomo, usé las entradas en el muro como indicador indirecto del flujo hacia las cámaras.',
        en: 'I automated a scan of 175 configurations with 1,000 events each. So few particles reached the chambers that fluctuations obscured any trend. To study the effect of lead, I used entries into the wall as a proxy for the flux towards the chambers.',
      },
    },
    {
      kind: 'paragraph',
      text: {
        es: 'En barridos separados, la reducción de entradas empezó a ser menor a partir de unos 1,8 m de plomo y 2,6 m de hormigón de espesor total. En el caso del hormigón, las reducciones adicionales eran comparables a las fluctuaciones estadísticas.',
        en: 'In separate scans, the reduction in particle entries started to level off beyond total thicknesses of about 1.8 m of lead and 2.6 m of concrete. For concrete, the further reductions were comparable to the statistical fluctuations.',
      },
    },
  ],
} satisfies Project
