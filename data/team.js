/**
 * People on the public /our-team page, in display order.
 *
 * `image` is the initials picture shown until a real photo is uploaded. Photos
 * are uploaded in the ERP (Page Editing > /our-team > click the person's
 * picture), which swaps the <img> on the live page. Each person needs their own
 * <img> for that to work, so keep an image here for every entry.
 *
 * `focus` is the short line under the role on the team card.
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

export const teamMembers = [
  {
    slug: "sohaib-mushtaq",
    name: "Sohaib Mushtaq",
    role: "MERN Stack Developer",
    focus: "MongoDB, Express, React and Node.js",
    image: "/team/sohaib-mushtaq.svg",
  },
  {
    slug: "saqib-haroon",
    name: "Saqib Haroon",
    role: "MERN Stack Developer",
    focus: "MongoDB, Express, React and Node.js",
    image: "/team/saqib-haroon.svg",
  },
  {
    slug: "umer-khayam",
    name: "Umer Khayam",
    role: "MERN Stack Developer",
    focus: "MongoDB, Express, React and Node.js",
    image: "/team/umer-khayam.svg",
  },
  {
    slug: "aqsa-hameed",
    name: "Aqsa Hameed",
    role: "Full Stack Developer",
    focus: "Frontend, backend and everything between",
    image: "/team/aqsa-hameed.svg",
  },
  {
    slug: "amir-javed",
    name: "Amir Javed",
    role: "Web Developer",
    focus: "Websites and web applications",
    image: "/team/amir-javed.svg",
  },
  {
    slug: "fahad",
    name: "Fahad",
    role: "Web Developer",
    focus: "Websites and web applications",
    image: "/team/fahad.svg",
  },
];
