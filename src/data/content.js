export const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#about' },
  { label: 'Compétences', href: '#technologies' },
  { label: 'Projets', href: '#projets' },
  { label: 'Expérience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const stats = [
  { value: '12+', label: 'Projets réalisés' },
  { value: '14', label: 'Technologies maîtrisées' },
  { value: '03', label: "Années d'apprentissage" },
  { value: '∞', label: 'Passion pour le développement' },
];

export const technologies = [
  'Laravel',
  'React',
  'JavaScript',
  'Tailwind CSS',
  'PHP',
  'MySQL',
  'Git',
  'Github',
  'Figma',
  'HTML5',
  'CSS3',
  'Bootstrap',
  'VS Code',
];

export const projects = [
  {
    index: '01',
    name: 'VOYNEX',
    description:
      'Plateforme moderne de voyage permettant de découvrir des destinations et de réserver des expériences au Bénin.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
    image:
      'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=1200',
    liveUrl: 'https://eclectic-chimera-2d97fe.netlify.app/',
  },

  {
    index: '02',
    name: 'SEGURO',
    description:
      'Expérience digitale premium pour un hôtel de luxe, avec présentation des chambres, expériences, restaurant, spa et réservation.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    image:
      'https://images.pexels.com/photos/261101/pexels-photo-261101.jpeg?auto=compress&cs=tinysrgb&w=1200',
    liveUrl: 'https://beamish-chebakia-a5ab09.netlify.app/',
  },

  {
    index: '03',
    name: 'Tripma',
    description:
      'Application moderne de réservation de vols conçue autour d’une expérience de recherche et de réservation fluide.',
    tech: ['React', 'Vite', 'Tailwind CSS'],
    image:
      'https://images.pexels.com/photos/1850619/pexels-photo-1850619.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },

  {
    index: '04',
    name: 'MOBINOVA',
    description:
      'Site web pour atelier de réparation mobile avec gestion des interventions et relation client.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS'],
    image:
      'https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

export const experiences = [
  {
    role: 'Technicien GSM',
    place: 'Ola GSM',
    period: 'Formation',
    description:
      'Maintenance téléphone, diagnostic et assistance client.',
  },

  {
    role: 'Développeur Web Freelance',
    place: 'Projets personnels',
    period: '2026',
    description:
      'Conception et développement de projets web full stack.',
  },

  {
    role: 'Étudiant — EIG Bénin',
    place: 'Formation développement web',
    period: 'Formation',
    description:
      'Frontend, backend et bonnes pratiques de développement.',
  },
];

export const contactInfo = {
  email: 'mailto:contact@mbena.dev',
  location: 'Cotonou, Bénin',
  linkedin: 'https://www.linkedin.com',
  github: 'https://github.com',
};
