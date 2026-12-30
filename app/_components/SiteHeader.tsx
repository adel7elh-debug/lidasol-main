"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { poles } from "@/app/_data/poles";
import { SERVICE_CATEGORIES, SHOW_REALISATIONS } from "@/app/_lib/site";

const serviceLinks = SERVICE_CATEGORIES.map(({ title, href }) => [title, href] as const);

const aboutLinks = [
  ["À propos de NOVALIDA", "/a-propos"],
  ["Notre méthodologie", "/a-propos/methodologie"],
  ["Adil ELHADDIOUI", "/a-propos/adel-el-haddioui"],
] as const;

type DropdownName = "Services";
type MobileSectionName = "Services" | "À propos";

function ServiceGroups({ mobile, close }: { mobile: boolean; close: () => void }) {
  return poles.map(pole => {
    const items = pole.objectives.map(([, href], index) => (
      <Link key={href} href={href} onClick={close}>{pole.menu[index]}</Link>
    ));
    if (pole.id==="conseil-performance") {
      items.push(<Link key="daf" href="/prestations/daf-externalise" onClick={close}>DAF externalisé</Link>);
    }
    const overview = <Link className="pole-title" href={"/#" + pole.id} onClick={close}>{pole.title}</Link>;
    return mobile ? (
      <details className="pole-mobile" key={pole.id} name="service-poles">
        <summary>{pole.title}</summary>
        {items}
        <Link className="pole-overview" href={"/#" + pole.id} onClick={close}>Voir tout le pôle →</Link>
      </details>
    ) : (
      <div className="pole-column" key={pole.id}>{overview}{items}</div>
    );
  });
}

function MobileNavSection({ id, label, links, isOpen, onToggle, onLinkClick }: {
  id: string;
  label: MobileSectionName;
  links: ReadonlyArray<readonly [string, string]>;
  isOpen: boolean;
  onToggle: () => void;
  onLinkClick: () => void;
}) {
  return (
    <div className="mobile-nav-section">
      <button
        type="button"
        className="mobile-submenu-trigger"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={onToggle}
      >
        <span>{label}</span>
        <span className="mobile-submenu-icon" aria-hidden="true">+</span>
      </button>
      <div className="mobile-submenu" id={id} hidden={!isOpen}>
        {label === "Services" ? (isOpen && <ServiceGroups mobile close={onLinkClick} />) : links.map(([name, href]) => (
          <Link href={href} key={href} onClick={onLinkClick}>{name}</Link>
        ))}
      </div>
    </div>
  );
}

function NavDropdown({ label, links, isOpen, onOpen, onClose, onScheduleClose, onCancelClose, currentPath }: {
  label: DropdownName;
  links: ReadonlyArray<readonly [string, string]>;
  isOpen: boolean;
  onOpen: (name: DropdownName) => void;
  onClose: () => void;
  onScheduleClose: () => void;
  onCancelClose: () => void;
  currentPath: string;
}) {
  return (
    <details
      className={`nav-dropdown ${links.some(([, href]) => currentPath === href || currentPath.startsWith(`${href}/`)) || currentPath.startsWith("/prestations/") || currentPath.startsWith("/services/") || currentPath.startsWith("/conseil-accompagnement") || currentPath.startsWith("/accompagnement-iso") ? "is-active" : ""}`}
      open={isOpen}
      onMouseEnter={() => onOpen(label)}
      onMouseLeave={onScheduleClose}
      onFocusCapture={() => onOpen(label)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) onScheduleClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
    >
      <summary
        aria-controls="desktop-services"
        aria-expanded={isOpen}
        onClick={(event) => {
          event.preventDefault();
          onOpen(label);
        }}
      >
        {label}<span aria-hidden="true">⌄</span>
      </summary>
      <div className="dropdown-panel" id="desktop-services" onMouseEnter={onCancelClose}>
        <ServiceGroups mobile={false} close={onClose} />
      </div>
    </details>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  useEffect(() => {
    const changed = previousPath.current !== pathname;
    previousPath.current = pathname;
    const main = document.querySelector("#main-content main");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!main || reduced.matches || !main.animate) return;
    // The content stays visible even without motion support or while JS loads.
    const entry = changed ? main.animate([{opacity:.78},{opacity:1}],{duration:210,easing:"ease-out"}) : null;
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries=>{
      for(const item of entries){
        if(!item.isIntersecting) continue;
        observer.unobserve(item.target);
        if(reduced.matches || item.boundingClientRect.top<80) continue;
        item.target.animate([{opacity:.65,translate:"0 14px"},{opacity:1,translate:"0 0"}],
          {duration:400,easing:"cubic-bezier(.2,.7,.3,1)"});
      }
    });
    main.querySelectorAll(":scope > section:not(:first-child) > .container, [data-lift], .article-card, .training-card")
      .forEach(el=>observer.observe(el));
    return ()=>{observer.disconnect();entry?.cancel()};
  }, [pathname]);
  const [activeDropdown, setActiveDropdown] = useState<DropdownName | null>(null);
  const [activeMobileSection, setActiveMobileSection] = useState<MobileSectionName | null>(null);
  const closeTimer = useRef<number | null>(null);
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  function cancelClose() {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function openDropdown(name: DropdownName) {
    cancelClose();
    setActiveDropdown(name);
  }

  function closeDropdown() {
    cancelClose();
    setActiveDropdown(null);
  }

  function scheduleClose() {
    cancelClose();
    closeTimer.current = window.setTimeout(() => {
      setActiveDropdown(null);
      closeTimer.current = null;
    }, 150);
  }

  function closeMobileMenu() {
    setActiveMobileSection(null);
    mobileMenuRef.current?.removeAttribute("open");
  }

  function toggleMobileSection(name: MobileSectionName) {
    setActiveMobileSection((current) => current === name ? null : name);
  }

  useEffect(() => () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="NOVALIDA Conseil & Management — Accueil">
          <Image
            className="brand-logo"
            src="/novalida.webp"
            alt="NOVALIDA Conseil & Management"
            width={480}
            height={307}
            priority
          />
        </Link>

        <details
          className="mobile-menu"
          ref={mobileMenuRef}
          onToggle={(event) => {
            if (!event.currentTarget.open) setActiveMobileSection(null);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") closeMobileMenu();
          }}
        >
          <summary aria-label="Ouvrir le menu"><span /> Menu</summary>
          <nav aria-label="Navigation mobile">
            <Link href="/" onClick={closeMobileMenu}>Accueil</Link>
            <Link href="/diagnostic-180" prefetch={false} onClick={closeMobileMenu}>Diagnostic 180° offert</Link>
            <MobileNavSection id="mobile-services" label="Services" links={serviceLinks} isOpen={activeMobileSection === "Services"} onToggle={() => toggleMobileSection("Services")} onLinkClick={closeMobileMenu} />
            {SHOW_REALISATIONS ? <Link href="/realisations" onClick={closeMobileMenu}>Cas pratiques</Link> : null}
            <MobileNavSection id="mobile-about" label="À propos" links={aboutLinks} isOpen={activeMobileSection === "À propos"} onToggle={() => toggleMobileSection("À propos")} onLinkClick={closeMobileMenu} />
            <Link href="/secteurs" onClick={closeMobileMenu}>Secteurs</Link>
            <Link href="/contact" onClick={closeMobileMenu}>Contact</Link>
            <Link href="/blog" onClick={closeMobileMenu}>Blog</Link>
          </nav>
        </details>

        <nav className="desktop-nav" aria-label="Navigation principale">
          <Link className={pathname === "/" ? "is-active" : undefined} href="/">Accueil</Link>
          <NavDropdown label="Services" links={serviceLinks} isOpen={activeDropdown === "Services"} onOpen={openDropdown} onClose={closeDropdown} onScheduleClose={scheduleClose} onCancelClose={cancelClose} currentPath={pathname} />
          {SHOW_REALISATIONS ? <Link className={pathname.startsWith("/realisations") ? "is-active" : undefined} href="/realisations">Cas pratiques</Link> : null}
          <Link className={pathname.startsWith("/secteurs") ? "is-active" : undefined} href="/secteurs">Secteurs</Link>
          <Link className={pathname.startsWith("/a-propos") ? "is-active" : undefined} href="/a-propos">À propos</Link>
          <Link className={pathname.startsWith("/contact") ? "is-active" : undefined} href="/contact">Contact</Link>
          <Link className={pathname.startsWith("/blog") ? "is-active" : undefined} href="/blog">Blog</Link>
        </nav>

        <Link className="button button-gold header-cta" prefetch={false} href="/diagnostic-180">
          Diagnostic 180° offert
        </Link>
      </div>
    </header>
  );
}
