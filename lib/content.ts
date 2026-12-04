// Contenu du portfolio, repris du CV de Sammba Yero Taharka Sow.
// Toute modification de texte se fait ici : les composants ne contiennent pas de contenu en dur.

export const profile = {
  name: "Sammba Yero Taharka Sow",
  shortName: "Sammba Sow",
  role: "Développeur FullStack",
  location: "Sénégal",
  email: "sammbasow1999@gmail.com",
  phoneDisplay: "+221 77 596 84 26",
  phoneHref: "tel:+221775968426",
  cv: "/SammbaYeroTaharkaSow.pdf",
  github: "https://github.com/Taharka2000?tab=repositories",
  linkedin: "https://www.linkedin.com/in/sammba-yero-taharka-sow-4863a223a/",
  lead:
    "Je conçois et développe des applications web avec React, Next.js et Node.js, et j'automatise leur déploiement avec Docker et GitLab CI/CD.",
  about: [
    "Développeur passionné, avec une solide formation académique en informatique et une expérience pratique du développement de logiciels. Je maîtrise les concepts du développement web et mobile, du front-end jusqu'à la mise en production.",
    "Je travaille aussi bien en équipe qu'en autonomie. J'aime apprendre et m'adapter aux nouvelles technologies, et je m'engage à livrer des solutions de qualité. Depuis mai 2024, je forme et j'accompagne des apprenants en développement web chez GomyCode.",
  ],
};

export const heroFacts = [
  { label: "Actuellement", value: "Formateur web, GomyCode" },
  { label: "En formation", value: "Systèmes, Réseaux et Cloud, IAM" },
  { label: "Localisation", value: "Sénégal, titulaire du permis B" },
];

export const aboutFacts = [
  { label: "Langues", value: "Français (natif), anglais (notions)" },
  { label: "Personnalité", value: "Architecte, INTJ-T" },
  { label: "Centres d'intérêt", value: "Football, sport, gaming" },
  { label: "Savoir-être", value: "Leadership, esprit d'équipe, empathie, vision" },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  description: string;
  link?: { href: string; label: string };
};

export const experience: Experience[] = [
  {
    role: "Formateur Développement Web",
    company: "GomyCode",
    period: "Mai 2024 à aujourd'hui",
    current: true,
    description:
      "Formation et encadrement d'apprenants en technologies web (HTML, CSS, JavaScript, React), à temps partiel.",
  },
  {
    role: "Développeur Full Stack",
    company: "BT Events",
    period: "Nov. à déc. 2024",
    description:
      "Plateforme digitale d'organisation, de promotion et de gestion d'événements : vente de billets, gestion des accréditations et collaboration avec les prestataires.",
    link: { href: "https://btevents.net", label: "btevents.net" },
  },
  {
    role: "Développeur, stage",
    company: "Dioko",
    period: "Nov. à déc. 2024",
    description:
      "Conception et développement d'un site destiné aux services clients, qui facilite l'accès aux informations et à l'assistance, avec paiement en ligne intégré.",
  },
  {
    role: "Développeur Web",
    company: "Africa Bloom Corporate",
    period: "Sept. 2024",
    description: "Site vitrine pour une entreprise du BTP.",
    link: { href: "https://africabloomcorporate.com", label: "africabloomcorporate.com" },
  },
];

export type Project = {
  title: string;
  kind: string;
  description: string;
  highlights?: string[];
  tags: string[];
  link: { href: string; label: string };
};

export const featuredProject: Project = {
  title: "BT Events",
  kind: "Client, développement full stack",
  description:
    "Plateforme digitale dédiée à l'organisation, la promotion et la gestion d'événements, de la billetterie jusqu'aux équipes sur place.",
  highlights: [
    "Vente de billets en ligne",
    "Gestion des accréditations",
    "Collaboration avec les prestataires",
  ],
  tags: ["React", "Node.js", "Paiement en ligne"],
  link: { href: "https://btevents.net", label: "Voir btevents.net" },
};

export const projects: Project[] = [
  {
    title: "Africa Bloom Corporate",
    kind: "Client, site vitrine",
    description: "Site vitrine d'une entreprise du BTP, pensé pour présenter ses activités et son savoir-faire.",
    tags: ["WordPress"],
    link: { href: "https://africabloomcorporate.com", label: "Voir le site" },
  },
  {
    title: "Pipeline DevSecOps",
    kind: "Projet personnel",
    description: "Pipeline CI/CD GitLab automatisé et sécurisé pour une application Angular conteneurisée.",
    tags: ["GitLab CI/CD", "Docker", "Angular"],
    link: { href: "https://www.linkedin.com/in/sammba-yero-taharka-sow-4863a223a/", label: "Voir sur LinkedIn" },
  },
  {
    title: "CI/CD React et Docker",
    kind: "Projet personnel",
    description: "Pipeline GitLab qui construit, teste et déploie une application React avec Docker.",
    tags: ["GitLab CI/CD", "Docker", "React"],
    link: { href: "https://gitlab.com/sammba1/alika12", label: "Voir sur GitLab" },
  },
  {
    title: "Architecture conteneurisée",
    kind: "Projet personnel",
    description: "Application React conteneurisée avec Docker et déploiement automatisé de bout en bout.",
    tags: ["React", "Docker"],
    link: { href: "https://github.com/Taharka2000?tab=repositories", label: "Voir sur GitHub" },
  },
  {
    title: "Portfolio",
    kind: "Projet personnel",
    description: "Ce site : portfolio Next.js responsive, avec thème clair et sombre.",
    tags: ["Next.js", "TypeScript"],
    link: { href: "https://portfolio-eebs.onrender.com", label: "Voir le site" },
  },
];

export const skills = [
  { group: "Front-end", items: ["HTML", "CSS3", "JavaScript ES6", "TypeScript", "React", "Angular", "Next.js", "Tailwind CSS"] },
  { group: "Back-end", items: ["Node.js", "Express.js"] },
  { group: "Bases de données", items: ["MongoDB", "SQL"] },
  { group: "DevOps et outils", items: ["Docker", "Git", "GitHub", "GitLab", "CI/CD", "DevSecOps"] },
  { group: "CMS", items: ["WordPress"] },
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
    detail: "Formation en cours, pour compléter le développement par l'infrastructure et le cloud.",
  },
  { school: "Edacy", program: "FullStack JS", period: "2024", detail: "Formation intensive en développement web full stack." },
  { school: "GomyCode", program: "FullStack JS", period: "2023", detail: "Technologies front-end et back-end JavaScript." },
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
