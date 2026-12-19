import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact } from "@/components/Contact";
import { ProjectMedia } from "@/components/Lightbox";
import { StoreButtons } from "@/components/StoreButtons";
import { APP_LEGAL_DOCS, findAppByProject, type LegalDoc } from "@/content/app-legal";
import { site } from "@/content/site";
import { STORE_LINKS } from "@/content/stores";
import { getProject, projectImages, projects } from "@/content/work";
import { jsonLd, markdownPath, pageMetadata } from "@/lib/seo";
import { ArrowRight, ArrowUpRight } from "@/components/Icon";
import { body, btnPrimary, crumbs, h1Page, h2Small, lede, pageHero, section, wrap } from "@/lib/ui";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const share = p.ogImage ?? p.cover;
  const path = `/work/${p.slug}`;
  return pageMetadata({
    title: `${p.name}: ${p.kind}`,
    description: p.metaDescription,
    path,
    type: "article",
    markdown: markdownPath(path),
    image: share ? { url: share.src, width: share.width, height: share.height, alt: share.alt } : undefined,
  });
}

export default async function ProjectPage({ params }: Params) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];
  const stores = STORE_LINKS[p.slug];
  const legalApp = findAppByProject(p.slug);
  const url = `${site.url}/work/${p.slug}`;
  const images = projectImages(p).map((img) => ({
    "@type": "ImageObject",
    contentUrl: `${site.url}${img.src}`,
    url: `${site.url}${img.src}`,
    width: img.width,
    height: img.height,
    caption: img.alt,
    creator: { "@id": `${site.url}/#person` },
    creditText: site.name,
    copyrightNotice: `© ${site.name}`,
  }));
  // The product itself, credited to the person and to kahraman.pro.
  const appLd = p.app
    ? {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: p.name,
        description: p.summary,
        applicationCategory: p.app.category,
        operatingSystem: p.app.os.join(", "),
        ...(p.link ? { url: p.link.href, sameAs: [p.link.href, url] } : { url }),
        image: images,
        author: { "@id": `${site.url}/#person` },
        creator: { "@id": `${site.url}/#person` },
        publisher: { "@id": `${site.url}/#organization` },
      }
    : undefined;
  const caseLd = {
    "@type": "CreativeWork",
    "@id": `${url}#case-study`,
    name: `${p.name}, ${p.kind}`,
    headline: `${p.name}, ${p.kind}`,
    description: p.metaDescription,
    url,
    inLanguage: "en",
    ...(images.length ? { image: images } : {}),
    author: { "@id": `${site.url}/#person` },
    publisher: { "@id": `${site.url}/#organization` },
    ...(appLd ? { about: { "@id": `${url}#app` } } : {}),
  };
  const faqLd = {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumbLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "My work", item: `${site.url}/work` },
      { "@type": "ListItem", position: 3, name: p.name, item: url },
    ],
  };
  const graph = { "@context": "https://schema.org", "@graph": [caseLd, ...(appLd ? [appLd] : []), faqLd, breadcrumbLd] };
  const story = [
    { title: "The problem.", text: p.challenge },
    { title: "What I built.", text: p.approach },
    { title: "The result.", text: p.outcome },
  ];

  return (
    <>
      <section className={pageHero}>
        <div className={wrap}>
          <div className={crumbs}>
            <Link className="cursor-pointer" href="/">Home</Link><span aria-hidden="true" className="text-ink/30">/</span><Link className="cursor-pointer" href="/work">My work</Link>
          </div>
          <h1 className={h1Page}>{p.name}</h1>
          <p className={`${lede} mt-6 max-w-[62ch]`}>{p.summary}</p>
          {p.credit && (
            <p className="mt-4 max-w-[62ch] text-[0.95rem] text-ink/75">
              {p.credit.split("kahraman.pro").map((part, k, arr) => (
                <span key={k}>
                  {part}
                  {k < arr.length - 1 && <Link className="font-medium text-ink underline decoration-ink/30 underline-offset-[0.22em] hover:decoration-ink" href="/">kahraman.pro</Link>}
                </span>
              ))}
            </p>
          )}
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.markers.map((m) => (
              <li key={m} className="rounded-md border border-ink/20 px-2.5 py-1 text-[0.75rem] font-medium tracking-[0.03em] text-ink">{m}</li>
            ))}
          </ul>
          {(p.link || stores) && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {p.link && (
                <a className={btnPrimary} href={p.link.href} target="_blank" rel="noopener noreferrer">Visit {p.link.label}<ArrowUpRight className="size-4 transition-transform duration-300 ease-soft group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" /></a>
              )}
              {stores && <StoreButtons links={stores} appName={p.name} />}
            </div>
          )}
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-ink/15 py-7 lg:grid-cols-5">
            {p.facts.map((f) => (
              <div key={f.label}>
                <dt className="mb-1 text-[0.85rem] text-ink/75">{f.label}</dt>
                <dd className="m-0 font-serif text-[1.1rem] leading-[1.35]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {p.cover && (
        <div className={wrap}>
          <ProjectMedia cover={p.cover} groups={p.gallery} showGallery={false} />
        </div>
      )}

      <section className={section}>
        <div className={wrap}>
          {story.map((s, idx) => (
            <div key={s.title} className={`grid gap-4 border-b border-ink/15 py-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] md:gap-12 md:py-14 lg:gap-20 ${idx === 0 ? "border-t" : ""}`}>
              <h2 className={h2Small}>{s.title}</h2>
              <p className={`${body} m-0 max-w-[68ch]`}>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {p.gallery.length > 0 && (
        <section className="pb-16 md:pb-24">
          <div className={wrap}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className={h2Small}>Screens.</h2>
              <span className="text-[0.875rem] text-ink/75">Tap any screen to open it full size.</span>
            </div>
            <ProjectMedia cover={p.cover} groups={p.gallery} showGallery hideCover />
          </div>
        </section>
      )}

      {p.faq.length > 0 && (
        <section aria-labelledby="faq" className="pb-16 md:pb-24">
          <div className={wrap}>
            <h2 id="faq" className={h2Small}>Questions.</h2>
            <dl className="mt-6 border-t border-ink/15">
              {p.faq.map((f) => (
                <div key={f.q} className="grid gap-2 border-b border-ink/15 py-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] md:gap-12 lg:gap-20">
                  <dt className="font-serif text-[1.15rem] leading-[1.35]">{f.q}</dt>
                  <dd className={`${body} m-0 max-w-[68ch]`}>{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {legalApp && (
        <div className={wrap}>
          <nav
            aria-label={`${p.name} legal documents`}
            className="flex flex-col gap-3 border-t border-ink/15 py-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="text-[0.875rem] text-ink/75">{p.name} app documents</span>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {(Object.keys(APP_LEGAL_DOCS) as LegalDoc[]).map((doc) => (
                <li key={doc}>
                  <Link
                    href={`/${doc}/${legalApp.repo}`}
                    className="group inline-flex cursor-pointer items-center gap-1.5 text-[0.95rem] underline decoration-ink/25 underline-offset-[0.22em] transition-[text-decoration-color] hover:decoration-ink"
                  >
                    {APP_LEGAL_DOCS[doc].title}
                    <ArrowRight className="size-3.5 transition-transform duration-300 ease-soft group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}

      <div className={wrap}>
        <Link href={`/work/${next.slug}`} className="group mt-6 flex cursor-pointer items-center justify-between gap-4 rounded-[8px] border border-ink/15 p-6 transition-colors duration-300 ease-soft hover:border-ink/40 hover:bg-wash focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-stamp sm:p-8">
          <div>
            <span className="text-[0.875rem] text-ink/75">Next project</span>
            <strong className="mt-1 block font-serif text-[clamp(1.5rem,3vw,2.3rem)] font-normal tracking-[-0.02em]">{next.name}</strong>
          </div>
          <span aria-hidden="true" className="flex size-12 flex-none items-center justify-center rounded-full bg-ink text-paper transition-colors duration-300 ease-soft group-hover:bg-ink-deep"><ArrowRight className="size-5 transition-transform duration-300 ease-soft group-hover:translate-x-0.5" /></span>
        </Link>
      </div>

      <Contact title="Want something like this for your team?" subject={`About ${p.name}`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(graph)} />
    </>
  );
}
