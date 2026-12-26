import { brands, profiles, site, stats, steps } from "@/content/site";
import { getService, services } from "@/content/services";
import { STORE_LINKS } from "@/content/stores";
import { getProject, products, projectImages, projects, type Project } from "@/content/work";

// Markdown twins of the main pages. They are served at <page>.md (for example /work/setupbook.md),
// at /index.md for the home page, and to any agent that asks for Accept: text/markdown.
// /llms.txt lists them and /llms-full.txt joins them into one file.

const url = (path: string) => `${site.url}${path === "/" ? "" : path}`;
const md = (path: string) => `${site.url}${path === "/" ? "/index" : path}.md`;

const contact = () =>
  [
    `- Email: ${site.email}`,
    site.bookingUrl ? `- Book a free 30 minute call: ${site.bookingUrl}` : "",
    `- Based in ${site.location} (${site.timezone}). Replies within one working day.`,
    ...profiles.map((p) => `- ${p.label}: ${p.href}`),
  ]
    .filter(Boolean)
    .join("\n");

const status = (p: Project) => p.facts.find((f) => f.label === "Status")?.value;

const home = () => `# ${site.name}, ${site.role}

> ${site.description}

Website: ${site.url}. I work alone with small and medium teams, so you talk to me directly and I do the work myself. No account managers, no handoffs.

## Numbers from past work
${stats.map((s) => `- ${s.value}: ${s.label}`).join("\n")}

## Products I build and run
${products.map((p) => `- [${p.name}](${md(`/work/${p.slug}`)}): ${p.summary}${status(p) ? ` Status: ${status(p)}.` : ""}`).join("\n")}

## Earlier work
- [Software for retail brands](${md("/work/retail-ecommerce")}): 15 brands, including ${brands.slice(0, 5).join(", ")}.

## Services
${services.map((s) => `- [${s.title.replace(/\.$/, "")}](${md(`/services/${s.slug}`)}): ${s.short}`).join("\n")}

## How we work together
${steps.map((s, i) => `${i + 1}. **${s.title}.** ${s.text}`).join("\n")}

## Contact
${contact()}
`;

const about = () => `# About ${site.name}

${site.role} in ${site.location}. Website: ${site.url}

I have built software professionally since 2021. At an agency in Istanbul I worked on stores, backend services, integrations and platform migrations for 15 retail and corporate brands (about 3M monthly visits). Today I build and run my own products under kahraman.pro: SetupBook (https://setupbook.io), flawpin (https://flawpin.com) and Market Hours (https://markethours.live) are live on the web, and SetupBook and Market Hours are also on Google Play. Their iPhone apps and three more mobile apps (PreChart, Passport AI and English Vocabulary) are in store review.

I am not tied to one language or framework. I pick the tools that fit the job, use AI every day to build faster, and check and test everything myself.

Tools I use: Python, FastAPI, Node.js, TypeScript, C#, REST APIs, webhooks, Claude, Claude Code, OpenAI, Gemini, LangChain, LangGraph, MCP, vector databases, Next.js, React, React Native, Flutter, Google Cloud and Firebase.

## How we work together
${steps.map((s, i) => `${i + 1}. **${s.title}.** ${s.text}`).join("\n")}

## Contact
${contact()}
`;

const contactPage = () => `# Contact ${site.name}

Send a short message with your project, your tools and your goal. I will tell you what I can do, how long it takes and what it may cost.

${contact()}
`;

const servicesIndex = () => `# Services by ${site.name}

${services.map((s) => `## [${s.title.replace(/\.$/, "")}](${md(`/services/${s.slug}`)})\n${s.short}`).join("\n\n")}

## Contact
${contact()}
`;

const service = (slug: string) => {
  const s = getService(slug);
  if (!s) return;
  return `# ${s.title.replace(/\.$/, "")}

Page: ${url(`/services/${s.slug}`)}

${s.intro}

## ${s.painsTitle}
${s.pains.map((p) => `- **${p.title}** ${p.text}`).join("\n")}

## What I build
${s.builds.map((p) => `- **${p.title}** ${p.text}`).join("\n")}

## Contact
${contact()}
`;
};

const workIndex = () => `# Work by ${site.name}

${projects
  .map((p) => {
    const img = p.cover ? `\n\n![${p.cover.alt}](${url(p.cover.src)})` : "";
    return `## [${p.name}](${md(`/work/${p.slug}`)})\n${p.kind}, ${p.year}. ${p.summary}${p.credit ? ` ${p.credit}` : ""}${img}`;
  })
  .join("\n\n")}
`;

const project = (slug: string) => {
  const p = getProject(slug);
  if (!p) return;
  const images = projectImages(p);
  return `# ${p.name}: ${p.kind}

Page: ${url(`/work/${p.slug}`)}${p.link ? `\nWebsite: ${p.link.href}` : ""}${STORE_LINKS[p.slug]?.googlePlay ? `\nGoogle Play: ${STORE_LINKS[p.slug].googlePlay}` : ""}

${p.summary}${p.credit ? `\n\n${p.credit}` : ""}

${p.facts.map((f) => `- **${f.label}:** ${f.value}`).join("\n")}

## The problem
${p.challenge}

## What I built
${p.approach}

## The result
${p.outcome}
${
  p.faq.length
    ? `
## Questions
${p.faq.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`
    : ""
}${
  images.length
    ? `
## Images
${images.map((img) => `![${img.alt}](${url(img.src)})`).join("\n\n")}
`
    : ""
}
## Contact
${contact()}
`;
};

export function markdownFor(path: string[] = []): string | undefined {
  const [a, b] = path;
  if (!a || (path.length === 1 && a === "index")) return home();
  if (path.length === 1) {
    if (a === "about") return about();
    if (a === "contact") return contactPage();
    if (a === "services") return servicesIndex();
    if (a === "work") return workIndex();
  }
  if (path.length === 2 && a === "services") return service(b);
  if (path.length === 2 && a === "work") return project(b);
}

/** Every Markdown page, in reading order: used by the static build, /llms.txt and /llms-full.txt. */
export const markdownPages = (): { path: string[]; title: string }[] => [
  { path: [], title: "Home" },
  { path: ["about"], title: "About" },
  { path: ["work"], title: "Work" },
  ...projects.map((p) => ({ path: ["work", p.slug], title: p.name })),
  { path: ["services"], title: "Services" },
  ...services.map((s) => ({ path: ["services", s.slug], title: s.title.replace(/\.$/, "") })),
  { path: ["contact"], title: "Contact" },
];

export function llmsTxt(): string {
  return `# ${site.name}

> ${site.role} in ${site.location} (${site.timezone}). Website: ${site.url}. I work alone with small and medium teams: I find where software and AI save the most time, then design and build it end to end. I also build and run my own products: SetupBook, flawpin, Market Hours, PreChart, Passport AI and English Vocabulary. Contact: ${site.email}

Every page below is plain Markdown. The full site in one file: ${site.url}/llms-full.txt

## Pages
- [Home](${md("/")}): who I am, my products, services and how to reach me.
- [About](${md("/about")}): background, tools and how we work together.
- [Contact](${md("/contact")}): email, location and reply time.

## Products made by kahraman.pro
${products.map((p) => `- [${p.name}](${md(`/work/${p.slug}`)}): ${p.metaDescription}`).join("\n")}

## Earlier work
- [Software for retail brands](${md("/work/retail-ecommerce")}): ${getProject("retail-ecommerce")?.metaDescription ?? ""}
- [All work](${md("/work")})

## Services
${services.map((s) => `- [${s.title.replace(/\.$/, "")}](${md(`/services/${s.slug}`)}): ${s.short}`).join("\n")}

## Optional
${profiles.map((p) => `- [${p.label}](${p.href})`).join("\n")}
- [Sitemap](${site.url}/sitemap.xml)
`;
}

export function llmsFullTxt(): string {
  return markdownPages()
    .map(({ path }) => markdownFor(path))
    .filter(Boolean)
    .join("\n\n---\n\n");
}
