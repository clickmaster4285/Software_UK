/**
 * People on the public /our-team page, in display order.
 *
 * `image` is the initials picture shown until a real photo is uploaded. Photos
 * are uploaded in the ERP (Page Editing > /our-team > click the person's
 * picture), which swaps the <img> on the live page. Each person needs their own
 * <img> for that to work, so keep an image here for every entry.
 *
 * `focus` is the short line under the role on the team card, `tone` its colour
 * (see .team-tone-* in our-team.css) and `tech` the logos along the bottom.
 */
export const ceo = {
  slug: "amjad-khan",
  name: "Amjad Khan",
  role: "Chief Executive Officer, Clickmasters",
  image: "/team/amjad-khan.svg",
  stats: [
    { value: "10+", label: "Years" },
    { value: "200+", label: "Projects" },
    { value: "50+", label: "Clients" },
    { value: "12+", label: "Industries" },
    { value: "99.9%", label: "Uptime" },
  ],
};

// Technology logos: Devicon SVGs via jsDelivr, as in data/aboutData.jsx.
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const tech = {
  react: { name: "React", logo: `${DEVICON}/react/react-original.svg` },
  next: { name: "Next.js", logo: `${DEVICON}/nextjs/nextjs-original.svg` },
  typescript: { name: "TypeScript", logo: `${DEVICON}/typescript/typescript-original.svg` },
  tailwind: { name: "Tailwind CSS", logo: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
  html: { name: "HTML5", logo: `${DEVICON}/html5/html5-original.svg` },
  css: { name: "CSS3", logo: `${DEVICON}/css3/css3-original.svg` },
  javascript: { name: "JavaScript", logo: `${DEVICON}/javascript/javascript-original.svg` },
  node: { name: "Node.js", logo: `${DEVICON}/nodejs/nodejs-original.svg` },
  express: { name: "Express", logo: `${DEVICON}/express/express-original.svg` },
  python: { name: "Python", logo: `${DEVICON}/python/python-original.svg` },
  laravel: { name: "Laravel", logo: `${DEVICON}/laravel/laravel-original.svg` },
  mongodb: { name: "MongoDB", logo: `${DEVICON}/mongodb/mongodb-original.svg` },
  postgresql: { name: "PostgreSQL", logo: `${DEVICON}/postgresql/postgresql-original.svg` },
  mysql: { name: "MySQL", logo: `${DEVICON}/mysql/mysql-original.svg` },
  redis: { name: "Redis", logo: `${DEVICON}/redis/redis-original.svg` },
  aws: { name: "AWS", logo: `${DEVICON}/amazonwebservices/amazonwebservices-plain-wordmark.svg` },
  docker: { name: "Docker", logo: `${DEVICON}/docker/docker-original.svg` },
  kubernetes: { name: "Kubernetes", logo: `${DEVICON}/kubernetes/kubernetes-plain.svg` },
  github: { name: "GitHub", logo: `${DEVICON}/github/github-original.svg` },
};

const mern = [tech.mongodb, tech.express, tech.react, tech.node];
const web = [tech.html, tech.css, tech.javascript];

export const heroTech = [tech.react, tech.node, tech.mongodb];

export const techGroups = [
  { title: "Frontend", tone: "blue", items: [tech.react, tech.next, tech.typescript, tech.tailwind] },
  { title: "Backend", tone: "green", items: [tech.node, tech.express, tech.python, tech.laravel] },
  { title: "Databases", tone: "amber", items: [tech.mongodb, tech.postgresql, tech.mysql, tech.redis] },
  { title: "Cloud and DevOps", tone: "violet", items: [tech.aws, tech.docker, tech.kubernetes, tech.github] },
];

export const teamMembers = [
  {
    slug: "sohaib-mushtaq",
    name: "Sohaib Mushtaq",
    role: "Expert Full Stack Developer",
    focus: "MongoDB, Express, React and Node.js",
    image: "/team/sohaib-mushtaq.svg",
    tone: "blue",
    tech: mern,
  },
  {
    slug: "saqib-haroon",
    name: "Saqib Haroon",
    role: "Expert Full Stack Developer",
    focus: "MongoDB, Express, React and Node.js",
    image: "/team/saqib-haroon.svg",
    tone: "violet",
    tech: mern,
  },
  {
    slug: "umer-khayam",
    name: "Umer Khayam",
    role: "Expert Full Stack Developer",
    focus: "MongoDB, Express, React and Node.js",
    image: "/team/umer-khayam.svg",
    tone: "teal",
    tech: mern,
  },
  {
    slug: "aqsa-hameed",
    name: "Aqsa Hameed",
    role: "Full Stack Developer",
    focus: "Frontend, backend and everything between",
    image: "/team/aqsa-hameed.svg",
    tone: "rose",
    tech: web,
  },
  {
    slug: "amir-javed",
    name: "Amir Javed",
    role: "Web Developer",
    focus: "Websites and web applications",
    image: "/team/amir-javed.svg",
    tone: "amber",
    tech: web,
  },
  {
    slug: "fahad",
    name: "Fahad",
    role: "Web Developer",
    focus: "Websites and web applications",
    image: "/team/fahad.svg",
    tone: "green",
    tech: web,
  },
];
