import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/layout/Sidebar';
import MobileNav from '@/components/layout/MobileNav';

export const metadata: Metadata = {
  title: 'PhytoMix Lab Maroc — Aide à la décision phytosanitaire',
  description:
    'Plateforme professionnelle d\'aide à la décision pour technico-commerciaux, ingénieurs agronomes et distributeurs au Maroc. Matières actives, FRAC/IRAC/HRAC, analyse de mélanges en cuve, conformité ONSSA.',
  keywords: ['phytosanitaire', 'Maroc', 'ONSSA', 'FRAC', 'IRAC', 'HRAC', 'mélange cuve', 'pesticides', 'agronomie'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-cream min-h-screen">
        {/* Sidebar — desktop only */}
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {/* Main content */}
        <main
          className="min-h-screen pb-20 md:pb-6 transition-all"
          style={{ marginLeft: 'var(--sidebar-width)' }}
        >
          <div className="max-w-6xl mx-auto px-4 py-6 md:px-6">
            {children}
          </div>
        </main>

        {/* Mobile navigation */}
        <MobileNav />
      </body>
    </html>
  );
}
