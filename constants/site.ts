export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const PERSON = {
  name: "Yagnik Domadiya",
  role: "Machine Learning Engineer",
  location: "Gujarat, India",
  email: "yagnikdomadiya007@gmail.com",
  phone: "+91 93275 49601",
  phoneHref: "tel:+919327549601",
  github: "https://github.com/yagnik2408",
  linkedin: "https://www.linkedin.com/in/yagnikdomadiya/",
  resume: "/Yagnik-Domadiya-Resume.pdf",
} as const;

export const SITE_TITLE = `${PERSON.name} | ${PERSON.role}`;
export const SITE_DESCRIPTION =
  "Machine learning engineer building retrieval systems, agentic workflows and optimization tools. Case studies with the evidence behind every claim.";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
