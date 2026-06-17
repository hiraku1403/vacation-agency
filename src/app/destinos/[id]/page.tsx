// app/destinos/[id]/page.tsx — Rota dinâmica: detalhe do destino
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import CardDestino from "@/components/CardDestino/CardDestino";
import { destinos, getDestinoById } from "@/data/destinos";
import styles from "./page.module.css";

// Gera os parâmetros estáticos para todas as rotas dinâmicas
export function generateStaticParams() {
  return destinos.map((d) => ({ id: d.id }));
}

// Metadata dinâmica por destino
export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params;
  const destino = getDestinoById(id);
  if (!destino) return { title: "Destino não encontrado" };
  return {
    title: `${destino.nome} — ${destino.pais}`,
    description: destino.descricao,
  };
}

export default async function DetalheDestinoPage(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const destino = getDestinoById(id);

  // Retorna 404 se destino não existir
  if (!destino) notFound();

  // Sugere outros destinos (exclui o atual)
  const outros = destinos.filter((d) => d.id !== destino.id).slice(0, 3);

  return (
    <>
      {/* ── Hero com imagem do destino ─────────────────────── */}
      <section className={styles.hero}>
        <Image
          src={destino.imagemHero}
          alt={`Foto de ${destino.nome}`}
          fill
          priority
          className={styles.heroImagem}
          sizes="100vw"
        />
        <div className={styles.heroOverlay} aria-hidden="true" />

        <div className={styles.heroContent}>
          {/* Breadcrumb com next/link */}
          <nav className={styles.breadcrumb} aria-label="Navegação estrutural">
            <Link href="/">Início</Link>
            <span className={styles.breadcrumbSep}>›</span>
            <Link href="/destinos">Destinos</Link>
            <span className={styles.breadcrumbSep}>›</span>
            <span>{destino.nome}</span>
          </nav>

          <span className={styles.continenteBadge}>{destino.continente}</span>
          <h1 className={styles.heroTitulo}>{destino.nome}</h1>
          <p className={styles.heroPais}>{destino.pais}</p>
        </div>
      </section>

      {/* ── Conteúdo principal ────────────────────────────── */}
      <div className={styles.conteudo}>

        {/* Corpo */}
        <article className={styles.corpo}>
          <p className={styles.descricaoLonga}>{destino.descricaoLonga}</p>

          <h2 className={styles.secaoTitulo}>O que visitar</h2>
          <ul className={styles.destaquesList}>
            {destino.destaque.map((item) => (
              <li key={item} className={styles.destaqueItem}>
                <span className={styles.destaqueIcon}>◆</span>
                {item}
              </li>
            ))}
          </ul>
        </article>

        {/* Sidebar com informações práticas */}
        <aside className={styles.sidebar}>
          <div className={styles.infoCard}>
            <div className={styles.infoCardHeader}>
              <h3 className={styles.infoCardTitulo}>Informações práticas</h3>
              <p className={styles.infoCardSub}>{destino.nome}, {destino.pais}</p>
            </div>

            <dl className={styles.infoLista}>
              <div className={styles.infoItem}>
                <dt className={styles.infoLabel}>Melhor época</dt>
                <dd className={styles.infoValor}>{destino.melhorEpoca}</dd>
              </div>
              <div className={styles.infoItem}>
                <dt className={styles.infoLabel}>Idioma</dt>
                <dd className={styles.infoValor}>{destino.idioma}</dd>
              </div>
              <div className={styles.infoItem}>
                <dt className={styles.infoLabel}>Moeda</dt>
                <dd className={styles.infoValor}>{destino.moeda}</dd>
              </div>
              <div className={styles.infoItem}>
                <dt className={styles.infoLabel}>Continente</dt>
                <dd className={styles.infoValor}>{destino.continente}</dd>
              </div>
            </dl>

            <Link href="/destinos" className={styles.btnVoltar}>
              ← Voltar aos destinos
            </Link>
          </div>
        </aside>

      </div>

      {/* ── Mais destinos ─────────────────────────────────── */}
      <section className={styles.maisDestinos}>
        <div className={styles.maisDestinosInner}>
          <p className={styles.eyebrow}>Continue explorando</p>
          <h2 className={styles.maisDestinosTitulo}>Outros destinos</h2>

          {/* Renderiza com .map() usando CardDestino */}
          <div className={styles.maisDestinosGrid}>
            {outros.map((d) => (
              <CardDestino key={d.id} destino={d} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
