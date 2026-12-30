import { pageMetadata } from "@/app/_lib/metadata";
import type { Metadata } from "next";
import { ArticleCard } from "@/app/_components/ArticleCard";
import { Directory } from "./Directory";
import { CTASection } from "@/app/_components/CTASection";
import { blogPosts } from "@/app/_data/blog";
import { absoluteUrl, whatsappMessages } from "@/app/_lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Blog de gestion pour les PME au Maroc",
  description: "Six guides sectoriels avec simulateurs pour les PME marocaines et des conseils sur le pilotage, le numérique et la qualité.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Le journal des PME au Maroc | NOVALIDA",
    description: "Des guides sectoriels et des calculs interactifs pour les dirigeants de PME au Maroc.",
    url: "/blog",
    images: [{ url: "/novalida-social.jpg", width: 1200, height: 630, alt: "NOVALIDA Conseil & Management" }],
  },
});

export default function BlogPage() {
  const articles = blogPosts.map(post=>({
    slug: post.slug, sector: !!post.sector,
    keywords: [post.title, post.category, post.excerpt, post.sector, post.slug, ...post.sections.map(s=>s.title)].join(" "),
  }));
  const schema = {
    "@context": "https://schema.org", "@type": "Blog", name: "Le journal des PME au Maroc",
    url: absoluteUrl("/blog"), inLanguage: "fr-MA",
    blogPost: blogPosts.map(post=>({"@type":"BlogPosting", headline: post.title, url: absoluteUrl("/blog/" + post.slug), datePublished: post.publishedAt })),
  };
  return (
    <main className="journal">
      <header className="blog-hero">
        <div className="container">
          <p className="eyebrow"><span/> NOVALIDA · Blog</p>
          <h1>Le journal des PME au Maroc</h1>
          <p>Six secteurs, six cas pratiques. Testez vos chiffres dans chaque guide et retrouvez nos méthodes de gestion.</p>
        </div>
      </header>
      <section data-interactive-board="" className="blog-index-section" aria-label="Publications">
        <div className="container">
          <h2 className="sr-only">Articles et guides de gestion</h2>
          <Directory items={articles}>
            {blogPosts.map((post,i)=><ArticleCard key={post.slug} post={post} featured={i===0} />)}
          </Directory>
          <a className="text-link text-link-blue" href="#articles">Revenir aux filtres ↑</a>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}/>
      <CTASection title="Quel sujet souhaitez-vous approfondir ?" text="Décrivez votre activité et la décision que vous préparez. NOVALIDA vous aide à choisir les indicateurs à suivre." primaryLabel="Demander un diagnostic" primaryHref="/contact#diagnostic-form" whatsappMessage={whatsappMessages.diagnostic} />
    </main>
  );
}
