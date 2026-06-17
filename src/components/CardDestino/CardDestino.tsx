// ─────────────────────────────────────────────────────────────
// components/CardDestino/CardDestino.tsx
// Exibe nome e imagem do destino na listagem
// ─────────────────────────────────────────────────────────────
import Link from "next/link";
import Image from "next/image";
import type { Destino } from "@/data/destinos";
import styles from "./CardDestino.module.css";

interface CardDestinoProps {
  destino: Destino;
}

export default function CardDestino({ destino }: CardDestinoProps) {
  return (
    <Link href={`/destinos/${destino.id}`} className={styles.card}>

      {/* Imagem com overlay */}
      <div className={styles.imagemWrap}>
        <Image
          src={destino.imagem}
          alt={`Foto de ${destino.nome}`}
          fill
          className={styles.imagem}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className={styles.overlay} aria-hidden="true" />
        <span className={styles.badge}>{destino.continente}</span>
        <span className={styles.pais}>{destino.pais}</span>
      </div>

      {/* Corpo */}
      <div className={styles.corpo}>
        <h3 className={styles.nome}>{destino.nome}</h3>
        <p className={styles.descricao}>{destino.descricao}</p>

        <div className={styles.rodape}>
          <span className={styles.verMais}>
            Explorar destino →
          </span>
          <span className={styles.melhorEpoca} title="Melhor época para visitar">
            🗓 {destino.melhorEpoca.split("/")[0].trim()}
          </span>
        </div>
      </div>

    </Link>
  );
}
