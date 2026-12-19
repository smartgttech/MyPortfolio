const D = {
  fr: {
    projets: 'Projets', comp: 'Compétences', about: 'Parcours', contact: 'Contact', experience: 'Expérience', education: 'Formation',
    hi: 'AKIM EKAME EMILE JULIEN', roles: ['Développeur FullStack', 'Product Owner', 'Conception de produits numériques'],
    h1a: 'Je conçois et développe', h1b: 'des produits numériques utiles.',
    lead: 'Développement FullStack, conception produit et plateformes métier avec Django, Vue et Nuxt.',
    see: 'Explorer les projets', touch: 'Me contacter', pSub: 'Des produits en développement, des réalisations professionnelles et des expérimentations clairement identifiées.',
    more: 'Autres projets & expérimentations', visit: 'Ouvrir le projet', live: 'En ligne', wip: 'En ligne · développement en cours', development: 'En développement', experiment: 'Expérimentation', prev: 'Image précédente', next: 'Image suivante',
    cSub: 'Technologies et domaines de pratique, avec des niveaux présentés sans surévaluation.',
    grp: [['Backend', ['Python · intermédiaire', 'Django · bon niveau', 'Django REST Framework · bon niveau', 'FastAPI · bases', 'PostgreSQL · bon niveau', 'MySQL · bon niveau']], ['Frontend', ['JavaScript · intermédiaire', 'TypeScript · intermédiaire', 'Vue.js · bon niveau', 'Nuxt · intermédiaire', 'React · bon niveau', 'HTML / CSS · très bon niveau', 'Tailwind CSS · faible']], ['Outils & architecture', ['Git · très bon niveau', 'Docker · bases', 'Multi-tenancy · bases']], ['IA & conception', ['IA · bases', 'Conception produit', 'Analyse fonctionnelle', 'Visual design · faible']]],
    a1: 'Développeur FullStack et Product Owner, je participe à l’analyse, à la conception et au développement de solutions web et logicielles. Je travaille aussi bien sur les interfaces que sur les API et les bases de données.',
    a2: 'Je privilégie une approche pragmatique : comprendre le besoin, structurer la solution, construire, tester et faire évoluer le produit.',
    work: [['AKC-Invent', 'Développeur FullStack', 'Sept. 2023 — Juin 2024', 'Analyse, conception et développement de solutions logicielles et web ; interfaces, API, bases de données, maintenance et évolution. Collaboration et supervision de deux membres de l’équipe.'], ['GLOBAL INTELLIUM INCUBATOR', 'Analyste & développeur Frontend', '2022 · 2 mois', 'Analyse du site existant, identification des améliorations et contribution à son évolution avec React.js.']],
    studies: [['ISTAMA', 'BTS Gestion des Systèmes d’Informations (GSI)', '2021'], ['Formation professionnelle', 'Formation en développement web', '2019'], ['Lycée Bilingue de Bekoko', 'Baccalauréat A4 Espagnol', '2018']],
    languages: 'Langues', langs: ['Français · très bon oral et écrit', 'Anglais · écrit bon, oral intermédiaire', 'Espagnol · faible oral et écrit'],
    demo: 'Aperçus', dSub: 'Démonstrations visuelles disponibles pour certains projets.', dNote: 'Aperçu vidéo', play: 'Lire la démonstration',
    photo: 'Photographie à ajouter', photoNote: 'Cet emplacement est réservé à votre portrait.',
    cvSub: 'Mon CV synthétique est disponible au format PDF.', cv: 'Télécharger le CV',
    ctSub: 'Pour une collaboration, un partenariat, une mission ou une opportunité professionnelle.', name: 'Nom', subject: 'Objet', send: 'Envoyer le message', err: 'Vérifiez les champs et saisissez une adresse email valide.', ok: 'Votre application mail va s’ouvrir.', sent: 'Message envoyé.',
    theme: 'Changer de thème', blog: 'Notes',
  },
  en: {
    projets: 'Projects', comp: 'Skills', about: 'Background', contact: 'Contact', experience: 'Experience', education: 'Education',
    hi: 'AKIM EKAME EMILE JULIEN', roles: ['FullStack Developer', 'Product Owner', 'Digital product design'],
    h1a: 'I design and build', h1b: 'useful digital products.',
    lead: 'FullStack development, product thinking and business platforms with Django, Vue and Nuxt.',
    see: 'Explore projects', touch: 'Get in touch', pSub: 'Products in development, professional experience and clearly identified experiments.',
    more: 'More projects & experiments', visit: 'Open project', live: 'Live', wip: 'Online · development ongoing', development: 'In development', experiment: 'Experiment', prev: 'Previous image', next: 'Next image',
    cSub: 'Technologies and areas of practice, with skill levels presented accurately.',
    grp: [['Backend', ['Python · intermediate', 'Django · good', 'Django REST Framework · good', 'FastAPI · basic', 'PostgreSQL · good', 'MySQL · good']], ['Frontend', ['JavaScript · intermediate', 'TypeScript · intermediate', 'Vue.js · good', 'Nuxt · intermediate', 'React · good', 'HTML / CSS · very good', 'Tailwind CSS · weak']], ['Tools & architecture', ['Git · very good', 'Docker · basic', 'Multi-tenancy · basic']], ['AI & product', ['AI · basic', 'Product thinking', 'Functional analysis', 'Visual design · weak']]],
    a1: 'FullStack Developer and Product Owner working across analysis, design and development of web and software solutions. My work spans user interfaces, APIs and databases.',
    a2: 'I favor a pragmatic approach: understand the need, structure the solution, build, test and evolve the product.',
    work: [['AKC-Invent', 'FullStack Developer', 'Sep 2023 — Jun 2024', 'Analysis, design and development of software and web solutions; interfaces, APIs, databases, maintenance and iteration. Collaborated with and supervised two team members.'], ['GLOBAL INTELLIUM INCUBATOR', 'Analyst & Frontend Developer', '2022 · 2 months', 'Reviewed the existing website, identified improvements and contributed to its evolution using React.js.']],
    studies: [['ISTAMA', 'Higher Technician Certificate in Information Systems Management', '2021'], ['Professional training', 'Web development training', '2019'], ['Lycée Bilingue de Bekoko', 'A4 Spanish Baccalaureate', '2018']],
    languages: 'Languages', langs: ['French · very good spoken and written', 'English · good written, intermediate spoken', 'Spanish · basic'],
    demo: 'Previews', dSub: 'Visual demonstrations are available for selected projects.', dNote: 'Video preview', play: 'Play demonstration',
    photo: 'Portrait to be added', photoNote: 'This area is reserved for your photograph.',
    cvSub: 'A concise PDF resume is available here.', cv: 'Download CV',
    ctSub: 'For collaborations, partnerships, freelance work or professional opportunities.', name: 'Name', subject: 'Subject', send: 'Send message', err: 'Check all fields and enter a valid email address.', ok: 'Your mail app is opening.', sent: 'Message sent.',
    theme: 'Toggle theme', blog: 'Notes',
  }
}
export const useLang = () => {
  const lang = useState<'fr' | 'en'>('lang', () => 'fr')
  const t = computed(() => D[lang.value])
  const toggle = () => { lang.value = lang.value === 'fr' ? 'en' : 'fr'; if (import.meta.client) { document.documentElement.lang = lang.value; try { localStorage.setItem('l', lang.value) } catch {} } }
  const init = () => { try { const s = localStorage.getItem('l'); if (s === 'en' || s === 'fr') lang.value = s; else if (!navigator.language.startsWith('fr')) lang.value = 'en'; document.documentElement.lang = lang.value } catch {} }
  return { lang, t, toggle, init }
}
