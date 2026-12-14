/* =========================================================
   PROJECTS
   ---------------------------------------------------------
   The order here is the order of the grid.

   LANGUAGES
   Any text can be a plain string (same in both languages)
   or an object with both versions:
     title: { en: "Corporate card app", es: "App de tarjetas corporativas" }
   This works for title, client, year, role, services,
   description, block titles/texts, option labels and links.

   categories: one or more of "ux" | "branding" | "graphic"
   cover:      square grid image (1000x1000 recommended)
   blocks:     the content shown under the intro, in order:
     { type: "pair",   images: ["a.jpg", "b.jpg"] }      images side by side (videos work too)
         options:  ratio: "1 / 1" (default "4 / 3")
                   columns: 2    -> wrap into rows, e.g. 4 images as a 2x2 grid
                   scroll: true  -> long page screenshots scroll on hover
     { type: "banner", image: "c.jpg" }                  full-width image, natural height
     { type: "banner", video: { src: "v.mp4", poster: "v.jpg" } }   looping video
     { type: "text",   title: "Optional", text: "..." }  short text
     { type: "split",  images: [{ src, ratio }], title, text }   image(s) left, text right
         wide: true   -> images take 2/3 of the width
         slider: true -> show one image at a time (arrows, dots, swipe)
     { type: "row",    images: [{ src, ratio }, ...] }   images in one row at the same height
         rounded: true -> rounded corners, only for screens (webs, apps)
     { type: "gallery", images: [{ src, ratio }, ...] }  same, but swipeable on mobile (e.g. brochure pages)
         columns: 3 -> grid of N columns on desktop, swipeable on mobile
     { type: "carousel", images: [{ src, ratio }, ...] } sideways carousel with arrows (swipe on mobile)
     { type: "compare", title, text, options: [{ label, images: [...] }, ...] }
         images left, text + option buttons right; the buttons swap the images
     pair/split options: fit: "contain", bg: "#ffffff" (frame background)

   An image can also be an object: { src: "a.jpg", fit: "contain", position: "top" }
   Anything in [brackets] still needs real info.
   ========================================================= */

const CATEGORIES = {
  ux: "UX/UI",
  branding: "Branding",
  graphic: { en: "Graphic Design", es: "Diseño gráfico" },
};

const PROJECTS = [
  /* ---------------- Apothékary ---------------- */
  {
    id: "apothekary",
    title: "Apothékary",
    categories: ["ux", "graphic"],
    client: "Apothékary",
    year: { en: "2024 — Present", es: "2024 — Actualidad" },
    role: { en: "UX/UI Digital Brand Designer", es: "Diseñadora UX/UI y de marca digital" },
    services: {
      en: [
        "UX Research & A/B Testing",
        "Website Redesign",
        "Conversion Optimization",
        "Landing Pages",
        "AI-Generated Assets",
        "Marketing Campaigns",
      ],
      es: [
        "UX Research y A/B Testing",
        "Rediseño web",
        "Optimización de la conversión",
        "Landing pages",
        "Assets generados con IA",
        "Campañas de marketing",
      ],
    },
    description: {
      en: [
        "Apothékary is a fast-growing herbal wellness eCommerce brand. Within a small, agile team, my role spans UX/UI and brand design across every digital touchpoint, working closely with marketing and the creative team on a Shopify platform with a custom CMS.",
        "The website redesign was driven by customer behavior. Using heatmap studies and A/B testing, we made decisions to improve the customer flow across the main touchpoints (homepage, PDP and cart), increasing the conversion rate and reducing checkout drop-off.",
      ],
      es: [
        "Apothékary es una marca de eCommerce de bienestar herbal en pleno crecimiento. Dentro de un equipo pequeño y ágil, mi rol abarca el diseño UX/UI y de marca en todos los puntos de contacto digitales, trabajando de cerca con marketing y el equipo creativo sobre una plataforma Shopify con un CMS a medida.",
        "El rediseño de la web partió del comportamiento de los clientes. A partir de mapas de calor y A/B testing, tomamos decisiones para mejorar el recorrido del cliente en los puntos de contacto principales (homepage, PDP y carrito), aumentando la tasa de conversión y reduciendo el abandono en el checkout.",
      ],
    },
    cover: "img/apothekary/cover.jpg",
    blocks: [
      {
        type: "pair",
        scroll: true,
        ratio: "4 / 5",
        images: ["img/apothekary/homepage-redesign.jpg", "img/apothekary/pdp-take-the-edge-off.jpg"],
      },
      {
        type: "text",
        title: { en: "Proposals & wireframes", es: "Propuestas y wireframes" },
        text: {
          en: "Before any component goes live, the team explores different designs and proposals to find the best solution on both mobile and desktop. Mobile always comes first: more than 90% of our users visit from their phones.",
          es: "Antes de lanzar cualquier componente, el equipo explora distintos diseños y propuestas para encontrar la mejor solución tanto en móvil como en escritorio. El móvil siempre va primero: más del 90% de nuestros usuarios nos visita desde el teléfono.",
        },
      },
      {
        type: "row",
        mobile: "stack",
        rounded: true,
        images: [
          { src: "img/apothekary/banner-vogue.jpg", ratio: "2000 / 779" },
          { src: "img/apothekary/banner-vogue-mobile.jpg", ratio: "818 / 1526" },
        ],
      },
      {
        type: "split",
        scroll: true,
        images: [
          { src: "img/apothekary/landing-every-phase.jpg", ratio: "3 / 4" },
          { src: "img/apothekary/landing-every-phase-mobile.jpg", ratio: "9 / 19" },
        ],
        title: { en: "Marketing campaigns", es: "Campañas de marketing" },
        text: {
          en: "Every marketing campaign, from new product launches to Holiday, has its own landing page, designed for desktop and mobile. Working hand in hand with marketing, each one is built to improve conversion, guiding people from story to product to cart, without ever giving up the brand's aesthetic.",
          es: "Cada campaña de marketing, desde el lanzamiento de un producto hasta la campaña de Navidad, tiene su propia landing page, diseñada para escritorio y móvil. Trabajando mano a mano con marketing, cada una se construye para mejorar la conversión, guiando a las personas de la historia al producto y al carrito, sin renunciar nunca a la estética de la marca.",
        },
      },
      { type: "banner", image: "img/apothekary/banner-daily-rhythm.jpg" },
      { type: "banner", image: "img/apothekary/holiday-banner.jpg" },
      {
        type: "text",
        title: { en: "AI-generated assets", es: "Assets generados con IA" },
        text: {
          en: "Bringing AI into our process opened up a new, collaborative way of working with the creative team. For me as a designer, it meant expanding my role: together we generate and adapt visual assets, from ingredient compositions to short motion loops, so we can keep up with the website's fast pace without losing the brand's look and feel.",
          es: "Incorporar la IA a nuestro proceso abrió una forma nueva y colaborativa de trabajar con el equipo creativo. Para mí, como diseñadora, supuso ampliar mi rol: juntos generamos y adaptamos assets visuales, desde composiciones de ingredientes hasta pequeñas animaciones en bucle, para responder al ritmo rápido de la web sin perder la identidad de la marca.",
        },
      },
      {
        type: "pair",
        ratio: "1 / 1",
        columns: 2,
        images: [
          { src: "img/apothekary/ai-dropper.mp4", poster: "img/apothekary/ai-dropper-poster.jpg" },
          "img/apothekary/ai-mindcraft.jpg",
          "img/apothekary/ai-wildest-greens.jpg",
          { src: "img/apothekary/ai-glass.mp4", poster: "img/apothekary/ai-glass-poster.jpg" },
        ],
      },
    ],
    link: {
      label: { en: "Visit apothekary.com", es: "Visitar apothekary.com" },
      url: "https://www.apothekary.com",
    },
  },

  /* ---------------- Noriko ---------------- */
  {
    id: "noriko",
    title: { en: "Noriko, AI wellness experience", es: "Noriko, experiencia de bienestar con IA" },
    categories: ["ux"],
    client: "Apothékary",
    year: "2025 — 2026",
    role: { en: "UX/UI Digital Brand Designer", es: "Diseñadora UX/UI y de marca digital" },
    services: {
      en: ["Product Design", "Design System", "UX/UI", "MVP & Launch", "AI Experience", "User Feedback & Iteration"],
      es: ["Diseño de producto", "Design system", "UX/UI", "MVP y lanzamiento", "Experiencia con IA", "Feedback de usuarios e iteración"],
    },
    description: {
      en: [
        "Noriko is Apothékary's first in-house app: a personalized wellness experience and a modern take on tongue reading, one of the oldest observational practices in Eastern tradition. Users take a photo of their tongue, answer a few questions and receive an herbal plan tailored to them.",
        "It was built in-house by the digital team, from the design system and the experience to the MVP launch, and it keeps evolving with real user feedback.",
      ],
      es: [
        "Noriko es la primera app interna de Apothékary: una experiencia de bienestar personalizada y una versión moderna de la lectura de la lengua, una de las prácticas de observación más antiguas de la tradición oriental. Los usuarios se hacen una foto de la lengua, responden unas preguntas y reciben un plan herbal a su medida.",
        "La desarrollamos dentro del equipo digital, desde el design system y la experiencia hasta el lanzamiento del MVP, y sigue evolucionando con el feedback real de los usuarios.",
      ],
    },
    cover: "img/noriko/cover.jpg",
    blocks: [
      {
        type: "row",
        mobile: "stack",
        images: [
          { src: "img/noriko/hero.jpg", ratio: "2000 / 1725" },
          { src: "img/noriko/app-screens.jpg", ratio: "1400 / 1440" },
        ],
      },
      {
        type: "split",
        images: [{ src: "img/noriko/result-cards.png", ratio: "1300 / 1073" }],
        bg: "transparent",
        title: { en: "AI, rooted in the brand", es: "IA, con las raíces de la marca" },
        text: {
          en: "The challenge was to bring AI into a brand built on herbal tradition without losing what makes it trustworthy. Noriko speaks as a personal herbalist: warm, clear and grounded, turning thousands of years of Eastern practice into guidance that fits the way people live today.",
          es: "El reto era incorporar la IA a una marca construida sobre la tradición herbal sin perder lo que la hace confiable. Noriko habla como una herbolaria personal: cálida, clara y cercana, y convierte miles de años de práctica oriental en recomendaciones que encajan con la forma en que vivimos hoy.",
        },
      },
      {
        type: "text",
        title: { en: "A design system in code", es: "Un design system en código" },
        text: {
          en: "We built Noriko's design system directly in code, which let us go into real detail: foundations, components and full flow pages, each documented with its anatomy, states and usage, down to how a step indicator behaves on dark surfaces. It gives design and development a single source of truth, and makes designing new features faster and more consistent.",
          es: "Construimos el design system de Noriko directamente en código, lo que nos permitió ir al detalle: fundamentos, componentes y páginas de flujo completas, cada uno documentado con su anatomía, estados y uso, hasta cómo se comporta un indicador de pasos sobre fondos oscuros. Da a diseño y desarrollo una única fuente de verdad y hace que diseñar nuevas funcionalidades sea más rápido y coherente.",
        },
      },
      {
        type: "gallery",
        columns: 3,
        rounded: true,
        ratio: "16 / 10",
        images: [
          "img/noriko/ds-1.jpg",
          "img/noriko/ds-2.jpg",
          "img/noriko/ds-3.jpg",
          "img/noriko/ds-4.jpg",
          "img/noriko/ds-5.jpg",
          "img/noriko/ds-6.jpg",
        ],
      },
      {
        type: "text",
        title: { en: "What we learned", es: "Lo que aprendimos" },
        text: {
          en: "Compared to the quiz we previously used on the website, Noriko increased conversion, showing that customers value personalized attention and that AI can help a brand deliver it. The experience continues beyond the app, with personalized plans delivered by email.",
          es: "En comparación con el quiz que usábamos antes en la web, Noriko aumentó la conversión, demostrando que los clientes valoran una atención personalizada y que la IA puede ayudar a una marca a ofrecerla. La experiencia continúa fuera de la app, con planes personalizados que llegan por email.",
        },
      },
      {
        type: "row",
        images: [
          { src: "img/noriko/email-plan.jpg", ratio: "1000 / 1639" },
          { src: "img/noriko/lifestyle.jpg", ratio: "2000 / 1060" },
        ],
      },
    ],
    link: {
      label: { en: "Meet Noriko", es: "Conoce Noriko" },
      url: "https://www.apothekary.com/pages/introducing-noriko",
    },
    links: [
      {
        label: { en: "Read the LinkedIn post", es: "Ver el post en LinkedIn" },
        url: "https://lnkd.in/p/eH7RgNFg",
      },
    ],
  },

  /* ---------------- Gxrden Clothes ---------------- */
  {
    id: "gxrden-clothes",
    title: "Gxrden Clothes",
    categories: ["branding", "graphic"],
    client: "Gxrden Clothes · Orlando, Florida",
    year: "2026",
    role: { en: "Brand Designer", es: "Diseñadora de marca" },
    services: {
      en: [
        "Brand Strategy",
        "Logo & Isologo",
        "Color Palette",
        "Typography",
        "Brand Book",
        "Packaging & Merchandise",
      ],
      es: [
        "Estrategia de marca",
        "Logo e isologo",
        "Paleta de color",
        "Tipografía",
        "Brand book",
        "Packaging y merchandising",
      ],
    },
    description: {
      en: [
        "Gxrden Clothes is a conscious clothing brand from Orlando, Florida, making premium, artisanal basics that celebrate intentional self-care. Its belief: your body and mind are a sacred garden worth tending to.",
        "The identity grows from that idea. A single organic mark, balanced and symmetrical, represents growth, care and intention, paired with a wordmark that mixes a modern sans serif with an elegant italic. The palette comes straight from the garden.",
      ],
      es: [
        "Gxrden Clothes es una marca de ropa consciente de Orlando, Florida, que crea básicos premium y artesanales para celebrar el autocuidado intencional. Su filosofía: tu cuerpo y tu mente son un jardín sagrado que merece cuidarse.",
        "La identidad crece a partir de esa idea. Un único símbolo orgánico, equilibrado y simétrico, representa crecimiento, cuidado e intención, y se acompaña de un logotipo que combina una sans serif moderna con una itálica elegante. La paleta sale directamente del jardín.",
      ],
    },
    cover: "img/gxrden/cover.jpg",
    blocks: [
      {
        type: "pair",
        ratio: "1400 / 1536",
        images: ["img/gxrden/tshirt-cap.jpg", "img/gxrden/business-card.jpg"],
      },
      {
        type: "text",
        title: "Brand book",
        text: {
          en: "A brand book brings the whole system together: logo concept and variations, a palette of sage, forest and sky tones, a dual-typeface system and guidelines for every touchpoint, so the brand stays consistent as it grows.",
          es: "Un brand book reúne todo el sistema: concepto y variaciones del logo, una paleta de tonos salvia, bosque y cielo, un sistema de dos tipografías y pautas para cada punto de contacto, para que la marca se mantenga coherente a medida que crece.",
        },
      },
      {
        type: "pair",
        columns: 2,
        ratio: "1400 / 989",
        images: [
          "img/gxrden/book-logo-variations.jpg",
          "img/gxrden/book-color-palette.jpg",
          "img/gxrden/book-typography.jpg",
          "img/gxrden/book-applications.jpg",
        ],
      },
      { type: "pair", ratio: "3 / 4", images: ["img/gxrden/hangtag.jpg", "img/gxrden/tote-bag.jpg"] },
      { type: "banner", image: "img/gxrden/book-mark.jpg" },
    ],
  },

  /* ---------------- Luxe Care ---------------- */
  {
    id: "luxe-care",
    title: { en: "Luxe Care, aesthetic clinic", es: "Luxe Care, clínica estética" },
    categories: ["branding", "graphic"],
    client: { en: "Clínica Luxe Care · Granada, Spain", es: "Clínica Luxe Care · Granada, España" },
    year: "2025",
    role: { en: "Brand Designer", es: "Diseñadora de marca" },
    services: {
      en: ["Brand Strategy", "Purpose & Brand Statement", "Archetype & Tone of Voice", "Visual Identity", "Brand Manual", "Stationery & Signage", "Social Media"],
      es: ["Estrategia de marca", "Propósito y brand statement", "Arquetipo y tono de voz", "Identidad visual", "Manual de marca", "Papelería y señalética", "Redes sociales"],
    },
    description: {
      en: [
        "Luxe Care is a medical aesthetic clinic in Granada, born as a personal and family dream around one philosophy: small steps, big changes.",
        "This project wasn't only about aesthetics: it was about giving the clinic a voice of its own before designing a single piece.",
      ],
      es: [
        "Luxe Care es una clínica de medicina estética en Granada, nacida como un sueño personal y familiar en torno a una filosofía: pequeños pasos, grandes cambios.",
        "Este proyecto no trataba solo de estética: se trataba de dar a la clínica una voz propia antes de diseñar una sola pieza.",
      ],
    },
    cover: "img/luxecare/cover.jpg",
    blocks: [
      {
        type: "row",
        mobile: "stack",
        images: [
          { src: "img/luxecare/uniform.jpg", ratio: "1200 / 1797" },
          { src: "img/luxecare/posters.jpg", ratio: "1600 / 1663" },
        ],
      },
      {
        type: "text",
        title: { en: "Find the voice, then show it", es: "Encontrar la voz para luego mostrarla" },
        text: {
          en: "For Luxe Care, branding started with who the clinic is, not how it looks. We defined its purpose and found its voice through archetypes: The Caregiver at its core, The Lover in how it speaks. That personality became the foundation for the visual identity and for every touchpoint built on top of it.",
          es: "En Luxe Care, el branding empezó por quién es la clínica, no por cómo se ve. Definimos su propósito y encontramos su voz a través de los arquetipos: El Cuidador en su esencia y El Amante en su forma de hablar. Esa personalidad se convirtió en la base de la identidad visual y de cada punto de contacto construido sobre ella.",
        },
      },
      {
        type: "pair",
        columns: 2,
        ratio: "16 / 9",
        images: [
          "img/luxecare/book-purpose.jpg",
          "img/luxecare/book-archetype.jpg",
          "img/luxecare/book-colors.jpg",
          "img/luxecare/book-gradient.jpg",
        ],
      },
      {
        type: "split",
        slider: true,
        images: [
          { src: "img/luxecare/story-1.jpg", ratio: "1080 / 1920" },
          { src: "img/luxecare/story-2.jpg", ratio: "1080 / 1920" },
          { src: "img/luxecare/loyalty-front.jpg", ratio: "779 / 1182" },
        ],
        title: { en: "Across every channel", es: "En cada canal" },
        text: {
          en: "With the voice and the identity defined, the result reaches patients through every physical and digital channel: uniforms, posters, business cards, social campaigns and the loyalty card that rewards them for making time for themselves.",
          es: "Con la voz y la identidad definidas, el resultado llega a sus pacientes a través de cada canal físico y digital: uniformes, pósters, tarjetas de visita, campañas en redes y la tarjeta de fidelidad que premia a quienes se dedican tiempo.",
        },
      },
      { type: "banner", image: "img/luxecare/business-cards.jpg" },
    ],
  },

  /* ---------------- Tuily, corporate card app ---------------- */
  {
    id: "tuily",
    title: { en: "Tuily, corporate card app", es: "Tuily, app de tarjetas corporativas" },
    categories: ["ux"],
    client: { en: "Tuily · via Koombea, Colombia", es: "Tuily · a través de Koombea, Colombia" },
    year: "2022 — 2024",
    role: { en: "UX/UI Designer", es: "Diseñadora UX/UI" },
    services: {
      en: [
        "Product Design",
        "iOS & Android",
        "Mobile Design System",
        "Competitor Analysis",
        "Prototyping",
        "Dev Handoff",
      ],
      es: [
        "Diseño de producto",
        "iOS y Android",
        "Design system móvil",
        "Análisis de competencia",
        "Prototipado",
        "Handoff a desarrollo",
      ],
    },
    description: {
      en: [
        "Tuily is a fintech platform for managing company expenses and corporate cards. As its web platform gained traction, demand grew for a dedicated mobile app, driven above all by the need for seamless, secure payments with Apple Pay and Google Pay.",
        "The goal: an intuitive app for both iOS and Android, launched fast and approved by Apple and Google on the first try, on a tight timeline and without breaking the existing design system. Tuily started as an internal project and, after launch, was acquired by Bold, a leading fintech brand in Bogotá, Colombia.",
      ],
      es: [
        "Tuily es una plataforma fintech para gestionar los gastos de empresa y las tarjetas corporativas. A medida que su plataforma web crecía, creció la demanda de una app móvil propia, impulsada sobre todo por la necesidad de pagos fluidos y seguros con Apple Pay y Google Pay.",
        "El objetivo: una app intuitiva para iOS y Android, lanzada rápido y aprobada por Apple y Google a la primera, con plazos ajustados y sin romper el design system existente. Tuily nació como un proyecto interno y, tras su lanzamiento, fue adquirida por Bold, una fintech líder en Bogotá, Colombia.",
      ],
    },
    cover: "img/tuily/cover.jpg",
    blocks: [
      {
        type: "row",
        mobile: "stack",
        images: [
          { src: "img/tuily/hero.jpg", ratio: "2000 / 1125" },
          { src: "img/tuily/app-screens.jpg", ratio: "1600 / 1431" },
        ],
      },
      {
        type: "text",
        title: { en: "User needs", es: "Necesidades de los usuarios" },
        text: {
          en: "Research and a competitor analysis of Ramp, Jeeves and local banks pointed to three key needs: a clear overview of expenses, easy card integration and fast, efficient transaction search.",
          es: "La investigación y un análisis de la competencia (Ramp, Jeeves y bancos locales) señalaron tres necesidades clave: una visión clara de los gastos, una integración sencilla de tarjetas y una búsqueda de transacciones rápida y eficiente.",
        },
      },
      {
        type: "pair",
        ratio: "814 / 978",
        mobile: "scroll",
        images: ["img/tuily/need-expense.jpg", "img/tuily/need-card.jpg", "img/tuily/need-transactions.jpg"],
      },
      {
        type: "text",
        title: { en: "My role", es: "Mi rol" },
        text: {
          en: "I adapted the web design system into a mobile one with accessibility at its core, designed around what iOS and Android users each expect, and worked closely with developers to keep the timeline on track, prioritizing the essential features to launch without compromising the experience.",
          es: "Adapté el design system web a uno pensado para móvil con la accesibilidad como base, diseñé pensando en lo que esperan los usuarios de iOS y de Android y trabajé de cerca con el equipo de desarrollo para cumplir los plazos, priorizando las funciones esenciales para lanzar sin comprometer la experiencia.",
        },
      },
      { type: "banner", image: "img/tuily/feature-filters.jpg" },
      { type: "banner", image: "img/tuily/feature-add-card.jpg" },
      { type: "banner", image: "img/tuily/feature-security.jpg" },
    ],
    link: {
      label: { en: "Full case study on Behance", es: "Caso completo en Behance" },
      url: "https://www.behance.net/gallery/197956921/Tuily-App-IOS-Android",
    },
  },

  /* ---------------- Fútbol con Corazón, web admin ---------------- */
  {
    id: "fcc-admin",
    title: { en: "Fútbol con Corazón, web admin", es: "Fútbol con Corazón, panel de administración web" },
    categories: ["ux"],
    client: { en: "Fútbol con Corazón · via Koombea, Colombia", es: "Fútbol con Corazón · a través de Koombea, Colombia" },
    year: "2023",
    role: { en: "UX/UI Designer", es: "Diseñadora UX/UI" },
    services: {
      en: ["Product Design", "Web Admin & Dashboards", "Responsive Design", "Forms & Reports", "Figma"],
      es: [
        "Diseño de producto",
        "Panel de administración y dashboards",
        "Diseño responsive",
        "Formularios e informes",
        "Figma",
      ],
    },
    description: {
      en: [
        "Fútbol con Corazón is an organization that uses football to help children and young people grow, not only as players but as people: learning to manage their emotions, work as a team and believe in themselves.",
        "Coaches follow how every child is doing, but the tool they relied on, Reportes Simeon, was rigid and hard to use. We redesigned it so the team could spend less time on paperwork and more time with the kids. The design went on to win the 2024 Indigo Award in UX, Interface & Navigation.",
      ],
      es: [
        "Fútbol con Corazón es una organización que usa el fútbol para ayudar a niños, niñas y jóvenes a crecer, no solo como jugadores sino como personas: aprender a gestionar sus emociones, trabajar en equipo y creer en sí mismos.",
        "Los entrenadores siguen cómo avanza cada niño, pero la herramienta que usaban, Reportes Simeon, era rígida y difícil de usar. La rediseñamos para que el equipo dedicara menos tiempo al papeleo y más tiempo a los niños. El diseño ganó después el premio Indigo 2024 en UX, Interface & Navigation.",
      ],
    },
    cover: "img/fcc/cover.jpg",
    blocks: [
      {
        type: "split",
        mobileMediaFirst: true,
        images: [{ src: "img/fcc/kids.jpg", ratio: "1422 / 842" }],
        title: { en: "Why it mattered", es: "Por qué importaba" },
        text: {
          en: "Some projects aren't measured by deadlines alone, but by what they give back. Behind every report there is a child, and a coach who wants to understand how they're growing. For me, that is what design is about: finding solutions, big or small, that let people focus on what's truly worth it.",
          es: "Hay proyectos que no se miden solo en plazos, sino en lo que aportan. Detrás de cada informe hay un niño, y un entrenador que quiere entender cómo está creciendo. Para mí, de eso trata el diseño: encontrar soluciones, grandes o pequeñas, que permitan enfocarse en lo que de verdad vale la pena.",
        },
      },
      { type: "banner", image: "img/fcc/dashboard.jpg" },
      {
        type: "text",
        title: { en: "What changed", es: "Qué cambió" },
        text: {
          en: "Coaches and administrators can now create their own forms and reports without depending on anyone, and see attendance and each child's progress at a glance. And because the platform adapts to computer, tablet and phone, they can check or update information wherever they are, even in the middle of a training session. Less time filling in data, more time on the field.",
          es: "Entrenadores y administradores ahora pueden crear sus propios formularios e informes sin depender de nadie, y ver de un vistazo la asistencia y el progreso de cada niño. Y como la plataforma se adapta al ordenador, la tablet y el móvil, pueden consultar o actualizar la información estén donde estén, incluso en mitad de un entrenamiento. Menos tiempo rellenando datos, más tiempo en el campo.",
        },
      },
      {
        type: "row",
        mobile: "feature",
        feature: 0,
        rounded: true,
        images: [
          { src: "img/fcc/responsive-1200.jpg", ratio: "1754 / 1140" },
          { src: "img/fcc/responsive-768.jpg", ratio: "1052 / 1140" },
          { src: "img/fcc/responsive-576.jpg", ratio: "439 / 1141" },
        ],
      },
    ],
    link: {
      label: { en: "Full case study on Behance", es: "Caso completo en Behance" },
      url: "https://www.behance.net/gallery/198030485/FCC-Web-Admin",
    },
  },

  /* ---------------- Menein Beauty Clinic ---------------- */
  {
    id: "menein-beauty-clinic",
    title: "Menein Beauty Clinic",
    categories: ["branding", "graphic"],
    client: { en: "Menein Beauty Clinic · Madrid, Spain", es: "Menein Beauty Clinic · Madrid, España" },
    year: "2023 — 2025",
    role: { en: "Brand & Graphic Designer", es: "Diseñadora de marca y gráfica" },
    services: {
      en: [
        "Brand Identity",
        "Personal Branding",
        "Website Design",
        "Social Media",
        "Paid Media",
        "Graphic Design",
      ],
      es: [
        "Identidad de marca",
        "Marca personal",
        "Diseño web",
        "Redes sociales",
        "Paid media",
        "Diseño gráfico",
      ],
    },
    description: {
      en: [
        "Menein is an aesthetic medicine clinic in Madrid's Salamanca district, where every personalized treatment starts with a medical assessment, from facial and body to intimate and hair care. The brand needed to feel professional and technical, yet warm and close. What began as a brand identity grew into a long-term partnership covering every touchpoint: website, social media, paid campaigns and print.",
        "Alongside the clinic, the project included the personal brand of its dermatologist, Dr. Jessica Ferro, designed to stand on its own while living comfortably next to Menein.",
      ],
      es: [
        "Menein es una clínica de medicina estética en el barrio de Salamanca, en Madrid, donde cada tratamiento personalizado, facial, corporal, íntimo o capilar, empieza con una valoración médica. La marca debía transmitir profesionalidad y rigor técnico, sin perder cercanía. Lo que empezó como una identidad de marca se convirtió en una colaboración a largo plazo en todos los puntos de contacto: web, redes sociales, campañas de pago e impresos.",
        "Junto a la clínica, el proyecto incluyó la marca personal de su dermatóloga, la Dra. Jessica Ferro, pensada para tener vida propia y convivir con naturalidad junto a Menein.",
      ],
    },
    cover: "img/menein/cover.jpg",
    blocks: [
      { type: "banner", image: "img/menein/wordmark.jpg" },
      {
        type: "split",
        images: [{ src: "img/menein/brand-identity.jpg", ratio: "1400 / 1592" }],
        title: { en: "Brand identity", es: "Identidad de marca" },
        text: {
          en: "An elegant serif wordmark and a compact \"m!\" monogram, set in a calm olive and soft ivory palette. Fine concentric lines echo ripples on skin and water, bringing a sense of care and serenity to cards, signage and digital.",
          es: "Un logotipo serif elegante y un monograma compacto \"m!\", en una paleta serena de verde oliva y marfil suave. Unas finas líneas concéntricas evocan las ondas sobre la piel y el agua, y aportan cuidado y serenidad a las tarjetas, la señalética y los soportes digitales.",
        },
      },
      {
        type: "text",
        title: { en: "Website, social & paid media", es: "Web, redes sociales y paid media" },
        text: {
          en: "Online, the brand comes to life through a website designed to inspire trust and drive bookings, and an ongoing system of social posts and paid ads for each treatment, with a consistent look that makes every offer feel premium.",
          es: "En el entorno digital, la marca cobra vida a través de una web pensada para generar confianza y reservas, y de un sistema continuo de publicaciones y anuncios para cada tratamiento, con una estética coherente que hace que cada oferta se sienta premium.",
        },
      },
      {
        type: "row",
        images: [
          { src: "img/menein/website.jpg", ratio: "1350 / 1080" },
          { src: "img/menein/paid-media.jpg", ratio: "1 / 1" },
        ],
      },
      {
        type: "text",
        title: { en: "Dr. Jessica Ferro", es: "Dra. Jessica Ferro" },
        text: {
          en: "For the clinic's dermatologist, a personal brand with its own personality: a refined \"JF\" monogram, bold coral and soft lavender, and a serif signature that works on everything from business cards to her medical uniform.",
          es: "Para la dermatóloga de la clínica, una marca personal con carácter propio: un refinado monograma \"JF\", coral intenso y lavanda suave, y una firma serif que funciona en todo, desde las tarjetas de visita hasta su uniforme médico.",
        },
      },
      { type: "banner", image: "img/menein/jf-palette.jpg" },
      {
        type: "pair",
        ratio: "4 / 5",
        images: ["img/menein/jf-business-cards.jpg", "img/menein/jf-monogram.jpg"],
      },
      { type: "pair", ratio: "4 / 5", images: ["img/menein/jf-logo.jpg", "img/menein/jf-uniform.jpg"] },
      { type: "banner", image: "img/menein/jf-dermatology.jpg" },
    ],
    link: {
      label: { en: "Branding on Behance", es: "Branding en Behance" },
      url: "https://www.behance.net/gallery/172442533/Skin-care-beauty-Branding",
    },
  },

  /* ---------------- Glow Aspen ---------------- */
  {
    id: "glow-aspen",
    title: "Glow Aspen",
    categories: ["branding", "graphic"],
    client: "Glow Aspen · Aspen, Colorado",
    year: "2023",
    role: { en: "Brand Designer", es: "Diseñadora de marca" },
    services: {
      en: [
        "Brand Identity",
        "Logo & Brandmark",
        "Color Palette",
        "Typography",
        "Brand Book",
        "Stationery",
        "Social Media",
      ],
      es: [
        "Identidad de marca",
        "Logo y brandmark",
        "Paleta de color",
        "Tipografía",
        "Brand book",
        "Papelería",
        "Redes sociales",
      ],
    },
    description: {
      en: [
        "Glow Aspen is a boutique spa in the heart of Aspen offering spray tanning, waxing and skincare. The identity draws on the town itself: its vitality, its natural surroundings and the refined feel of an exclusive destination.",
        "The logo pairs an elegant italic with a regular serif to capture movement, while a sun-shaped brandmark brings Aspen's warm glow to every touchpoint.",
      ],
      es: [
        "Glow Aspen es un spa boutique en el centro de Aspen que ofrece bronceado en spray, depilación y cuidado de la piel. La identidad se inspira en el propio pueblo: su vitalidad, su entorno natural y el aire refinado de un destino exclusivo.",
        "El logo combina una itálica elegante con una serif regular para transmitir movimiento, mientras que un brandmark en forma de sol lleva el cálido brillo de Aspen a cada punto de contacto.",
      ],
    },
    cover: "img/glow-aspen/cover.jpg",
    blocks: [
      {
        type: "pair",
        ratio: "4 / 5",
        images: ["img/glow-aspen/logo.jpg", "img/glow-aspen/business-cards.jpg"],
      },
      {
        type: "text",
        title: { en: "Inspired by Aspen", es: "Inspirada en Aspen" },
        text: {
          en: "The palette echoes the town's forests and neutral tones, with secondary blues for clear skies and water. Cormorant Italic brings elegance to headlines and Roboto adds a modern, clean counterpoint, all documented in a brand book that keeps the identity consistent.",
          es: "La paleta recoge los bosques y los tonos neutros del pueblo, con azules secundarios para el cielo despejado y el agua. Cormorant Italic aporta elegancia a los titulares y Roboto un contrapunto moderno y limpio, todo documentado en un brand book que mantiene la identidad coherente.",
        },
      },
      { type: "banner", image: "img/glow-aspen/gift-card.jpg" },
      {
        type: "split",
        images: [{ src: "img/glow-aspen/social-media.jpg", ratio: "4 / 5" }],
        title: { en: "Social media", es: "Redes sociales" },
        text: {
          en: "A set of social templates for each service, from skincare and facials to waxing and spray tanning, where photography leads and the italic typography adds a touch of luxury.",
          es: "Un conjunto de plantillas de redes sociales para cada servicio, del cuidado de la piel y los faciales a la depilación y el bronceado en spray, donde manda la fotografía y la tipografía itálica añade un toque de lujo.",
        },
      },
      { type: "banner", image: "img/glow-aspen/tote-bag.jpg" },
    ],
  },

  /* ---------------- A Place Coffee Brewers ---------------- */
  {
    id: "a-place-coffee-brewers",
    title: "A Place Coffee Brewers",
    categories: ["branding", "graphic"],
    client: "A Place Coffee Brewers",
    year: "2023",
    role: { en: "Brand Designer", es: "Diseñadora de marca" },
    services: {
      en: [
        "Brand Identity",
        "Logo & Iconography",
        "Color Palettes",
        "Stationery",
        "Merchandise",
        "Social Media & Ads",
      ],
      es: [
        "Identidad de marca",
        "Logo e iconografía",
        "Paletas de color",
        "Papelería",
        "Merchandising",
        "Redes sociales y anuncios",
      ],
    },
    description: {
      en: [
        "A Place Coffee Brewers is a mobile specialty coffee cart serving conferences, corporate meetings, weddings and brand activations across New York and New Jersey.",
        "The challenge was to create a brand that connects with its audience without stealing the spotlight from the brands that hire it for their events.",
      ],
      es: [
        "A Place Coffee Brewers es un carrito móvil de café de especialidad que da servicio en conferencias, reuniones de empresa, bodas y activaciones de marca en Nueva York y Nueva Jersey.",
        "El reto era crear una marca que conectara con su público sin quitar protagonismo a las marcas que la contratan para sus eventos.",
      ],
    },
    cover: "img/aplace/cover.jpg",
    blocks: [
      { type: "banner", image: "img/aplace/logo-system.jpg" },
      { type: "pair", ratio: "4 / 5", images: ["img/aplace/cup.jpg", "img/aplace/apron.jpg"] },
      {
        type: "split",
        images: [{ src: "img/aplace/stationery.jpg", ratio: "1 / 1" }],
        title: { en: "Two palettes, one personality", es: "Dos paletas, una personalidad" },
        text: {
          en: "The identity works on two levels: a signature palette, warm and bold, for the brand's own voice, and a neutral palette that steps back at co-branded events, letting the client's brand lead without losing A Place's personality. Condensed lettering and a set of simple coffee icons tie it all together, from the cart to the cup.",
          es: "La identidad funciona en dos niveles: una paleta propia, cálida y potente, para la voz de la marca, y una paleta neutra que se hace a un lado en los eventos compartidos con otras marcas, dejando que lidere la marca del cliente sin perder la personalidad de A Place. Una tipografía condensada y un conjunto de iconos sencillos de café lo unen todo, del carrito a la taza.",
        },
      },
      { type: "pair", ratio: "4 / 5", images: ["img/aplace/logo-latte.jpg", "img/aplace/social-ads.jpg"] },
    ],
  },

  /* ---------------- Corporate & brand communications ---------------- */
  {
    id: "corporate-communications",
    title: { en: "Corporate & brand communications", es: "Comunicación corporativa y de marca" },
    categories: ["graphic", "branding"],
    client: { en: "Various clients · US & Latin America", es: "Varios clientes · EE. UU. y Latinoamérica" },
    year: { en: "Ongoing", es: "En curso" },
    role: { en: "Graphic & Brand Designer", es: "Diseñadora gráfica y de marca" },
    services: {
      en: ["Presentations", "Brochures", "Internal Communications", "Event Materials", "Merchandise", "Brand Refresh", "Logo Updates"],
      es: ["Presentaciones", "Brochures", "Comunicación interna", "Material para eventos", "Merchandising", "Refresh de marca", "Actualización de logos"],
    },
    description: {
      en: [
        "Not every project is a launch. A big part of design happens behind the scenes: presentations, brochures, internal communications, event materials and quick brand refreshes that keep a company consistent day to day.",
        "It's work that often goes unseen, but it's where a brand proves itself every day. This is a selection of it, for companies in the United States and Latin America.",
      ],
      es: [
        "No todos los proyectos son un lanzamiento. Gran parte del diseño ocurre detrás de escena: presentaciones, brochures, comunicación interna, material para eventos y actualizaciones rápidas de marca que mantienen la coherencia de una empresa en el día a día.",
        "Es un trabajo que muchas veces no se ve, pero es donde una marca demuestra quién es cada día. Esta es una selección de proyectos para empresas de Estados Unidos y Latinoamérica.",
      ],
    },
    cover: "img/corporate/cover.jpg",
    blocks: [
      {
        type: "split",
        wide: true,
        reverse: true,
        gallery: true,
        images: [
          { src: "img/corporate/penrose-cover.jpg", ratio: "1190 / 1684" },
          { src: "img/corporate/penrose-1.jpg", ratio: "1190 / 1684" },
          { src: "img/corporate/penrose-2.jpg", ratio: "1190 / 1684" },
          { src: "img/corporate/penrose-3.jpg", ratio: "1190 / 1684" },
          { src: "img/corporate/penrose-inside.jpg", ratio: "1190 / 1684" },
        ],
        title: { en: "Penrose · Presentations & brochure", es: "Penrose · Presentaciones y brochure" },
        text: {
          en: "Brochure and presentations for Penrose, a strategy advisory firm in energy, commodities and finance. A clear, editorial layout in deep navy and light blue that explains their methodology and engagement model with the calm confidence the firm needs in front of investors and partners.",
          es: "Brochure y presentaciones para Penrose, una firma de asesoría estratégica en energía, materias primas y finanzas. Un diseño editorial y claro, en azul marino y azul claro, que explica su metodología y su modelo de trabajo con la seguridad que la firma necesita frente a inversores y socios.",
        },
      },
      {
        type: "text",
        title: { en: "Dash Construction · Brand refresh", es: "Dash Construction · Refresh de marca" },
        text: {
          en: "A brand refresh for Dash Construction Solutions, a US company offering estimating, marketing and accounting services to builders. The rounded shapes of the logo became a flexible graphic frame over architectural photography, carried through event banners, badges and even hard hats.",
          es: "Un refresh de marca para Dash Construction Solutions, una empresa de Estados Unidos que ofrece servicios de presupuestos, marketing y contabilidad a constructoras. Las formas redondeadas del logo se convirtieron en un marco gráfico flexible sobre fotografía de arquitectura, aplicado a banners de eventos, acreditaciones e incluso cascos.",
        },
      },
      {
        type: "row",
        mobile: "stack",
        images: [
          { src: "img/corporate/dash-brand.jpg", ratio: "2000 / 1128" },
          { src: "img/corporate/dash-applications.jpg", ratio: "2000 / 1292" },
        ],
      },
      {
        type: "text",
        title: { en: "Vozy · Events & merchandise", es: "Vozy · Eventos y merchandising" },
        text: {
          en: "Ongoing graphic design support for Vozy, a Colombian voice-AI tech startup with a rebellious, exploratory brand: welcome cards for new team members, event flyers and merchandise inserts, all with the bold type, neon green and purple that make the brand instantly recognizable.",
          es: "Apoyo continuo en diseño gráfico para Vozy, una startup colombiana de inteligencia artificial de voz con una marca rebelde y exploradora: tarjetas de bienvenida para el equipo, flyers para eventos y piezas para el merchandising, siempre con la tipografía potente, el verde neón y el morado que hacen la marca reconocible al instante.",
        },
      },
      {
        type: "row",
        mobile: "feature",
        feature: 1,
        images: [
          { src: "img/corporate/vozy-qr.jpg", ratio: "812 / 1254" },
          { src: "img/corporate/vozy-welcome.jpg", ratio: "1276 / 824" },
          { src: "img/corporate/vozy-card.jpg", ratio: "1100 / 1422" },
        ],
      },
      {
        type: "text",
        title: { en: "Logo updates", es: "Actualización de logos" },
        text: {
          en: "Quick logo updates for small companies that need a sharper, more consistent identity without starting from scratch, like Agrosurca, an agricultural company, and Mako Management.",
          es: "Actualizaciones rápidas de logo para pequeñas empresas que necesitan una identidad más nítida y coherente sin empezar de cero, como Agrosurca, una empresa agrícola, y Mako Management.",
        },
      },
      {
        type: "row",
        images: [
          { src: "img/corporate/logo-agrosurca.jpg", ratio: "1479 / 867" },
          { src: "img/corporate/logo-mako.jpg", ratio: "1830 / 1276" },
        ],
      },
    ],
  },
];
