// Contenu du portfolio, repris du CV de Sammba Yero Taharka Sow (version ATS).
// Toute modification de texte se fait ici : les composants ne contiennent pas de contenu en dur.

export type Link = { href: string; label: string };

export const profile = {
  name: "Sammba Yero Taharka Sow",
  shortName: "Sammba Sow",
  role: "Développeur FullStack JavaScript",
  location: "Sénégal",
  email: "sammbasow1999@gmail.com",
  phoneDisplay: "+221 77 596 84 26",
  phoneHref: "tel:+221775968426",
  cv: "/SammbaYeroTaharkaSow.pdf",
  github: "https://github.com/Taharka2000",
  linkedin: "https://www.linkedin.com/in/sammba-yero-taharka-sow-4863a223a/",
  lead:
    "Je conçois et développe des applications web avec React, Next.js et Node.js, et je mets en place leurs pipelines CI/CD avec Docker et GitLab.",
  about: [
    "Développeur FullStack JavaScript avec 3 ans d'expérience dans le développement d'applications web (React, Next.js, Node.js) et la mise en place de pipelines CI/CD (Docker, GitLab).",
    "Également formateur, j'accompagne des apprenants sur les technologies web modernes. Autonome et rigoureux, je conçois des solutions performantes, centrées sur l'expérience utilisateur.",
  ],
};

export const heroFacts = [
  { label: "Expérience", value: "3 ans en développement web" },
  { label: "Actuellement", value: "Formateur web, GomyCode Sénégal" },
  { label: "Localisation", value: "Sénégal, titulaire du permis B" },
];

export const aboutFacts = [
  { label: "Langues", value: "Français (natif), anglais (technique)" },
  { label: "En formation", value: "Systèmes, Réseaux et Cloud, IAM" },
  { label: "Centres d'intérêt", value: "Football, gaming, veille technologique" },
  { label: "Façon de travailler", value: "Autonome et rigoureux" },
];

export type Experience = {
  role: string;
  company: string;
  type: string;
  period: string;
  current?: boolean;
  description: string;
  links?: Link[];
};

export const experience: Experience[] = [
  {
    role: "Formateur Développement Web",
    company: "GomyCode Sénégal",
    type: "temps partiel",
    period: "Mai 2024 à aujourd'hui",
    current: true,
    description:
      "Formation et accompagnement d'apprenants sur les technologies front-end et back-end (JavaScript, React, Node.js). Encadrement de projets pratiques, de la conception au déploiement.",
  },
  {
    role: "Développeur FullStack",
    company: "Universal Fab",
    type: "freelance",
    period: "Mai à juil. 2026",
    description:
      "Conception et développement de la plateforme actionnariale de l'entreprise : achat d'actions en ligne, annonces de vente et suivi des transactions. Développement du site vitrine multilingue.",
    links: [
      { href: "https://actionnaire.universalfabsen.com", label: "actionnaire.universalfabsen.com" },
      { href: "https://universalfabsen.com/fr", label: "universalfabsen.com" },
    ],
  },
  {
    role: "Développeur Web",
    company: "Dioko",
    type: "stage puis contrat d'un an",
    period: "Janv. 2025 à avr. 2026",
    description:
      "Conception et développement d'une plateforme de service client : accès aux informations, solutions d'assistance et paiement en ligne intégré. Participation à tout le cycle de développement, du recueil des besoins à la mise en production.",
  },
  {
    role: "Développeur",
    company: "Axirapp",
    type: "freelance",
    period: "Janv. 2026",
    description:
      "Conception et développement d'une application de suivi personnel d'habitudes et de progression spirituelle.",
  },
  {
    role: "Développeur FullStack",
    company: "BT Events",
    type: "freelance",
    period: "Nov. 2024 à mars 2025",
    description:
      "Développement d'une plateforme de gestion d'événements : billetterie en ligne, gestion des accréditations et collaboration avec les prestataires.",
    links: [{ href: "https://btevents.net", label: "btevents.net" }],
  },
  {
    role: "Développeur Web",
    company: "Africa Bloom Corporate",
    type: "freelance",
    period: "Mai 2023",
    description: "Développement du site vitrine d'une entreprise du BTP.",
    links: [{ href: "https://africabloomcorporate.com", label: "africabloomcorporate.com" }],
  },
];

export type Project = {
  title: string;
  kind: string;
  description: string;
  highlights?: string[];
  tags?: string[];
  link: Link;
  secondaryLink?: Link;
};

export const featuredProject: Project = {
  title: "Universal Fab",
  kind: "Client, développement full stack",
  description:
    "Plateforme actionnariale de l'entreprise, qui permet d'acheter des actions en ligne et de suivre ses opérations, accompagnée d'un site vitrine multilingue.",
  highlights: ["Achat d'actions en ligne", "Annonces de vente", "Suivi des transactions"],
  link: { href: "https://actionnaire.universalfabsen.com", label: "Voir la plateforme" },
  secondaryLink: { href: "https://universalfabsen.com/fr", label: "Site vitrine" },
};

export const projects: Project[] = [
  {
    title: "BT Events",
    kind: "Client, plateforme événementielle",
    description:
      "Plateforme de gestion d'événements : billetterie en ligne, accréditations et collaboration avec les prestataires.",
    link: { href: "https://btevents.net", label: "Voir le site" },
  },
  {
    title: "Africa Bloom Corporate",
    kind: "Client, site vitrine",
    description: "Site vitrine d'une entreprise du BTP.",
    link: { href: "https://africabloomcorporate.com", label: "Voir le site" },
  },
  {
    title: "Pipeline DevSecOps",
    kind: "Projet personnel",
    description: "Pipeline CI/CD sécurisé avec GitLab CI pour une application Angular conteneurisée avec Docker.",
    tags: ["GitLab CI", "Docker", "Angular"],
    link: {
      href: "https://www.linkedin.com/posts/sammba-yero-taharka-sow-4863a223a_devops-gitlabci-angular-activity-7356696767507111937-m7q-",
      label: "Voir sur LinkedIn",
    },
  },
  {
    title: "CI/CD React et Docker",
    kind: "Projet personnel",
    description: "Pipeline GitLab avec Docker pour le build, les tests et le déploiement automatisé d'une application React.",
    tags: ["GitLab CI/CD", "Docker", "React"],
    link: { href: "https://gitlab.com/sammba1/alika12", label: "Voir sur GitLab" },
  },
  {
    title: "Portfolio",
    kind: "Projet personnel",
    description: "Ce site : portfolio personnel dynamique et responsive, avec thème clair et sombre.",
    tags: ["Next.js"],
    link: { href: "https://portfolio-eebs.onrender.com", label: "Voir le site" },
  },
];

export const skills = [
  { group: "Front-end", items: ["JavaScript", "React", "Next.js"] },
  { group: "Back-end", items: ["Node.js", "Express.js", "MongoDB", "API REST"] },
  { group: "DevOps", items: ["Docker", "GitLab CI/CD", "Linux"] },
  { group: "Outils", items: ["Git", "GitHub", "GitLab", "Postman", "WordPress"] },
];

export type Education = {
  school: string;
  program: string;
  period: string;
  current?: boolean;
  detail?: string;
};

export const education: Education[] = [
  {
    school: "Institut Africain de Management (IAM)",
    program: "Systèmes, Réseaux et Cloud",
    period: "2025 à aujourd'hui",
    current: true,
  },
  { school: "Edacy", program: "FullStack JavaScript", period: "2024" },
  { school: "GomyCode", program: "FullStack JavaScript", period: "2023" },
  { school: "Université Numérique Cheikh Hamidou Kane", program: "Licence Développement Web et Mobile", period: "2021 à 2023" },
  { school: "La Maïeutique", program: "Baccalauréat L2", period: "2020" },
];

export const navItems = [
  { href: "#a-propos", label: "À propos" },
  { href: "#experience", label: "Expérience" },
  { href: "#projets", label: "Projets" },
  { href: "#competences", label: "Compétences" },
  { href: "#formation", label: "Formation" },
  { href: "#contact", label: "Contact" },
];
