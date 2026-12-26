import Link from "next/link";
import { LogoMark } from "./Logo";
import { profiles, site } from "@/content/site";

// The back of the envelope: outside the letter sheet, on the grey ground, with İzmir along the bottom.
// The skyline (store-assets/footer-skyline) spans the page. Phones get a taller crop from the Atatürk Mask to the
// clock tower. From lg up it slides under the text, so the tower stands in the gap between the name and the links.
export function Footer() {
  const link = "cursor-pointer transition-colors hover:text-ink";
  return (
    <footer className="pt-14 text-[0.9rem] text-ink/75">
      <div className="relative z-10 mx-auto flex w-full max-w-[1296px] flex-col gap-10 px-5 sm:px-12 md:flex-row md:items-start md:justify-between lg:px-20">
        <div className="flex items-start gap-4">
          <LogoMark className="mt-1 h-[20px] w-auto text-ink" />
          <div>
            <b className="block font-serif text-[1.1rem] font-normal text-ink">{site.name}</b>
            <span>{site.role}, {site.location}</span>
            <a href={`mailto:${site.email}`} className={`mt-1 block w-fit ${link} text-ink underline decoration-ink/30 underline-offset-[0.22em] hover:decoration-ink`}>{site.email}</a>
          </div>
        </div>
        <nav aria-label="Footer" className="grid shrink-0 grid-cols-2 gap-x-12 gap-y-2.5 sm:grid-cols-3">
          {profiles.map((p) => (
            <a key={p.label} className={link} href={p.href} target="_blank" rel="noopener noreferrer">{p.label}</a>
          ))}
          <Link className={link} href="/services">Services</Link>
          <Link className={link} href="/work">My work</Link>
          <Link className={link} href="/about">About</Link>
          <Link className={link} href="/contact">Contact</Link>
          <Link className={link} href="/privacy">Privacy</Link>
        </nav>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/izmir-skyline.svg"
        alt=""
        width={2400}
        height={570}
        loading="lazy"
        decoding="async"
        className="pointer-events-none mt-10 block h-[min(62vw,16rem)] w-full select-none object-cover object-[37%_100%] md:h-[23.75vw] lg:-mt-[5vw]"
      />
      <div className="-mt-px bg-ink text-paper/80">
        <p className="mx-auto w-full max-w-[1296px] px-5 pb-8 pt-3 text-[0.8125rem] sm:px-12 lg:px-20">&copy; {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
