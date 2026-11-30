import type { Locale, Translation } from "./types";

const shared = {
  projectLinks: {
    ozio: "https://oziopiscinas.com.br/",
    portfolioChat: "https://github.com/cristhion-srosa/portfolio-chat",
    migrator: "https://github.com/cristhion-srosa/db-migrator",
  },
  experienceLinks: {
    upsurge: "https://upsurge.com.br/",
    upag: "https://upag.io/",
    trackup: "https://trackup.me/",
    minhaVisita: "https://minhavisita.app/",
    scopi: "https://scopi.com.br/",
  },
};

export const translations: Record<Locale, Translation> = {
  "en-US": {
    meta: {
      title: "Cristhion Rosa | Software Engineer (Backend, Payments)",
      description:
        "Software engineer building reliable payment systems, APIs, and web products.",
    },
    nav: {
      work: "Selected work",
      experience: "Experience",
      about: "About",
      chat: "Chat",
      contact: "Contact",
    },
    controls: {
      language: "Change language",
      theme: "Change color theme",
      light: "Use light theme",
      dark: "Use dark theme",
    },
    hero: {
      status: "Available for international opportunities",
      role: "Software engineer · backend & payments",
      intro:
        "I build business-critical products where speed cannot compromise reliability, security, or clean architecture.",
      cta: "Download resume",
      secondaryCta: "View selected work",
      resumeUrl: "/resume.pdf",
      photoAlt: "Portrait of Cristhion Rosa",
      location: "Brazil · Remote worldwide",
    },
    metrics: [
      { value: "85%", label: "lower average GraphQL query latency" },
      { value: "59%", label: "faster CI after Vitest migration" },
      { value: "5+ yr", label: "shipping production software" },
    ],
    assistant: {
      index: "AI",
      title: "Chat",
      intro:
        "Ask about projects, backend work, stack, experience, resume, or contact. The chat is scoped to this portfolio.",
      contextNote:
        "It keeps compact context for the last 5 questions in this browser tab, then drops older questions from context.",
      fallbackNote:
        "If Groq or Turnstile fails, local portfolio tools answer with less wording and the same tool trace.",
      status: "MCP tools · Groq handoff",
      placeholder: "Projects, stack, experience, or contact",
      send: "Send",
      reset: "Reset chat",
      userLabel: "You",
      assistantLabel: "Assistant",
      toolLabel: "Tool trace",
      error:
        "The remote chat endpoint did not answer, so I used the local portfolio tools.",
      empty: "Ask something about my work.",
      suggestions: [
        "Which backend work should I look at?",
        "What stack do you use most?",
        "How can I contact you?",
      ],
    },
    work: {
      index: "01",
      title: "Selected work",
      intro:
        "Products built around real operational constraints: data integrity, speed, and maintainability.",
      projects: [
        {
          name: "Portfolio Chat",
          eyebrow: "AI portfolio assistant",
          description:
            "An AI portfolio assistant that uses MCP-style tools to control answer context, keeps compact session memory, hands off to Groq when available, and falls back deterministically when necessary, hosted on Cloudflare Workers.",
          technologies: [
            "Cloudflare Workers",
            "TypeScript",
            "Groq",
            "MCP tools",
          ],
          linkLabel: "View repository",
          url: shared.projectLinks.portfolioChat,
        },
        {
          name: "DB Data Migrator",
          eyebrow: "Desktop engineering tool",
          description:
            "Cross-database migration app with schema introspection, intelligent mapping, validation, and live migration monitoring.",
          technologies: ["Go 1.26", "Vue 3", "Wails", "MySQL", "PostgreSQL"],
          linkLabel: "View repository",
          url: shared.projectLinks.migrator,
        },
        {
          name: "Ozio Piscinas",
          eyebrow: "Commercial web platform",
          description:
            "A complete website for a swimming pool company, from implementation through performance optimization and deployment.",
          technologies: ["Next.js", "Web performance", "Deployment"],
          linkLabel: "Visit live site",
          url: shared.projectLinks.ozio,
        },
        {
          name: "Coming soon",
          eyebrow: "Next project",
          description:
            "A new project will be added here when it is ready to show.",
          technologies: ["In progress"],
          linkLabel: "Coming soon",
        },
      ],
    },
    experience: {
      index: "02",
      title: "Experience",
      intro:
        "Startup teams taught me to own the problem, challenge assumptions, and ship the fix.",
      items: [
        {
          company: "Upsurge",
          role: "Full-stack Software Engineer",
          period: "Jul 2026 — Present",
          location: "Igrejinha, Brazil · Hybrid",
          summary:
            "Building two products at Upsurge: a fintech and payment gateway, and a conversion tracking platform.",
          highlights: [],
          products: [
            {
              name: "Upag",
              period: "Jul 2026 — Present",
              summary:
                "Brazilian fintech and payment gateway: digital account, banking app, and billing by Pix, boleto, card, and subscriptions through an API.",
              highlights: [
                "Built the core Pix instant payment flows: refunds, fraud disputes, key portability, transaction PIN, beneficiaries, and idempotent transfers.",
                "Developed most of the recurring billing: subscription coupons, fixed-amount payment links, hosted invoices, the customer billing portal, and automatic retries of declined charges.",
                "Created the MCP server and the OAuth 2.1 authorization server that connects it to Claude.ai and ChatGPT.",
                "Delivered boleto payments and electronic invoicing end to end, with webhooks and automatic reconciliation.",
                "Cut CI from 12–15 minutes to 3 by moving the tests to Testcontainers and restructuring the pipeline.",
              ],
              url: shared.experienceLinks.upag,
            },
            {
              name: "Trackup",
              period: "Jul 2026 — Present",
              summary:
                "Conversion tracking and attribution platform with a page builder and a traffic filter.",
              highlights: [
                "Extended the e-commerce integrations, which cover more than 30 platforms, with Shopify and Nuvemshop, among others.",
                "Created the MCP server, with hundreds of tools generated from the OpenAPI contract, which agents use to build dashboards and publish pages.",
                "Added team-level API keys with permissions, project scope, and a request log.",
                "Brought TikTok Ads and Kwai Ads into the ads manager and shipped per-project attribution, editable dashboards, and A/B test reports.",
              ],
              url: shared.experienceLinks.trackup,
            },
          ],
          url: shared.experienceLinks.upsurge,
        },
        {
          company: "Minha Visita",
          role: "Full-stack Software Engineer",
          period: "Nov 2024 — Jul 2026",
          location: "Novo Hamburgo, Brazil · Hybrid",
          summary:
            "Built customer-facing APIs and evolved the backend architecture of an external team management platform.",
          highlights: [
            "Reduced average GraphQL query latency by about 85% using request caching and microtask-based batching.",
            "Cut CI time by about 59% by creating a Vitest E2E suite and migrating unit tests from Jest.",
            "Led a backend architecture refactor that improved endpoint consistency, security, maintainability, and regression control.",
            "Built a secure, controlled gateway that lets Make and Zapier communicate with the backend without requiring a separate API.",
          ],
          url: shared.experienceLinks.minhaVisita,
        },
        {
          company: "Scopi",
          role: "Full-stack Software Engineer",
          period: "Jan 2022 — Nov 2024",
          location: "Taquara, Brazil · Hybrid",
          summary:
            "Shipped web, mobile, and backend features for a strategic planning platform used to run company operations.",
          highlights: [
            "Implemented more than half of a new public API containing hundreds of endpoints.",
            "Refactored a large AngularJS codebase around ESLint and the Airbnb Style Guide.",
            "Owned features from requirement discovery and technical research through implementation across a business-critical planning platform.",
            "Delivered features end to end across Rails, Node.js, Firebase, MongoDB, and React Native.",
          ],
          url: shared.experienceLinks.scopi,
        },
      ],
    },
    about: {
      index: "03",
      title: "Engineering with ownership",
      body: [
        "I work across backend architecture, customer-facing APIs, frontend systems, mobile apps, testing, and delivery pipelines.",
        "My strongest work happens in products where correctness matters. I trace the root cause, make the tradeoff explicit, and leave the code easier to change.",
      ],
      stackLabel: "Technical range",
      stackIntro:
        "Tools I use to design, ship, test, and operate production systems.",
      stack: [
        {
          label: "Backend",
          items: [
            "TypeScript",
            "Node.js",
            "NestJS",
            "Go",
            "Ruby on Rails",
            "PHP",
            "GraphQL",
            "REST APIs",
            "Bun",
            "OAuth 2.1",
          ],
        },
        {
          label: "Data",
          items: [
            "PostgreSQL",
            "MySQL",
            "MongoDB",
            "Firebase",
            "Redis",
            "Drizzle ORM",
          ],
        },
        {
          label: "Frontend & mobile",
          items: [
            "Vue",
            "AngularJS",
            "React Native",
            "Quasar",
            "Electron",
            "JavaScript",
          ],
        },
        {
          label: "Cloud & delivery",
          items: ["Docker", "CI/CD", "GitHub Actions", "AWS", "Azure", "Git"],
        },
        {
          label: "Quality",
          items: [
            "Vitest",
            "Cypress",
            "Unit testing",
            "Integration testing",
            "E2E testing",
            "Testcontainers",
            "Code review",
          ],
        },
        {
          label: "Engineering",
          items: [
            "SOLID",
            "DRY",
            "OOP",
            "Microservices",
            "Agile",
            "Scrum",
            "LLM integration",
            "MCP servers",
            "Agentic coding",
          ],
        },
      ],
      educationLabel: "Education",
      education:
        "Internet Systems, Unisinos · Expected 2027 · Average above 90%",
    },
    contact: {
      index: "04",
      title: "Let’s build software that holds up.",
      body: "Open to full-stack and backend roles with strong engineering standards and meaningful product problems.",
      email: "Start a conversation",
      whatsapp: "Message on WhatsApp",
      socialLabel: "Find me online",
    },
    footer: "Designed and built by Cristhion Rosa.",
  },
  "pt-BR": {
    meta: {
      title: "Cristhion Rosa | Engenheiro de Software (Backend, Pagamentos)",
      description:
        "Engenheiro de software que desenvolve sistemas de pagamento, APIs e produtos web confiáveis.",
    },
    nav: {
      work: "Projetos",
      experience: "Experiência",
      about: "Sobre",
      chat: "Chat",
      contact: "Contato",
    },
    controls: {
      language: "Trocar idioma",
      theme: "Trocar tema de cores",
      light: "Usar tema claro",
      dark: "Usar tema escuro",
    },
    hero: {
      status: "Disponível para oportunidades internacionais",
      role: "Engenheiro de software · backend e pagamentos",
      intro:
        "Desenvolvo produtos essenciais para o negócio, sem abrir mão de confiabilidade, segurança e uma arquitetura bem estruturada.",
      cta: "Baixar currículo",
      secondaryCta: "Ver projetos",
      resumeUrl: "/resume-pt-br.pdf",
      photoAlt: "Retrato de Cristhion Rosa",
      location: "Brasil · Trabalho remoto para qualquer lugar",
    },
    metrics: [
      {
        value: "85%",
        label: "de redução na latência média de queries GraphQL",
      },
      { value: "59%", label: "de redução no tempo de CI" },
      { value: "5+ anos", label: "entregando software em produção" },
    ],
    assistant: {
      index: "IA",
      title: "Chat",
      intro:
        "Mande perguntas sobre projetos, backend, stack, experiência, currículo ou contato. Fora disso, ele corta o assunto.",
      contextNote:
        "Nesta aba, ele lembra um resumo das últimas 5 perguntas e esquece o que passou disso.",
      fallbackNote:
        "Se Groq ou Turnstile cair, as ferramentas locais respondem direto e mantém o mesmo stacktrace.",
      status: "MCP local · Groq assume depois",
      placeholder: "Projetos, stack, experiência ou contato",
      send: "Enviar",
      reset: "Reiniciar chat",
      userLabel: "Você",
      assistantLabel: "Assistente",
      toolLabel: "Rastro das ferramentas",
      error:
        "O endpoint remoto não respondeu, então usei as ferramentas locais do portfólio.",
      empty: "Pergunte algo sobre o meu trabalho.",
      suggestions: [
        "Qual trabalho backend devo ver?",
        "Qual stack você mais usa?",
        "Como entro em contato?",
      ],
    },
    work: {
      index: "01",
      title: "Projetos selecionados",
      intro:
        "Produtos desenvolvidos para desafios reais: integridade dos dados, desempenho e facilidade de manutenção.",
      projects: [
        {
          name: "Portfolio Chat",
          eyebrow: "Assistente de IA do portfólio",
          description:
            "Assistente de IA que responde sobre meu portfólio usando ferramentas no estilo MCP para escolher o contexto certo, manter um resumo curto da conversa, chamar o Groq quando disponível e voltar para uma resposta local previsível quando indisponível, hosteado em Cloudflare Workers.",
          technologies: [
            "Cloudflare Workers",
            "TypeScript",
            "Groq",
            "Ferramentas MCP",
          ],
          linkLabel: "Ver repositório",
          url: shared.projectLinks.portfolioChat,
        },
        {
          name: "DB Data Migrator",
          eyebrow: "Ferramenta desktop de engenharia",
          description:
            "Aplicativo para migrar dados entre bancos, com introspecção de schema, mapeamento inteligente, validação e monitoramento em tempo real.",
          technologies: ["Go 1.26", "Vue 3", "Wails", "MySQL", "PostgreSQL"],
          linkLabel: "Ver repositório",
          url: shared.projectLinks.migrator,
        },
        {
          name: "Ozio Piscinas",
          eyebrow: "Plataforma web comercial",
          description:
            "Site completo para uma empresa de piscinas, do desenvolvimento à otimização de performance e deploy.",
          technologies: ["Next.js", "Performance web", "Deploy"],
          linkLabel: "Visitar site",
          url: shared.projectLinks.ozio,
        },
        {
          name: "Em breve",
          eyebrow: "Próximo projeto",
          description:
            "Um novo projeto vai entrar aqui quando estiver pronto para mostrar.",
          technologies: ["Em andamento"],
          linkLabel: "Em breve",
        },
      ],
    },
    experience: {
      index: "02",
      title: "Experiência",
      intro:
        "Trabalhar em startups me ensinou a assumir a responsabilidade pelo problema, questionar premissas e entregar a solução.",
      items: [
        {
          company: "Upsurge",
          role: "Engenheiro de Software Full-stack",
          period: "Jul 2026 — Atual",
          location: "Igrejinha, Brasil · Híbrido",
          summary:
            "Desenvolvo dois produtos da Upsurge: uma fintech e gateway de pagamentos e uma plataforma de rastreamento de conversões.",
          highlights: [],
          products: [
            {
              name: "Upag",
              period: "Jul 2026 — Atual",
              summary:
                "Fintech e gateway de pagamentos: conta digital, app bancário e cobrança por Pix, boleto, cartão e assinaturas via API.",
              highlights: [
                "Construí os fluxos centrais de Pix: devolução, disputas MED, portabilidade de chaves, PIN transacional, favorecidos e transferências idempotentes.",
                "Desenvolvi a maior parte da cobrança recorrente: cupons em assinaturas, links de pagamento de valor fixo, fatura hospedada, portal de cobrança do cliente e retentativas automáticas de cobranças recusadas.",
                "Criei o servidor MCP e o servidor de autorização OAuth 2.1 que o conecta ao Claude.ai e ao ChatGPT.",
                "Entreguei o pagamento de boletos e a emissão de notas fiscais de ponta a ponta, com webhooks e conciliação automática.",
                "Reduzi o CI de 12–15 minutos para 3 ao migrar os testes para Testcontainers e reestruturar o pipeline.",
              ],
              url: shared.experienceLinks.upag,
            },
            {
              name: "Trackup",
              period: "Jul 2026 — Atual",
              summary:
                "Plataforma de rastreamento e atribuição de conversões, com page builder e filtro de tráfego.",
              highlights: [
                "Ampliei as integrações de e-commerce, que cobrem mais de 30 plataformas, com Shopify e Nuvemshop, entre outras.",
                "Criei o servidor MCP, com centenas de tools geradas do contrato OpenAPI, com o qual agentes montam dashboards e publicam páginas.",
                "Adicionei chaves de API por time, com permissões, escopo de projetos e log de requisições.",
                "Incluí TikTok Ads e Kwai Ads no gerenciador de anúncios e entreguei atribuição por projeto, dashboards editáveis e relatórios de teste A/B.",
              ],
              url: shared.experienceLinks.trackup,
            },
          ],
          url: shared.experienceLinks.upsurge,
        },
        {
          company: "Minha Visita",
          role: "Engenheiro de Software Full-stack",
          period: "Nov 2024 — Jul 2026",
          location: "Novo Hamburgo, Brasil · Híbrido",
          summary:
            "Desenvolvi APIs voltadas aos clientes e aprimorei a arquitetura backend de uma plataforma de gestão de equipes externas.",
          highlights: [
            "Reduzi em cerca de 85% a latência média das queries GraphQL com cache por requisição e batching via microtasks.",
            "Reduzi em cerca de 59% o tempo de CI ao criar uma suíte de testes E2E com Vitest e migrar os testes unitários do Jest.",
            "Liderei uma refatoração da arquitetura backend que melhorou a consistência dos endpoints, a segurança, a manutenção e o controle de regressões.",
            "Criei uma solução segura e controlada para o Make e o Zapier se comunicarem com o backend sem exigir uma API separada.",
          ],
          url: shared.experienceLinks.minhaVisita,
        },
        {
          company: "Scopi",
          role: "Engenheiro de Software Full-stack",
          period: "Jan 2022 — Nov 2024",
          location: "Taquara, Brasil · Híbrido",
          summary:
            "Entreguei funcionalidades web, mobile e backend em uma plataforma de planejamento estratégico e execução operacional.",
          highlights: [
            "Implementei mais da metade de uma nova API pública com centenas de endpoints.",
            "Refatorei uma grande base AngularJS usando ESLint e Airbnb Style Guide.",
            "Conduzi funcionalidades desde o levantamento de requisitos e a pesquisa técnica até a implementação em uma plataforma essencial de planejamento.",
            "Entreguei funcionalidades end-to-end com Rails, Node.js, Firebase, MongoDB e React Native.",
          ],
          url: shared.experienceLinks.scopi,
        },
      ],
    },
    about: {
      index: "03",
      title: "Engenharia com responsabilidade",
      body: [
        "Atuo em arquitetura backend, APIs para clientes, sistemas frontend, aplicativos mobile, testes e pipelines de entrega.",
        "Faço meu melhor trabalho em produtos nos quais a precisão importa. Encontro a causa raiz, deixo o trade-off claro e preparo o código para evoluir.",
      ],
      stackLabel: "Amplitude técnica",
      stackIntro:
        "Ferramentas que uso para projetar, entregar, testar e operar sistemas em produção.",
      stack: [
        {
          label: "Backend",
          items: [
            "TypeScript",
            "Node.js",
            "NestJS",
            "Go",
            "Ruby on Rails",
            "PHP",
            "GraphQL",
            "APIs REST",
            "Bun",
            "OAuth 2.1",
          ],
        },
        {
          label: "Dados",
          items: [
            "PostgreSQL",
            "MySQL",
            "MongoDB",
            "Firebase",
            "Redis",
            "Drizzle ORM",
          ],
        },
        {
          label: "Frontend e mobile",
          items: [
            "Vue",
            "AngularJS",
            "React Native",
            "Quasar",
            "Electron",
            "JavaScript",
          ],
        },
        {
          label: "Cloud e entrega",
          items: ["Docker", "CI/CD", "GitHub Actions", "AWS", "Azure", "Git"],
        },
        {
          label: "Qualidade",
          items: [
            "Vitest",
            "Cypress",
            "Testes unitários",
            "Testes de integração",
            "Testes E2E",
            "Testcontainers",
            "Code review",
          ],
        },
        {
          label: "Engenharia",
          items: [
            "SOLID",
            "DRY",
            "OOP",
            "Microsserviços",
            "Agile",
            "Scrum",
            "Integração com LLMs",
            "Servidores MCP",
            "Agentic coding",
          ],
        },
      ],
      educationLabel: "Formação",
      education:
        "Sistemas para Internet, Unisinos · Conclusão em 2027 · Média acima de 90%",
    },
    contact: {
      index: "04",
      title: "Vamos construir software que resiste.",
      body: "Tenho interesse em vagas full-stack e de backend com padrões sólidos de engenharia e desafios de produto relevantes.",
      email: "Iniciar conversa",
      whatsapp: "Conversar pelo WhatsApp",
      socialLabel: "Outros canais",
    },
    footer: "Design e desenvolvimento por Cristhion Rosa.",
  },
  "es-AR": {
    meta: {
      title: "Cristhion Rosa | Ingeniero de Software (Backend, Pagos)",
      description:
        "Ingeniero de software que desarrolla sistemas de pago, APIs y productos web confiables.",
    },
    nav: {
      work: "Proyectos",
      experience: "Experiencia",
      about: "Perfil",
      chat: "Chat",
      contact: "Contacto",
    },
    controls: {
      language: "Cambiar idioma",
      theme: "Cambiar tema de colores",
      light: "Usar tema claro",
      dark: "Usar tema oscuro",
    },
    hero: {
      status: "Disponible para oportunidades internacionales",
      role: "Ingeniero de software · backend y pagos",
      intro:
        "Desarrollo productos esenciales para el negocio sin resignar confiabilidad, seguridad ni una arquitectura sólida.",
      cta: "Descargar CV",
      secondaryCta: "Ver proyectos",
      resumeUrl: "/resume-es-ar.pdf",
      photoAlt: "Retrato de Cristhion Rosa",
      location: "Brasil · Trabajo remoto para cualquier lugar",
    },
    metrics: [
      {
        value: "85%",
        label: "de reducción en la latencia promedio de queries GraphQL",
      },
      { value: "59%", label: "de reducción en el tiempo de CI" },
      { value: "5+ años", label: "entregando software en producción" },
    ],
    assistant: {
      index: "IA",
      title: "Chat",
      intro:
        "Preguntá por proyectos, backend, stack, experiencia, CV o contacto. Si salís de ese marco, te lo va a decir.",
      contextNote:
        "En esta pestaña guarda un resumen de las últimas 5 preguntas y descarta lo anterior.",
      fallbackNote:
        "Si Groq o Turnstile falla, contestan las herramientas locales con una respuesta más seca y el mismo rastro.",
      status: "MCP local · Groq luego asume",
      placeholder: "Proyectos, stack, experiencia o contacto",
      send: "Enviar",
      reset: "Reiniciar chat",
      userLabel: "Vos",
      assistantLabel: "Asistente",
      toolLabel: "Rastro de herramientas",
      error:
        "El endpoint remoto no respondió, así que usé las herramientas locales del portfolio.",
      empty: "Preguntá algo sobre mi trabajo.",
      suggestions: [
        "¿Qué trabajo backend debería mirar?",
        "¿Qué stack usás más?",
        "¿Cómo puedo ponerme en contacto?",
      ],
    },
    work: {
      index: "01",
      title: "Proyectos seleccionados",
      intro:
        "Productos desarrollados para desafíos reales: integridad de datos, rendimiento y facilidad de mantenimiento.",
      projects: [
        {
          name: "Portfolio Chat",
          eyebrow: "Asistente de IA del portfolio",
          description:
            "Asistente de IA que responde sobre mi portfolio usando herramientas estilo MCP para elegir el contexto correcto, guardar un resumen corto de la conversación, pasar a Groq cuando corresponde y volver a una respuesta local predecible cuando sea necesario, hosted on Cloudflare Workers.",
          technologies: [
            "Cloudflare Workers",
            "TypeScript",
            "Groq",
            "Herramientas MCP",
          ],
          linkLabel: "Ver repositorio",
          url: shared.projectLinks.portfolioChat,
        },
        {
          name: "DB Data Migrator",
          eyebrow: "Herramienta de ingeniería de escritorio",
          description:
            "Aplicación para migrar datos entre bases, con introspección de schemas, mapeo inteligente, validación y monitoreo en tiempo real.",
          technologies: ["Go 1.26", "Vue 3", "Wails", "MySQL", "PostgreSQL"],
          linkLabel: "Ver repositorio",
          url: shared.projectLinks.migrator,
        },
        {
          name: "Ozio Piscinas",
          eyebrow: "Plataforma web comercial",
          description:
            "Sitio completo para una empresa de piscinas, desde la implementación hasta la optimización y el despliegue.",
          technologies: ["Next.js", "Rendimiento web", "Despliegue"],
          linkLabel: "Visitar sitio",
          url: shared.projectLinks.ozio,
        },
        {
          name: "Próximamente",
          eyebrow: "Próximo proyecto",
          description:
            "Voy a sumar un nuevo proyecto acá cuando esté listo para mostrar.",
          technologies: ["En progreso"],
          linkLabel: "Próximamente",
        },
      ],
    },
    experience: {
      index: "02",
      title: "Experiencia",
      intro:
        "Trabajar en startups me enseñó a hacerme cargo del problema, cuestionar supuestos y entregar la solución.",
      items: [
        {
          company: "Upsurge",
          role: "Ingeniero de Software Full-stack",
          period: "Jul 2026 — Actualidad",
          location: "Igrejinha, Brasil · Híbrido",
          summary:
            "Desarrollo dos productos de Upsurge: una fintech y gateway de pagos y una plataforma de seguimiento de conversiones.",
          highlights: [],
          products: [
            {
              name: "Upag",
              period: "Jul 2026 — Actualidad",
              summary:
                "Fintech y gateway de pagos de Brasil: cuenta digital, app bancaria y cobro por Pix, boleto, tarjeta y suscripciones vía API.",
              highlights: [
                "Construí los flujos centrales de Pix (pagos instantáneos): devolución, disputas por fraude, portabilidad de claves, PIN transaccional, beneficiarios y transferencias idempotentes.",
                "Desarrollé la mayor parte del cobro recurrente: cupones en suscripciones, links de pago de monto fijo, factura alojada, portal de cobro del cliente y reintentos automáticos de cobros rechazados.",
                "Creé el servidor MCP y el servidor de autorización OAuth 2.1 que lo conecta con Claude.ai y ChatGPT.",
                "Entregué el pago de boletos y la facturación electrónica de punta a punta, con webhooks y conciliación automática.",
                "Reduje el CI de 12–15 minutos a 3 al migrar los tests a Testcontainers y reestructurar el pipeline.",
              ],
              url: shared.experienceLinks.upag,
            },
            {
              name: "Trackup",
              period: "Jul 2026 — Actualidad",
              summary:
                "Plataforma de seguimiento y atribución de conversiones, con page builder y filtro de tráfico.",
              highlights: [
                "Amplié las integraciones de e-commerce, que cubren más de 30 plataformas, con Shopify y Tiendanube, entre otras.",
                "Creé el servidor MCP, con cientos de tools generadas del contrato OpenAPI, con el que los agentes arman dashboards y publican páginas.",
                "Agregué claves de API por equipo, con permisos, alcance de proyectos y log de requests.",
                "Sumé TikTok Ads y Kwai Ads al administrador de anuncios y entregué atribución por proyecto, dashboards editables y reportes de test A/B.",
              ],
              url: shared.experienceLinks.trackup,
            },
          ],
          url: shared.experienceLinks.upsurge,
        },
        {
          company: "Minha Visita",
          role: "Ingeniero de Software Full-stack",
          period: "Nov 2024 — Jul 2026",
          location: "Novo Hamburgo, Brasil · Híbrido",
          summary:
            "Desarrollé APIs para clientes y mejoré la arquitectura backend de una plataforma de gestión de equipos de campo.",
          highlights: [
            "Reduje cerca de un 85% la latencia promedio de las queries GraphQL con caché por request y batching mediante microtasks.",
            "Reduje cerca de un 59% el tiempo de CI al crear una suite de tests E2E con Vitest y migrar los tests unitarios desde Jest.",
            "Lideré una refactorización de la arquitectura backend que mejoró la consistencia de los endpoints, la seguridad, el mantenimiento y el control de regresiones.",
            "Creé una solución segura y controlada para que Make y Zapier se comuniquen con el backend sin requerir una API separada.",
          ],
          url: shared.experienceLinks.minhaVisita,
        },
        {
          company: "Scopi",
          role: "Ingeniero de Software Full-stack",
          period: "Ene 2022 — Nov 2024",
          location: "Taquara, Brasil · Híbrido",
          summary:
            "Entregué funcionalidades web, mobile y backend para una plataforma de planificación estratégica y ejecución operativa.",
          highlights: [
            "Implementé más de la mitad de una nueva API pública con cientos de endpoints.",
            "Refactoricé una gran base AngularJS usando ESLint y Airbnb Style Guide.",
            "Me ocupé de funcionalidades desde el relevamiento de requisitos y la investigación técnica hasta su implementación en una plataforma esencial de planificación.",
            "Entregué funcionalidades de punta a punta con Rails, Node.js, Firebase, MongoDB y React Native.",
          ],
          url: shared.experienceLinks.scopi,
        },
      ],
    },
    about: {
      index: "03",
      title: "Ingeniería con responsabilidad",
      body: [
        "Trabajo en arquitectura backend, APIs para clientes, sistemas frontend, aplicaciones mobile, tests y pipelines de entrega.",
        "Hago mi mejor trabajo en productos donde la precisión importa. Encuentro la causa raíz, dejo claro el trade-off y preparo el código para evolucionar.",
      ],
      stackLabel: "Alcance técnico",
      stackIntro:
        "Herramientas que uso para diseñar, entregar, testear y operar sistemas en producción.",
      stack: [
        {
          label: "Backend",
          items: [
            "TypeScript",
            "Node.js",
            "NestJS",
            "Go",
            "Ruby on Rails",
            "PHP",
            "GraphQL",
            "APIs REST",
            "Bun",
            "OAuth 2.1",
          ],
        },
        {
          label: "Datos",
          items: [
            "PostgreSQL",
            "MySQL",
            "MongoDB",
            "Firebase",
            "Redis",
            "Drizzle ORM",
          ],
        },
        {
          label: "Frontend y mobile",
          items: [
            "Vue",
            "AngularJS",
            "React Native",
            "Quasar",
            "Electron",
            "JavaScript",
          ],
        },
        {
          label: "Cloud y entrega",
          items: ["Docker", "CI/CD", "GitHub Actions", "AWS", "Azure", "Git"],
        },
        {
          label: "Calidad",
          items: [
            "Vitest",
            "Cypress",
            "Tests unitarios",
            "Tests de integración",
            "Tests E2E",
            "Testcontainers",
            "Code review",
          ],
        },
        {
          label: "Ingeniería",
          items: [
            "SOLID",
            "DRY",
            "OOP",
            "Microservicios",
            "Agile",
            "Scrum",
            "Integración con LLMs",
            "Servidores MCP",
            "Agentic coding",
          ],
        },
      ],
      educationLabel: "Formación",
      education:
        "Sistemas para Internet, Unisinos · Finalización en 2027 · Promedio superior al 90%",
    },
    contact: {
      index: "04",
      title: "Construyamos software que perdure.",
      body: "Busco puestos full-stack y de backend con estándares sólidos de ingeniería y desafíos de producto relevantes.",
      email: "Hablemos",
      whatsapp: "Escribime por WhatsApp",
      socialLabel: "Otros canales",
    },
    footer: "Diseño y desarrollo por Cristhion Rosa.",
  },
};
