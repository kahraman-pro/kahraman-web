import type { NextConfig } from "next";

const ALAZ_HOSTS = ["alaz.pro", "www.alaz.pro"];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // One host for every URL, so canonical links, the sitemap and search consoles agree.
      { source: "/:path*", has: [{ type: "host", value: "www.kahraman.pro" }], destination: "https://kahraman.pro/:path*", permanent: true },
      // The old studio domain (alaz.pro, www.alaz.pro) is parked on this site: every URL it had moves here for good,
      // so search engines swap its results for these pages. Case studies keep their page; anything else lands home.
      ...ALAZ_HOSTS.flatMap((value) => {
        const has = [{ type: "host" as const, value }];
        return [
          { source: "/:lang(tr|en)?/case-studies/:slug(setupbook|flawpin|market-hours|prechart|retail-ecommerce)", has, destination: "https://kahraman.pro/work/:slug", statusCode: 301 },
          { source: "/:lang(tr|en)?/case-studies/:slug(passport|passport-ai|passport-id-photo)", has, destination: "https://kahraman.pro/work/passport-ai", statusCode: 301 },
          { source: "/:lang(tr|en)?/case-studies/:slug(english-vocabulary|english-vocabulary-words)", has, destination: "https://kahraman.pro/work/english-vocabulary", statusCode: 301 },
          { source: "/:lang(tr|en)?/case-studies/:rest*", has, destination: "https://kahraman.pro/work", statusCode: 301 },
          { source: "/:lang(tr|en)?/:doc(privacy|terms|delete-account|support)/:app", has, destination: "https://kahraman.pro/:doc/:app", statusCode: 301 },
          { source: "/:lang(tr|en)?/:page(services|about|contact|blog|work|privacy)", has, destination: "https://kahraman.pro/:page", statusCode: 301 },
          { source: "/robots.txt", has, destination: "https://kahraman.pro/robots.txt", statusCode: 301 },
          { source: "/:path*", has, destination: "https://kahraman.pro/", statusCode: 301 },
        ];
      }),
      // Old SetupBook legal URLs (the repo was renamed) keep working.
      { source: "/:doc(privacy|terms|delete-account|support)/setupbook-flutter", destination: "/:doc/setupbook-reactnative", permanent: true },
      // The blog was retired; its one post listed the services.
      { source: "/blog/:path*", destination: "/services", permanent: true },
      // People look for the site's terms at /terms.
      { source: "/terms", destination: "/privacy", permanent: false },
    ];
  },
  async rewrites() {
    // Agents that ask for Markdown get a Markdown twin of the page (see src/lib/markdown.ts).
    const accept = [{ type: "header" as const, key: "accept", value: ".*text/markdown.*" }];
    return {
      beforeFiles: [
        { source: "/", has: accept, destination: "/md" },
        ...["about", "contact", "services", "work", "services/:slug", "work/:slug"].map((p) => ({ source: `/${p}`, has: accept, destination: `/md/${p}` })),
        // Every page also has a plain .md URL: /index.md, /about.md, /work/setupbook.md and so on.
        { source: "/index.md", destination: "/md" },
        { source: "/:page(about|contact|services|work).md", destination: "/md/:page" },
        { source: "/:section(services|work)/:slug.md", destination: "/md/:section/:slug" },
      ],
    };
  },
  async headers() {
    return [
      {
        // Project images never change in place.
        source: "/work/:path*.:ext(webp|png|jpg)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // Points agents at the machine-readable versions of the site.
        source: "/",
        headers: [
          { key: "Vary", value: "Accept" },
          {
            key: "Link",
            value: [
              '</llms.txt>; rel="alternate"; type="text/plain"; title="llms.txt"',
              '</index.md>; rel="alternate"; type="text/markdown"',
              '</sitemap.xml>; rel="sitemap"',
              '</.well-known/mcp/server-card.json>; rel="mcp-server-card"',
            ].join(", "),
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
