// app/page.tsx — Página inicial (/)
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CardDestino from "@/components/CardDestino/CardDestino";
import { destinos } from "@/data/destinos";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Horizonte — Inspire-se a Viajar",
};

export default function HomePage() {
  const preview = destinos.slice(0, 3);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <Image
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=85"
          alt="Paisagem de viagem"
          fill
          priority
          className={styles.heroImagem}
          sizes="100vw"
        />
        <div className={styles.heroOverlay} aria-hidden="true" />

        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>Descubra o mundo</span>
          <h1 className={styles.heroTitulo}>
            Cada viagem é uma <em className={styles.heroTituloItalico}>história</em> nova
          </h1>
          <p className={styles.heroSub}>
            Explore destinos extraordinários, culturas únicas e paisagens que ficam para sempre na memória.
            Sua próxima aventura começa aqui.
          </p>
          <div className={styles.heroActions}>
            <Link href="/destinos" className={styles.btnPrimario}>
              Ver destinos →
            </Link>
            <Link href="#sobre" className={styles.btnSecundario}>
              Sobre o portal
            </Link>
          </div>
        </div>
      </section>

      {/* ── Sobre ────────────────────────────────────────────── */}
      <section className={styles.sobre} id="sobre">
        <div className={styles.sobreTexto}>
          <p className={styles.eyebrow}>Sobre o Horizonte</p>
          <h2 className={styles.sobreTitulo}>Mais do que roteiros — curadoria de experiências</h2>
          <p className={styles.sobreDesc}>
            O Horizonte nasceu da paixão por viagens autênticas. Selecionamos destinos com cuidado,
            privilegiando cultura, natureza e experiências que transformam. Aqui você encontra
            informações aprofundadas para planejar com consciência.
          </p>
          <div className={styles.sobreStats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>6+</span>
              <span className={styles.statLabel}>Destinos curados</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>5</span>
              <span className={styles.statLabel}>Continentes</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNum}>∞</span>
              <span className={styles.statLabel}>Memórias possíveis</span>
            </div>
          </div>
        </div>

        <div className={styles.sobreImagemWrap}>
          <Image
            src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80"
            alt="Viajante observando paisagem"
            fill
            className={styles.sobreImagem}
            sizes="(max-width: 900px) 90vw, 45vw"
          />
        </div>
      </section>

      {/* ── Preview de destinos ───────────────────────────────── */}
      <section className={styles.destinosPreview}>
        <div className={styles.destinosPreviewInner}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.eyebrow}>Destaques</p>
              <h2 className={styles.sectionTitulo}>Destinos em foco</h2>
            </div>
            <Link href="/destinos" className={styles.linkVerTodos}>
              Ver todos os destinos →
            </Link>
          </div>

          {/* Renderiza com .map() usando o componente CardDestino */}
          <div className={styles.previewGrid}>
            {preview.map((destino) => (
              <CardDestino key={destino.id} destino={destino} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
