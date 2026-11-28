"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { clientReferences } from "@/app/_components/ClientReferences";
import styles from "@/app/page.module.css";

export function ClientLogoCarousel() {
  const [paused, setPaused] = useState(false);
  const actionLabel = paused
    ? "Reprendre le défilement des logos"
    : "Mettre le défilement des logos en pause";

  return (
    <div className={`container ${styles.references}`}>
      <p>Ils nous font<br /><strong>confiance</strong></p>
      <div className={styles.logoCarousel}>
        <div className={styles.logoViewport} tabIndex={0} role="region" aria-label="Références clients LIDA">
          <div id="client-logo-track" className={styles.logoTrack} data-paused={paused}>
            {[false, true].map(duplicate => (
              <ul key={String(duplicate)} className={styles.logoGroup} aria-hidden={duplicate || undefined} aria-label={duplicate ? undefined : "Entreprises accompagnées par LIDA"}>
                {clientReferences.map(({ name, logo, wide }) => (
                  <li key={logo} className={wide ? styles.logoWide : undefined}>
                    <Image src={logo} alt={duplicate ? "" : name} width={wide ? 190 : 150} height={72} loading="eager" sizes={wide ? "190px" : "150px"} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <button className={styles.logoToggle} type="button" onClick={() => setPaused(value => !value)} aria-label={actionLabel} title={actionLabel} aria-controls="client-logo-track">
          {paused ? <Play aria-hidden="true" size={17} /> : <Pause aria-hidden="true" size={17} />}
        </button>
      </div>
    </div>
  );
}
