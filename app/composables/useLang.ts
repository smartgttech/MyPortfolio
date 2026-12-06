const D = {
  fr: { projets: 'Projets', comp: 'Compétences', about: 'À propos', contact: 'Contact',
    hi: 'Julien Akim Ekame', roles: ['Développeur FullStack', 'Product Owner', 'Architecte SaaS multi-tenant'], h1a: 'Je conçois et livre des plateformes', h1b: "SaaS pensées pour l'Afrique.",
    lead: 'Django, Nuxt, architectures multi-tenant et interfaces qui restent rapides sur réseau lent.',
    see: 'Voir mes projets', touch: 'Me contacter',
    pSub: 'Quatre plateformes, des salons à la gestion d\'entreprise. Les liens apparaissent dès la mise en ligne de chacune.',
    visit: 'Voir le site', live: 'En ligne', wip: 'En ligne, version en cours', soon: 'Bientôt en ligne', prev: 'Image précédente', next: 'Image suivante',
    cSub: "La pile que j'utilise chaque jour, de la base de données à l'interface.", prod: 'Produit & architecture',
    a1: "Je suis développeur et product owner. Je construis des plateformes métier pour les salons, les cliniques et les entreprises, du modèle de données jusqu'à l'écran que voit le client.",
    a2: 'Ce qui compte pour moi, c\'est ce qui est livré : audits avec de vrais builds, tests, sauvegardes, durcissement de production et pages qui se chargent en 3G.',
    photo: 'Votre photo ici', bSub: 'Notes de terrain. Les articles complets suivront.',
    b: [['Un schéma par tenant ou isolation par ligne ?', 'django-tenants donne à chaque salon son propre schéma PostgreSQL. La sécurité par ligne garde un schéma et filtre sur tenant_id. Le premier isole fortement, le second passe l\'échelle plus simplement, et les confondre provoque de vrais bugs.'],
      ['Nuxt 4 : quand les auto-imports disparaissent', 'Un préfixe app/ erroné dans les chemins srcDir faisait scanner à Nuxt des dossiers inexistants, avec des dizaines d\'erreurs TypeScript. Corriger les préfixes a ramené tous les composants.'],
      ['Concevoir d\'abord pour la 3G', 'Livrer le contenu d\'abord, charger les effets lourds ensuite, et offrir aux connexions lentes une version plus légère de la même page.']],
    cvSub: 'Téléchargez mon CV au format PDF.', cv: 'Télécharger le CV',
    ctSub: 'Un projet, une collaboration, une question ? Écrivez-moi ou contactez-moi directement.',
    name: 'Nom', subject: 'Objet', send: 'Envoyer le message', err: 'Complétez tous les champs avec un email valide.', ok: 'Votre application mail s\'ouvre.', sent: 'Message envoyé, merci.' },
  en: { projets: 'Projects', comp: 'Skills', about: 'About', contact: 'Contact',
    hi: 'Julien Akim Ekame', roles: ['FullStack Developer', 'Product Owner', 'Multi-tenant SaaS architect'], h1a: 'I design and ship', h1b: 'SaaS platforms built for Africa.',
    lead: 'Django, Nuxt, multi-tenant architectures and interfaces that stay fast on slow networks.',
    see: 'See my projects', touch: 'Get in touch',
    pSub: 'Four platforms, from salons to enterprise management. Links appear as soon as each one is live.',
    visit: 'Visit the site', live: 'Live', wip: 'Live, work in progress', soon: 'Going live soon', prev: 'Previous image', next: 'Next image',
    cSub: 'The stack I use every day, from database to interface.', prod: 'Product & architecture',
    a1: 'I am a developer and product owner. I build business platforms for salons, clinics and companies, from the data model to the screen the customer sees.',
    a2: 'I care about what ships: audits with real builds, tests, backups, production hardening, and pages that load on a 3G connection.',
    photo: 'Your photo goes here', bSub: 'Notes from the field. Full articles will follow.',
    b: [['Schema per tenant or row-level isolation?', 'django-tenants gives each salon its own PostgreSQL schema. Row-level security keeps one schema and filters on tenant_id. The first isolates strongly, the second scales more simply, and mixing them up causes real bugs.'],
      ['Nuxt 4: when auto-imports vanish', 'A wrong app/ prefix in srcDir paths made Nuxt scan paths that do not exist, with dozens of TypeScript errors as a result. Fixing the prefixes brought every component back.'],
      ['Designing for 3G first', 'Ship the content first, load heavy effects later, and give slow connections a lighter version of the same page.']],
    cvSub: 'Download my resume as a PDF.', cv: 'Download CV',
    ctSub: 'A project, a collaboration, a question? Write to me or message me directly.',
    name: 'Name', subject: 'Subject', send: 'Send message', err: 'Fill in every field with a valid email.', ok: 'Your mail app is opening.', sent: 'Message sent, thank you.' }
}
export const useLang = () => {
  const lang = useState<'fr' | 'en'>('lang', () => 'fr')
  const t = computed(() => ({ ...D[lang.value], ...OV[lang.value] }))
  const toggle = () => { lang.value = lang.value === 'fr' ? 'en' : 'fr'; if (import.meta.client) { document.documentElement.lang = lang.value; try { localStorage.setItem('l', lang.value) } catch {} } }
  const init = () => { try { const s = localStorage.getItem('l'); if (s === 'en' || s === 'fr') lang.value = s; else if (!navigator.language.startsWith('fr')) lang.value = 'en'; document.documentElement.lang = lang.value } catch {} }
  return { lang, t, toggle, init }
}
