import { Audience } from "./Audience";
import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, LOCATION, PHONE_DISPLAY, PHONE_LINK, SERVICE_CATEGORIES } from "@/app/_lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div>
          <Link className="brand footer-brand" href="/" aria-label="NOVALIDA Conseil & Management — Accueil">
            <Image
              className="brand-logo footer-brand-logo"
              src="/novalida-or.webp"
              alt="NOVALIDA Conseil & Management"
              width={480}
              height={307}
            />
          </Link>
          <p>Engagés à vos côtés, jusqu’au bout.</p>
        </div>
        <div><strong>Nos pôles</strong><Link href="/secteurs">Secteurs</Link>{SERVICE_CATEGORIES.map(({ title, href }) => <Link key={href} href={href}>{title}</Link>)}<Link href="/iso">Certification ISO</Link></div>
        <div><strong>Formations</strong><Link href="/formation/axe-gestion-administrative-comptable">Gestion administrative & comptable</Link><Link href="/formation/axe-intelligence-artificielle">IA appliquée à l’entreprise</Link><Link href="/formation/axe-iso-qse">ISO & QSE</Link><Link href="/formation/axe-excel-analyse-donnees">Excel & analyse des données</Link></div>
        <div><strong>Contact</strong><a href={`tel:${PHONE_LINK}`}>{PHONE_DISPLAY}</a><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><span>Bureau 13, 2ᵉ étage, Atlas Center Premium<br />172 avenue Abdelkrim El Khattabi, Guéliz<br />40000 {LOCATION}</span><Link href="/contact">Nous écrire</Link></div>
      </div>
      <div className="container footer-bottom"><small>© 2026 NOVALIDA Conseil & Management</small><div><Audience/><Link href="/blog">Blog & actualités</Link><Link href="/contact">Contact</Link></div></div>
    </footer>
  );
}
