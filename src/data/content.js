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
      'Plateforme de réservation de voyages pensée pour une recherche fluide, rapide et rassurante.',
    tech: ['Laravel', 'React', 'MySQL'],
    image:
      'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    index: '02',
    name: 'MOBINOVA',
    description:
      "Site web pour atelier de réparation mobile. Gestion des interventions et relation client.",
    tech: ['PHP', 'MySQL', 'HTML', 'CSS'],
    image:
      'https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    index: '03',
    name: 'Hotel Seguro',
    description:
      'Site vitrine hôtelier élégant. Présentation des chambres, services et réservation.',
    tech: ['HTML', 'CSS', 'Bootstrap'],
    image:
      'https://images.pexels.com/photos/261101/pexels-photo-261101.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    index: '04',
    name: 'Tripma',
    description:
      'Application moderne de réservation de vols. Interface épurée et expérience fluide.',
    tech: ['React', 'Tailwind CSS'],
    image:
      'https://images.pexels.com/photos/1850619/pexels-photo-1850619.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

export const experiences = [
  {
    role: 'Technicien GSM',
    place: 'Ola GSM',
    period: 'Formation',
    description: 'Maintenance téléphone, diagnostic et assistance client.',
  },
  {
    role: 'Développeur Web Freelance',
    place: 'Projets personnels',
    period: '2026',
    description: 'Conception et développement de projets web full stack.',
  },
  {
    role: 'Étudiant — EIG Bénin',
    place: 'Formation développement web',
    period: 'Formation',
    description: 'Frontend, backend et bonnes pratiques de développement.',
  },
];

export const contactInfo = {
  email: 'contact@mbena.dev',
  location: 'Cotonou, Bénin',
  linkedin: 'https://www.linkedin.com',
  github: 'https://github.com',
};
