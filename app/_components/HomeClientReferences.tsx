import Image from "next/image";
import { clientReferences } from "@/app/_components/ClientReferences";
import styles from "@/app/page.module.css";

export function HomeClientReferences() {
  return (
    <div className={`container ${styles.references}`}>
      <div className={styles.referenceIntro}>
        <h2>Ils nous font<br /><span>confiance.</span></h2>
        <p>Des entreprises accompagnées dans leurs projets d’organisation, de digitalisation et de formation.</p>
      </div>
      <ul className={styles.referenceGrid} aria-label="Entreprises accompagnées par NOVALIDA">
        {clientReferences.map(({ name, logo, wide }) => (
          <li key={logo} className={wide ? styles.logoWide : undefined}>
            <Image src={logo} alt="" width={wide ? 190 : 150} height={72} sizes="(max-width: 700px) 140px, 190px" />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
