import Image from "next/image";
import { clientReferences } from "@/app/_components/ClientReferences";
import styles from "@/app/page.module.css";

export function HomeClientReferences() {
  return (
    <div className={`container ${styles.references}`}>
      <p>Ils nous font<br /><strong>confiance</strong></p>
      <ul className={styles.referenceGrid} aria-label="Entreprises accompagnées par LIDA">
        {clientReferences.map(({ name, logo, wide }) => (
          <li key={logo} className={wide ? styles.logoWide : undefined}>
            <Image src={logo} alt={name} width={wide ? 190 : 150} height={72} sizes="(max-width: 700px) 140px, 190px" />
          </li>
        ))}
      </ul>
    </div>
  );
}
