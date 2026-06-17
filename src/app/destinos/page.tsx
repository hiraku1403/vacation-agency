// app/destinos/page.tsx — Página /destinos
import type { Metadata } from "next";
import CardDestino from "@/components/CardDestino/CardDestino";
import { destinos } from "@/data/destinos";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Destinos Turísticos",
  description: "Explore nossa curadoria de destinos turísticos ao redor do mundo.",
};

export default function DestinosPage() {
  return (
    <>
      {/* Banner do topo */}
      <div className={styles.heroBanner}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Curadoria de destinos</p>
          <h1 className={styles.titulo}>Destinos Turísticos</h1>
          <p className={styles.subtitulo}>
            Uma seleção cuidadosa dos lugares mais fascinantes do planeta —
            de templos ancestrais a costas vulcânicas.
          </p>
        </div>
      </div>

      {/* Listagem */}
      <div className={styles.conteudo}>
        {/* Grid com .map() usando CardDestino */}
        <div className={styles.grid}>
          {destinos.map((destino) => (
            <CardDestino key={destino.id} destino={destino} />
          ))}
        </div>

        <p className={styles.contagem}>
          {destinos.length} destinos disponíveis
        </p>
      </div>
    </>
  );
}
