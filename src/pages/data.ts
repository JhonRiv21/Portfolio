import LanguagesIcon from '../assets/icons-svg/languages.astro'
import PostgreIcon from '../assets/icons-svg/postgre.astro'
import ReactIcon from '../assets/icons-svg/react.astro'
import AutomationIcon from '../assets/icons-svg/automation.astro'
import CssIcon from '../assets/icons-svg/css.astro'
import PostmanIcon from '../assets/icons-svg/postman.astro'
import GitIcon from '../assets/icons-svg/git.astro'
import BriefCaseIcon from '../assets/icons-svg/briefcase.astro'
import LinkTicLogo from '../assets/linktic.svg'
import WimbuLogo from '../assets/wimbu.svg'

import JavascriptLogo from '../assets/icons-svg/javascript.astro'
import TypescriptLogo from '../assets/icons-svg/typescript.astro'
import SveltekitLogo from '../assets/icons-svg/sveltekit.astro'
import VueLogo from '../assets/icons-svg/vue.astro'
import AstroLogo from '../assets/icons-svg/astro.astro'
import ReactLogo from '../assets/icons-svg/reactbig.astro'
import TailwindLogo from '../assets/icons-svg/tailwindcss.astro'
import SupabaseLogo from '../assets/icons-svg/supabase.astro'
import NodeJsLogo from '../assets/icons-svg/nodejs.astro'
import ExpoLogo from '../assets/icons-svg/expo.astro'

import OrbitVid from '../assets/projects/orbit.mp4'
import HistoricalChessVid from '../assets/projects/historicalchess.mp4'
import BlockfrontVid from '../assets/projects/blockfront.mp4'
import MuseumVid from '../assets/projects/museum.mp4'
import RadarVid from '../assets/projects/radar.mp4'
import BpmnSmartVid from '../assets/projects/bpmnsmart.mp4'

export const skills = [
  {
    icon: LanguagesIcon,
    text: 'Lenguajes de programación: TypeScript, JavaScript.'
  },
  {
    icon: PostgreIcon,
    text: 'Backend / Bases de datos: Node.js (Express), PostgreSQL, Firebase, Supabase, Railway, Render.'
  },
  {
    icon: ReactIcon,
    text: 'Frontend: Svelte, SvelteKit, React, React Native + Expo, Astro, Vue, Next.js, Vite.'
  },
  {
    icon: GitIcon,
    text: 'DevOps / Despliegue: Git, GitHub, Azure Pipelines (CI/CD), Vercel, Railway.'
  },
  {
    icon: CssIcon,
    text: 'Diseño y estilos: TailwindCSS, SCSS, Bootstrap, MUI, Shadcn, Flowbite, Figma.'
  },
  {
    icon: PostmanIcon,
    text: 'Testing / Automatización: Vitest, Postman, Swagger, Puppeteer, K6, SonarQube, Unlighthouse.'
  },
  {
    icon: AutomationIcon,
    text: 'Metodologías y prácticas: Revisión de PRs, mentoría técnica, estándares de calidad, planificación de entregas.'
  },
  {
    icon: BriefCaseIcon,
    text: 'Liderazgo técnico: Definición de tecnologías y metodologías, coordinación de equipos frontend, promoción de buenas prácticas de desarrollo.'
  }
]

const CAREER_START = new Date(2023, 3)

export function getYearsOfExperience(): number {
  const now = new Date()
  const diffMonths = (now.getFullYear() - CAREER_START.getFullYear()) * 12 + (now.getMonth() - CAREER_START.getMonth())
  return Math.max(1, Math.floor(diffMonths / 12))
}

export const experience = [
  {
    image: LinkTicLogo,
    name: 'Linktic S.A.S. - Bogotá D.C.',
    jobposition: 'Desarrollador Front-End Semisenior',
    date: 'Julio 2025 - Actualidad, Bogotá D.C.',
    description1: 'Actualmente hago desarrollo y soporte de aplicativos internos y para el CNE, asegurando la calidad y escalabilidad de las soluciones fullstack.',
    description2: 'Lidero un equipo de desarrollo para el departamento de marketing, definiendo estándares técnicos y coordinando entregas.'
  },
  {
    image: LinkTicLogo,
    name: 'Linktic S.A.S. - Bogotá D.C.',
    jobposition: 'Desarrollador Front-End',
    date: 'Marzo 2024 - Febrero 2025, Bogotá D.C.',
    description1: 'Me desempeñé como líder frontend en dos importantes proyectos, en el último pude definir las tecnologías desde el inicio, metodologías para el área, realizar las entrevistas técnicas y gestionar según las necesidades técnicas. Dirigiendo un equipo de 14 desarrolladores frontend para el desarrollo del Core.',
    description2: 'Además de las tareas diarias de desarrollo y soporte que realizaba a diario, siempre intenté estar contextualizado sobre las funcionalidades y nuevos requerimientos de los diferentes módulos del aplicativo para poder realizar un apoyo transversal óptimo a mi equipo.'
  },
  {
    image: WimbuLogo,
    name: 'Wimbu S.A.S. - Bogotá D.C.',
    jobposition: 'Desarrollador Front-End',
    date: 'Abril 2023 - Febrero 2024, Bogotá D.C.',
    description1: 'Inicié apoyando diversos equipos en distintos proyectos, adaptándome rápidamente a diferentes metodologías, procesos y tecnologías en sistemas ecommerce, Core, SGDEA, CRM y distintos MVPs.',
    description2: 'Con el tiempo, asumí el liderazgo de pequeños equipos en proyectos de corto plazo. Gracias a los resultados obtenidos, obtuve el liderazgo en proyectos más complejos con una mayor cantidad de desarrolladores.'
  }
]

export const habilitiesCarousel = [
  {
    icon: JavascriptLogo,
    text: 'JAVASCRIPT'
  },
  {
    icon: TypescriptLogo,
    text: 'TYPESCRIPT'
  },
  {
    icon: SveltekitLogo,
    text: 'SVELTEKIT'
  },
  {
    icon: VueLogo,
    text: 'VUE'
  },
  {
    icon: AstroLogo,
    text: 'ASTRO'
  },
  {
    icon: ReactLogo,
    text: 'REACT'
  },
  {
    icon: ExpoLogo,
    text: 'EXPO'
  },
  {
    icon: TailwindLogo,
    text: 'TAILWINDCSS'
  },
  {
    icon: SupabaseLogo,
    text: 'SUPABASE'
  },
  {
    icon: NodeJsLogo,
    text: 'NODEJS'
  }
]

export const dataProjects = [
  {
    image: HistoricalChessVid,
    name: 'Historical Chess',
    description:
      'Todos los campeonatos del mundo de ajedrez, de 1886 a 2026, partida por partida. Más de 1.100 partidas para reproducir con el análisis de Stockfish en cada jugada, la evolución del marcador y las historias de cada match. Modo oscuro, opciones de lectura accesible y bilingüe ES/EN.',
    stack: 'Astro 7, Svelte 5, TypeScript, Stockfish',
    role: 'Proyecto Frontend',
    github: 'https://github.com/JhonRiv21/HistoricalChess',
    page: 'https://historical-chess.riverogz.com/'
  },
  {
    image: BlockfrontVid,
    name: 'Blockfront',
    description:
      'Shooter voxel en primera persona que corre en el navegador, sin registro ni descargas. Construyes, cavas y peleas contra bots en tres modos: captura la bandera, duelo por equipos y todos contra todos. Mapa destructible, TNT, tres dificultades y motor voxel propio. Se juega en computador, en español o inglés.',
    stack: 'Three.js, Svelte 5, TypeScript, Web Workers',
    role: 'Proyecto Frontend / Videojuego',
    github: 'https://github.com/JhonRiv21/BlockFront',
    page: 'https://blockfront.riverogz.com/'
  },
  {
    image: MuseumVid,
    name: 'Museum',
    description:
      'Museo virtual en 3D en el navegador: un recorrido guiado por tres salas —paleontología, vuelo y espacio, civilizaciones antiguas— con escaneos reales de museos como el Smithsonian y el Louvre. Click en una pieza para acercarte, girarla y leer su ficha. Modelos optimizados con Draco y WebP, y render estable a 30 fps.',
    stack: 'Three.js, Astro, TypeScript, gltf-transform',
    role: 'Proyecto Frontend 3D',
    github: 'https://github.com/JhonRiv21/Museum',
    page: 'https://museum.riverogz.com/'
  },
  {
    image: RadarVid,
    name: 'Radar',
    description:
      'Tablero público de amenazas naturales en curso —sismos, incendios, inundaciones, tormentas y sequías— sobre un globo interactivo. Reúne tres fuentes oficiales (USGS, NASA EONET y GDACS) que se actualizan solas, con filtros por tipo, país y rango, y bilingüe EN/ES.',
    stack: 'Next.js 16, TypeScript, Drizzle + Postgres, MapLibre',
    role: 'Proyecto Fullstack',
    github: 'https://github.com/JhonRiv21/Radar',
    page: 'https://radar.riverogz.com/'
  },
  {
    image: OrbitVid,
    name: 'Orbit',
    description:
      'Globo 3D en vivo con los más de 16.000 satélites activos —la ISS, el Hubble, Starlink, GPS— calculados en el navegador con SGP4 a partir de los datos de CelesTrak. Toca un satélite para seguirlo y ver su órbita. Los datos se actualizan solos cada pocas horas y es bilingüe EN/ES.',
    stack: 'Next.js 16, TypeScript, Drizzle + Postgres, Three.js',
    role: 'Proyecto Fullstack',
    github: 'https://github.com/JhonRiv21/Orbit',
    page: 'https://orbit.riverogz.com/'
  },
  {
    image: BpmnSmartVid,
    name: 'BPMNSmart',
    description:
      'Plataforma fullstack para diseñar, versionar y gestionar diagramas BPMN de forma intuitiva y segura. Soporta autenticación con Google, autoguardado, historial de versiones y exportación en XML.',
    stack: 'SvelteKit, bpmn.io, Render, Express, TailwindCSS',
    role: 'Proyecto Fullstack',
    github: 'https://github.com/JhonRiv21/BPMNSmart',
    page: 'https://bpmn-smart.vercel.app/'
  }
]
