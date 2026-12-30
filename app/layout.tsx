import type { Metadata, Viewport } from "next";
import { SiteHeader } from "@/app/_components/SiteHeader";
import { SiteFooter } from "@/app/_components/SiteFooter";
import { WhatsAppFloatingButton } from "@/app/_components/WhatsAppButton";
import { BackToTop } from "@/app/_components/BackToTop";
import { absoluteUrl, CONTACT_EMAIL, LOCATION, PHONE_LINK, SITE_NAME, SITE_URL } from "@/app/_lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "NOVALIDA Conseil & Management", template: "%s | NOVALIDA" },
  description: "Digitalisation et automatisation, conseil, pilotage et organisation, accompagnement ISO et formations professionnelles au Maroc.",
  icons: { icon: "/nv-icon.png", shortcut: "/nv-icon.png" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: "Digitalisation, conseil, pilotage, ISO et formations pour les TPE et PME au Maroc.",
    url: SITE_URL,
    images: [{ url: absoluteUrl("/novalida-social.jpg"), width: 1200, height: 630, alt: "NOVALIDA Conseil & Management · Marrakech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: "Digitalisation, conseil, pilotage, ISO et formations pour les TPE et PME au Maroc.",
    images: [absoluteUrl("/novalida-social.jpg")],
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#071a3a" };

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": absoluteUrl("/#cabinet"),
  alternateName: "NOVALIDA",
  image: absoluteUrl("/novalida-social.jpg"),
  founder: {"@type":"Person", name:"Adil ELHADDIOUI",url:absoluteUrl("/a-propos/adel-el-haddioui")},
  name: SITE_NAME,
  url: SITE_URL,
  logo: absoluteUrl("/novalida.webp"),
  telephone: PHONE_LINK,
  email: CONTACT_EMAIL,
  address: { "@type": "PostalAddress", streetAddress: "Bureau 13, 2e étage, Atlas Center Premium, 172 avenue Abdelkrim El Khattabi, Guéliz", postalCode: "40000", addressLocality: LOCATION.split(",")[0], addressCountry: "MA" },
  areaServed: { "@type": "Country", name: "Maroc" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <head>
        <meta name="google-site-verification" content="tyiSwrXdlZlNPFicGMwE4gqXnhFMvmeyxJFNvD7lG8c" />
        <meta name="google-site-verification" content="RemzW-nkRxBzfQPoHTwBjGuguxoYTfBEsqLifaqJ3YM" />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Aller au contenu</a>
        <SiteHeader />
        <div id="main-content">
          {children}
        </div>
        <SiteFooter />
        <WhatsAppFloatingButton />
        <BackToTop />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      </body>
    </html>
  );
}
