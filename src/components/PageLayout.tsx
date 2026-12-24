import type { ReactNode } from 'react';
import Footer from './Footer';

/** Estrutura das páginas internas: cabeçalho simples, conteúdo e rodapé. */
export default function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100">
      <header className="bg-slate-800/90 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <a href="/" className="text-lg sm:text-xl font-bold text-slate-100">
            <span className="text-blue-400">&lt;</span>Filipe Klinger<span className="text-blue-400">/&gt;</span>
          </a>
        </div>
      </header>
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">{children}</main>
      <Footer />
    </div>
  );
}
