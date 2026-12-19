export const SEED = [
  {
    id: 'monarq', name: 'MONARQ', category: 'Studio numérique',
    fr: 'Conception, construction et exploitation de produits et systèmes numériques : plateformes SaaS, logiciels métier, applications sur mesure et automatisation.',
    en: 'Design, engineering and operation of digital products and systems: SaaS platforms, business software, custom applications and automation.',
    features: { fr: ['Conception de produits et d’expériences numériques', 'Développement de plateformes et logiciels métier', 'Architecture SaaS et multi-tenant', 'Automatisation de processus et intégration d’API'], en: ['Digital product and experience design', 'Business platforms and custom software', 'SaaS and multi-tenant architecture', 'Process automation and API integration'] },
    stack: ['Nuxt 4', 'Vue 3', 'TypeScript', 'Django', 'DRF', 'Tailwind CSS'], url: '', github: '', video: '', compact: false, status: 'development',
    images: [], role: 'Conception produit & développement',
    context: { fr: 'MONARQ se positionne comme une structure qui conçoit, construit et opère des produits et systèmes numériques, plutôt que comme une agence informatique classique.', en: 'MONARQ is positioned as a company that designs, builds and operates digital products and systems rather than a conventional IT agency.' },
    challenge: { fr: 'Structurer une offre numérique cohérente couvrant la conception produit, le logiciel sur mesure, les plateformes SaaS et l’automatisation.', en: 'Build a coherent digital offering spanning product design, custom software, SaaS platforms and automation.' },
    approach: { fr: 'Définir une identité, une architecture de site et une présentation des expertises centrées sur les produits et systèmes réalisés.', en: 'Define a visual identity, website architecture and service presentation focused on the products and systems being built.' },
    statusNote: { fr: 'Site déployé sur Vercel ; évolution du frontend en cours.', en: 'Website deployed on Vercel; frontend improvements are ongoing.' }
  },
  {
    id: 'ovialys', name: 'Ovialys', category: 'SaaS métier',
    fr: 'Plateforme SaaS multi-tenant de gestion quotidienne destinée aux salons de coiffure et de beauté.',
    en: 'Multi-tenant SaaS platform for the day-to-day management of hair and beauty salons.',
    features: { fr: ['Gestion des salons, équipes et rôles', 'Rendez-vous et calendriers', 'Caisse, stocks, commandes et comptes financiers', 'Facturation PDF et notifications'], en: ['Salon, team and role management', 'Appointments and calendars', 'Cash register, stock, orders and financial accounts', 'PDF invoicing and notifications'] },
    stack: ['Django 6', 'DRF', 'django-tenants', 'PostgreSQL', 'Nuxt 4', 'Vue 3', 'TypeScript'], url: '', github: '', video: '/video/ovialys.mp4', compact: false, status: 'development',
    images: ['/img/ovialys-1.svg', '/img/ovialys-2.svg', '/img/ovialys-3.svg'], role: 'Product Owner & développeur FullStack',
    context: { fr: 'Un outil de gestion centralisé pensé pour les réalités opérationnelles des salons de coiffure et de beauté.', en: 'A centralized management tool designed around the operational realities of hair and beauty salons.' },
    challenge: { fr: 'Réunir les opérations quotidiennes d’un salon dans un même espace tout en isolant les données de chaque établissement.', en: 'Bring a salon’s daily operations into one workspace while keeping each business’s data isolated.' },
    approach: { fr: 'Architecture multi-tenant avec Django et django-tenants, API REST et interface Nuxt. Le développement est validé par des tests locaux ; la plateforme n’est pas encore en production.', en: 'Multi-tenant architecture using Django and django-tenants, a REST API and a Nuxt interface. Development is validated with local tests; the platform is not yet in production.' },
    statusNote: { fr: 'En développement. Tests locaux ; pas encore déployé en production.', en: 'In development. Local tests; not yet deployed to production.' }
  },
  {
    id: 'booking-land', name: 'Booking Land', category: 'Plateforme de réservation',
    fr: 'Plateforme de réservation multi-propriétaires : espaces de travail, membres, rôles, services, ressources et disponibilités.',
    en: 'Multi-owner booking platform with workspaces, members, roles, services, resources and availability.',
    features: { fr: ['Organisation des propriétaires en espaces de travail', 'Gestion des membres et des rôles', 'Services, ressources et disponibilités', 'Proposition de créneaux par les demandeurs'], en: ['Owners organized into workspaces', 'Member and role management', 'Services, resources and availability', 'Time-slot proposals from requesters'] },
    stack: ['Nuxt 4', 'Vue 3', 'TypeScript'], url: 'https://booking-land.vercel.app', github: '', video: '/video/booking-land.mp4', compact: false, status: 'wip',
    images: ['/img/booking-land-1.svg', '/img/booking-land-2.svg', '/img/booking-land-3.svg'], role: 'Conception produit & développement frontend',
    context: { fr: 'Une plateforme où plusieurs propriétaires peuvent organiser leurs services et recevoir des demandes de réservation.', en: 'A platform where multiple owners can organize their services and receive booking requests.' },
    challenge: { fr: 'Modéliser une réservation qui dépend d’un propriétaire, de services, de ressources et de créneaux disponibles.', en: 'Model a booking flow involving an owner, services, resources and available time slots.' },
    approach: { fr: 'Conception multi-propriétaires avec espaces de travail, membres et rôles. Le frontend est accessible en ligne mais le produit reste en cours de développement.', en: 'A multi-owner structure with workspaces, members and roles. The frontend is online, but the product is still under development.' },
    statusNote: { fr: 'En ligne, mais pas encore entièrement fonctionnel.', en: 'Online, but not yet fully functional.' }
  },
  {
    id: 'smartbrief', name: 'SmartBrief Africa', category: 'Outil documentaire',
    fr: 'Générateur de briefs professionnels et de cahiers des charges structurés destiné aux étudiants et professionnels africains.',
    en: 'Structured professional brief and specification generator for African students and professionals.',
    features: { fr: ['Parcours adaptés aux étudiants et professionnels', 'Génération de documents structurés', 'Rôles utilisateurs et administration réservée'], en: ['Student and professional user journeys', 'Structured document generation', 'User roles and restricted administration'] },
    stack: ['Django', 'Nuxt 4', 'Vue 3', 'Pinia', 'TypeScript'], url: '', github: '', video: '/video/smartbrief.mp4', compact: true, status: 'development',
    images: ['/img/smartbrief-1.svg', '/img/smartbrief-2.svg', '/img/smartbrief-3.svg'], role: 'Conception produit & développement',
    context: { fr: 'Un outil qui aide à formaliser les besoins et à produire des documents professionnels plus structurés.', en: 'A tool that helps formalize needs and produce more structured professional documents.' },
    challenge: { fr: 'Proposer une expérience claire pour des profils différents, avec des documents qui suivent une structure cohérente.', en: 'Offer a clear experience for different user profiles and documents that follow a consistent structure.' },
    approach: { fr: 'Application Nuxt 4 avec Pinia et backend Django. Le module utilisateurs est en place ; le produit reste en développement.', en: 'Nuxt 4 application with Pinia and a Django backend. The user module is in place; the product remains under development.' },
    statusNote: { fr: 'En développement.', en: 'In development.' }
  },
  {
    id: 'hive', name: 'HIVE', category: 'ERP',
    fr: 'Application de gestion d’entreprise. Une version web est en cours ; une version mobile est envisagée.',
    en: 'Business management application. A web version is in progress; a mobile version is planned.',
    features: { fr: ['Application de gestion d’entreprise', 'Version web en cours', 'Version mobile prévue'], en: ['Business management application', 'Web version in progress', 'Mobile version planned'] },
    stack: ['Nuxt 4', 'Django'], url: '', github: '', video: '/video/hive.mp4', compact: true, status: 'development',
    images: ['/img/hive-1.svg', '/img/hive-2.svg', '/img/hive-3.svg'], role: 'Conception & développement',
    context: { fr: 'Projet d’application de gestion destiné à centraliser des opérations d’entreprise.', en: 'A business management application intended to centralize company operations.' },
    challenge: { fr: 'Construire une base web évolutive avant d’envisager une déclinaison mobile.', en: 'Build an extensible web foundation before considering a mobile version.' },
    approach: { fr: 'Développement web avec Nuxt et Django. Les détails fonctionnels restent à préciser.', en: 'Web development with Nuxt and Django. Functional details remain to be specified.' },
    statusNote: { fr: 'Version web en cours ; version mobile prévue.', en: 'Web version in progress; mobile version planned.' }
  },
  {
    id: 'reserv-ai', name: 'reserv_ai', category: 'Expérimentation IA',
    fr: 'Projet expérimental Django autour d’un système d’agents IA pour l’accueil des visiteurs et la gestion de réservations.',
    en: 'Experimental Django project exploring AI agents for visitor reception and reservation management.',
    features: { fr: ['Agent d’accueil et collecte des informations', 'Classification des demandes', 'Préparation de réservations multiples', 'Vérification et orchestration des agents'], en: ['Reception and information gathering agent', 'Request classification', 'Multiple reservation preparation', 'Agent verification and orchestration'] },
    stack: ['Python', 'Django', 'LangGraph', 'Pydantic'], url: '', github: '', video: '', compact: true, status: 'experiment', images: [], role: 'Conception & expérimentation',
    context: { fr: 'Explorer une architecture composée de cinq agents spécialisés, séparés au sein de ai_engine.', en: 'Explore an architecture composed of five specialized agents, separated within ai_engine.' },
    challenge: { fr: 'Coordonner des agents qui recueillent, classifient, préparent et vérifient une demande avant toute validation humaine.', en: 'Coordinate agents that gather, classify, prepare and verify a request before human approval.' },
    approach: { fr: 'Les réservations sont préparées avec un état temporaire et ne sont validées qu’après décision du visiteur. Le système reste expérimental.', en: 'Reservations are prepared with a temporary status and only validated after the visitor decides. The system remains experimental.' },
    statusNote: { fr: 'Expérimentation locale ; pas un produit en production.', en: 'Local experiment; not a production product.' }
  },
  {
    id: 'ars-1', name: 'ARS-1', category: 'Expérimentation IA',
    fr: 'Expérimentation de modèle conversationnel local, léger et généraliste, envisagé comme base locale pour les agents de reserv_ai.',
    en: 'Experiment with a lightweight, general-purpose local conversational model, envisioned as a local foundation for reserv_ai agents.',
    features: { fr: ['Exploration d’un modèle conversationnel local', 'Objectif de fonctionnement avec des ressources limitées', 'Connexion future envisagée avec reserv_ai'], en: ['Exploration of a local conversational model', 'Designed around limited computing resources', 'Potential future connection to reserv_ai'] },
    stack: ['Python', 'NLP', 'Modèle local'], url: '', github: '', video: '', compact: true, status: 'experiment', images: [], role: 'Recherche & expérimentation',
    context: { fr: 'Une piste expérimentale pour réduire la dépendance à des API d’inférence payantes.', en: 'An experimental direction to reduce dependence on paid inference APIs.' },
    challenge: { fr: 'Étudier ce qui peut être exécuté localement avec des ressources matérielles et un budget limités.', en: 'Study what can run locally with limited hardware resources and budget.' },
    approach: { fr: 'Recherche autour d’un petit modèle conversationnel généraliste. Aucun statut de produit ni de modèle finalisé n’est revendiqué.', en: 'Research around a small general-purpose conversational model. No product or finalized model status is claimed.' },
    statusNote: { fr: 'Expérimentation ; modèle non finalisé.', en: 'Experiment; model not finalized.' }
  },
  {
    id: 'agent-ia-salon', name: 'Mini-agent IA pour salon', category: 'Prototype IA',
    fr: 'Prototype illustratif d’agent conversationnel pour un salon, présenté séparément dans l’archive initiale.',
    en: 'Illustrative conversational-agent prototype for a salon, kept as a separate item from the original archive.',
    features: { fr: ['Démonstration conversationnelle', 'Piste d’interaction autour des rendez-vous'], en: ['Conversational demonstration', 'Appointment-related interaction concept'] },
    stack: ['Agent IA', 'Prototype'], url: '', github: '', video: '/video/agent-ia-salon.mp4', compact: true, status: 'experiment',
    images: ['/img/agent-ia-salon-1.svg', '/img/agent-ia-salon-2.svg', '/img/agent-ia-salon-3.svg'], role: 'Prototype',
    context: { fr: 'Un prototype d’interface présent dans l’archive portfolio initiale.', en: 'An interface prototype present in the original portfolio archive.' },
    challenge: { fr: 'Illustrer un échange conversationnel autour des besoins d’un salon.', en: 'Illustrate a conversational exchange around a salon’s needs.' },
    approach: { fr: 'Présenté comme prototype, sans le confondre avec reserv_ai ni revendiquer une intégration métier opérationnelle.', en: 'Presented as a prototype, without conflating it with reserv_ai or claiming an operational business integration.' },
    statusNote: { fr: 'Prototype / expérimentation.', en: 'Prototype / experiment.' }
  }
]
