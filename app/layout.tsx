// app/layout.tsx — Root layout do Next.js
import type { Metadata } from "next";
import Layout from "@/components/Layout/Layout";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Horizonte — Portal de Viagens", template: "%s | Horizonte" },
  description: "Descubra os destinos mais fascinantes do mundo com o Horizonte.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
