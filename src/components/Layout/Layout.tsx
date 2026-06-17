// ─────────────────────────────────────────────────────────────
// components/Layout/Layout.tsx
// Componente de layout com header e footer reutilizável
// ─────────────────────────────────────────────────────────────
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Layout.module.css";

interface LayoutProps {
  children: React.ReactNode;
}

const navLinks = [
  { href: "/",         label: "Início"    },
  { href: "/destinos", label: "Destinos"  },
];

export default function Layout({ children }: LayoutProps) {
  const pathname = usePathname();

  return (
    <div className={styles.wrapper}>

      {/* Header com menu de navegação via next/link */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoSigla}>Horizonte</span>
            <span className={styles.logoTagline}>Portal de Viagens</span>
          </Link>

          <nav className={styles.nav} aria-label="Menu principal">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`${styles.navLink} ${pathname === href ? styles.navLinkAtivo : ""}`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Conteúdo da página */}
      <main className={styles.main}>
        {children}
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span className={styles.footerLogo}>Horizonte</span>
          <p className={styles.footerCopy}>
            © {new Date().getFullYear()} Horizonte Portal de Viagens
          </p>
          <div className={styles.footerLinks}>
            <Link href="/">Início</Link>
            <Link href="/destinos">Destinos</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
