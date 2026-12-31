import type { NextConfig } from "next";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "form-action 'self'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "script-src-attr 'none'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
  "media-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Match only the legacy URLs reported by Search Console. A raw colon
      // starts a named parameter, so match the separator literally or encoded.
      { source: "/formation/excel:suffix((?:\\x3a|%3A)6fp69u)", destination: "/formation/excel", permanent: true },
      { source: "/formation/management:suffix((?:\\x3a|%3A)6r8fha)", destination: "/formation/management", permanent: true },
      { source: "/formation/amelioration-continue:suffix((?:\\x3a|%3A)bg60e)", destination: "/formation/amelioration-continue", permanent: true },
      { source: "/formation/axe-intelligence-artificielle:suffix((?:\\x3a|%3A)xa5rd4)", destination: "/formation/axe-intelligence-artificielle", permanent: true },
      { source: "/blog/digitaliser-pme-sans-complexifier-quotidien:suffix((?:\\x3a|%3A)e8irfs)", destination: "/blog/digitaliser-pme-sans-complexifier-quotidien", permanent: true },
      // The ISO 14001 offers were retired. Keep each visitor in the relevant catalogue.
      { source: "/formation/iso-14001", destination: "/formation/axe-iso-qse", permanent: true },
      { source: "/accompagnement-iso/iso-14001", destination: "/accompagnement-iso", permanent: true },
      {source:"/tarifs",destination:"/contact?devis=projet",permanent:true},
      {source:"/catalogue-novalida.pdf",destination:"/contact?devis=projet",permanent:true},
      { source: "/conseil-accompagnement/diagnostic-entreprise", destination: "/gestion-organisation/diagnostic-organisationnel-iso", permanent: true },
      { source: "/conseil-accompagnement/optimisation-performance", destination: "/gestion-organisation/tableaux-de-bord-kpi", permanent: true },
      { source: "/conseil-accompagnement/accompagnement-managerial", destination: "/gestion-organisation/processus-responsabilites", permanent: true },
      { source: "/digitalisation/digitalisation-processus", destination: "/digitalisation/automatisation-integration-erp", permanent: true },
      { source: "/digitalisation/tableaux-de-bord", destination: "/digitalisation/tableaux-de-bord-automatises", permanent: true },
      { source: "/digitalisation/outils-gestion", destination: "/digitalisation/outils-gestion-management", permanent: true },
      { source: "/gestion-organisation/organisation-processus", destination: "/gestion-organisation/processus-responsabilites", permanent: true },
      { source: "/gestion-organisation/procedures-documentation", destination: "/gestion-organisation/documentation-conformite", permanent: true },
      { source: "/gestion-organisation/pilotage-performance", destination: "/gestion-organisation/tableaux-de-bord-kpi", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      // Cache only the public homepage document, never the form or API.
      {
        source: "/",
        missing: [{ type: "header", key: "rsc" }],
        headers: [{ key: "Vercel-CDN-Cache-Control", value: "public, s-maxage=600, stale-while-revalidate=60" }],
      },
    ];
  },
};

export default nextConfig;
