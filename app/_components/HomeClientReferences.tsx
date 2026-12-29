import Image from "next/image";
import { clientReferences } from "./ClientReferences";
import styles from "../page.module.css";

export function HomeClientReferences() {
  const logos = clientReferences.map(({name,logo})=><li key={logo}>
    <Image src={logo.endsWith(".svg") ? logo : logo.replace("/references/","/references/mini/").replace(/\.[^.]+$/, ".webp")}
      alt={name} width={144} height={62} unoptimized />
  </li>);
  return <section aria-labelledby="references-title" className={styles.trust}>
    <div className="container">
      <h2 id="references-title">Ils nous font confiance</h2>
      <ul>{logos.slice(0,6)}</ul>
      <details><summary><span>Voir les autres références</span><span>Réduire la liste</span></summary>
        <ul>{logos.slice(6)}</ul>
      </details>
    </div>
  </section>;
}
