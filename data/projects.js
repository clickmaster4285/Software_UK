/**
 * Cards on the public /projects page, in display order.
 * To add a project: save its real screenshot as public/projects/<slug>.webp
 * and add an entry here. `highlights` and `modulesTitle` are optional.
 */

// Shown until the real homepage screenshot is added.
const PLACEHOLDER = "/projects/screenshot-placeholder.svg";

export const projects = [
  {
    slug: "alpha-erp",
    name: "Alpha ERP",
    category: "SaaS ERP System",
    description: "Multi-company business platform.",
    image: "/projects/alpha-erp.webp",
    imageAlt: "Alpha ERP dashboard showing active projects, tasks and goals",
    highlights: [
      { value: "7+", label: "Business modules" },
      { value: "AI", label: "Smart monitoring" },
      { value: "All-in-one", label: "Complete control" },
    ],
    modules: [
      "My Projects",
      "Goals",
      "Milestone",
      "My Tasks",
      "Task Reports",
      "Teams",
      "SOPs",
      "Calendar",
      "Staff Requests",
      "Time & Attendance",
      "Employee Warnings",
      "AI Task Audits",
      "AI Assistant",
      "Chat",
    ],
  },
  {
    slug: "hms",
    name: "HMS",
    category: "Healthcare System",
    description: "Hospital management system.",
    image: "/projects/hms.webp",
    imageAlt: "HMS hospital management system dashboard",
    highlights: [
      { value: "OPD/IPD", label: "Patient flow" },
      { value: "Pharmacy & Lab", label: "Connected" },
      { value: "Billing & Reports", label: "Built in" },
    ],
    modules: [
      "Dashboard",
      "Patient Registration",
      "OPD/IPD Management",
      "Appointments",
      "Pharmacy",
      "Laboratory",
      "Billing & Finance",
      "Inventory",
      "Staff Management",
      "Medical Records",
      "Reports & Analytics",
      "AI Monitoring",
    ],
  },
  {
    slug: "t-tech-solutions-lab",
    name: "T-Tech Solutions Lab",
    category: "IT Support and Cybersecurity Website",
    description:
      "Website redesign with mega menu, service pages and SEO optimisation for an IT support and cybersecurity company.",
    image: PLACEHOLDER,
    imageAlt: "T-Tech Solutions Lab website homepage",
    modulesTitle: "Work delivered",
    modules: ["Homepage Redesign", "Mega Menu Design", "Service Pages", "SEO Optimisation", "Content"],
  },
  {
    slug: "sync-fulfilment",
    name: "Sync Fulfilment",
    category: "E-commerce Fulfilment Website",
    description:
      "Website design, pages and SEO optimisation for a Netherlands fulfilment company serving Bol, Amazon and webshops.",
    image: PLACEHOLDER,
    imageAlt: "Sync Fulfilment website homepage",
    modulesTitle: "Work delivered",
    modules: ["Website Design", "Service Pages", "SEO Optimisation", "Content"],
  },
];
