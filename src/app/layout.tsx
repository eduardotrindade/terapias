import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SaaS Terapêuticas — Plataforma de Ferramentas Interativas',
  description: 'Plataforma completa para psicólogos e psicoterapeutas gerenciarem ferramentas terapêuticas, pacientes e relatórios clínicos com IA.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50 text-gray-900 antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
