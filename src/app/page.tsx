import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Contact } from "@/components/Contact";
import { CopyEmail } from "@/components/CopyEmail";
import { ArrowRight } from "@/components/Icon";
import { LogoMark } from "@/components/Logo";
import { Postmark } from "@/components/Postmark";
import { ServiceRows } from "@/components/ServiceRows";
import { WorkCard } from "@/components/WorkCard";
import { bookingProps, brands, contactHref, ctaLabel, profiles, site, stats } from "@/content/site";
import { products } from "@/content/work";
import { markdownPath, pageMetadata } from "@/lib/seo";
import { body, btnPrimary, h1, h2, h2Margin, headP, lede, linkUnderline, marginGrid, marginHead, section, wrap } from "@/lib/ui";

export const metadata: Metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
  absoluteTitle: true,
  markdown: markdownPath("/"),
});

export default function Home() {
  return (
    <>
      {/* Letterhead */}
      <section className="relative pb-14 pt-6 text-center md:pb-20 md:pt-4">
        <div className={wrap}>
          <div className="flex flex-col items-center">
            <LogoMark className="h-9 w-auto text-ink md:h-12" />
            <p className="mt-4 font-serif text-[1.45rem] leading-none md:mt-5 md:text-[1.7rem]">{site.name}</p>
            <p className="mt-2.5 text-[0.9rem] text-ink/75">{site.role}, {site.location}</p>
            <span aria-hidden="true" className="mt-7 block h-px w-44 bg-ink/20" />
          </div>
          <h1 className={`${h1} mx-auto mt-8 max-w-[17ch] md:mt-9`}>Software and AI,<br className="max-sm:hidden" /> built for how your team works.</h1>
          <p className={`${lede} mx-auto mt-6 max-w-[56ch]`}>
            I am a software engineer. I look at how your business runs, show where software and AI save the most time and
            where they do not, then design and build it myself, end to end.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            <a className={btnPrimary} href={contactHref()} {...bookingProps}>
              {ctaLabel()}
              <ArrowRight className="size-4 transition-transform duration-300 ease-soft group-hover/btn:translate-x-0.5" />
            </a>
            <CopyEmail email={site.email} />
          </div>

          <div className="relative mx-auto mt-16 max-w-[1080px] md:mt-20">
            <Postmark className="pointer-events-none absolute -right-1 -top-14 w-[112px] rotate-[-12deg] text-stamp opacity-[0.82] mix-blend-multiply motion-safe:animate-stamp sm:-top-20 sm:w-[150px] md:-top-24 md:w-[190px] lg:-right-8" />
            <ul className="m-0 grid list-none grid-cols-2 border-t border-ink/15 p-0 text-left lg:grid-cols-4">
              {stats.map((s, i) => (
                <li
                  key={s.label}
                  className={`flex flex-col gap-2 py-6 pr-4 lg:py-7 ${i % 2 ? "border-l border-ink/15 pl-5 sm:pl-7" : ""} ${i > 1 ? "border-t border-ink/15 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-7" : ""}`}
                >
                  <strong className="font-serif text-[clamp(2.1rem,3.6vw,3rem)] font-normal leading-none tracking-[-0.025em]">{s.value}</strong>
                  <span className="text-balance text-[0.9rem] leading-snug text-ink/75">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="work" className={section}>
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div className="max-w-[44ch]">
              <h2 className={h2}>Products I build and run.</h2>
              <p className={`${headP} mt-5`}>
                I design, build and run these myself under kahraman.pro. Three are live on the web, and SetupBook and
                Market Hours are also on Google Play. Their iPhone apps and three more mobile apps are in store review.
              </p>
            </div>
            <Link className={`${linkUnderline} text-[0.95rem] font-medium`} href="/work">See all my work.</Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => <WorkCard key={p.slug} p={p} priority={i < 3} compact />)}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section aria-labelledby="brands" className="pb-6">
        <div className={`${wrap} text-center`}>
          <p id="brands" className="text-[0.9rem] text-ink/75">
            Before my own products: software for 15+ retail brands.{" "}
            <Link className={linkUnderline} href="/work/retail-ecommerce">Read about it.</Link>
          </p>
          <ul className="mx-auto mt-5 flex max-w-[1000px] list-none flex-wrap justify-center gap-x-8 gap-y-3 p-0">
            {brands.map((b) => (
              <li key={b} className="whitespace-nowrap font-serif text-[1.15rem] text-ink/70 md:text-[1.3rem]">{b}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section id="services" className={section}>
        <div className={`${wrap} ${marginGrid}`}>
          <div className={marginHead}>
            <h2 className={h2Margin}>What I can build for you.</h2>
            <p className={`${headP} mt-5`}>
              From a plan for AI to the software that runs your business. The stack follows the job.{" "}
              <Link className={linkUnderline} href="/services">See all services.</Link>
            </p>
          </div>
          <ServiceRows />
        </div>
      </section>

      {/* About */}
      <section id="about" className={section}>
        <div className={`${wrap} ${marginGrid}`}>
          <div className={marginHead}>
            <h2 className={h2Margin}>Who you work with.</h2>
            <figure className="m-0 mt-8 max-w-[260px]">
              <Image
                src="/brand/mustafa-kahraman.webp"
                alt="Mustafa Kahraman smiling on a wooden balcony at sunset"
                width={900}
                height={1125}
                sizes="(min-width: 768px) 260px, 220px"
                className="aspect-[4/5] w-full rounded-[6px] object-cover"
              />
              <figcaption className="mt-4 flex flex-col">
                <b className="font-serif text-[1.15rem] font-normal">{site.name}</b>
                <span className="text-[0.875rem] text-ink/75">{site.role}, {site.location}</span>
                <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.875rem]">
                  {profiles.map((p) => (
                    <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className={linkUnderline}>{p.label}</a>
                  ))}
                </span>
              </figcaption>
            </figure>
          </div>
          <div className="md:pt-1">
            <div className={`${body} max-w-[62ch]`}>
              <p className="mb-5">
                I have built software professionally since 2021. At an agency in Istanbul I worked on stores, backend services,
                integrations and platform migrations for 15 retail and corporate brands, with about 3M monthly visits in total.
                Today I build and run my own products under kahraman.pro: SetupBook, flawpin and Market Hours are live on the
                web, and SetupBook and Market Hours are also on Google Play. Their iPhone apps and three more mobile apps are
                in store review.
              </p>
              <p className="mb-0">
                I work alone, so you talk to me directly and I do the work myself. No account managers, no handoffs.
              </p>
            </div>
            <Link className={`${linkUnderline} mt-5 inline-block text-[0.95rem] font-medium`} href="/about">More about me.</Link>
          </div>
        </div>
      </section>

      <Contact showProfiles />
    </>
  );
}
