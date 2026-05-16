'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Atom,
  Package,
  FlaskConical,
  ListOrdered,
  Layers,
  Shield,
  ClipboardCheck,
  FileText,
  ArrowUpDown,
  ExternalLink,
  Leaf,
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/matieres-actives', label: 'Matières actives', icon: Atom },
  { href: '/produits', label: 'Produits commerciaux', icon: Package },
  { href: '/tank-mix', label: 'Tank Mix Analyzer', icon: FlaskConical },
  { href: '/ordre-incorporation', label: "Ordre d'incorporation", icon: ListOrdered },
  { href: '/formulations', label: 'Formulations', icon: Layers },
  { href: '/resistance', label: 'Résistance FRAC/IRAC/HRAC', icon: Shield },
  { href: '/checklist', label: 'Checklist validation', icon: ClipboardCheck },
  { href: '/fiche-melange', label: 'Fiche mélange PDF', icon: FileText },
  { href: '/import-export', label: 'Import / Export', icon: ArrowUpDown },
];

const externalLinks = [
  { href: 'https://eservice.onssa.gov.ma/IndPesticide.aspx', label: 'Index ONSSA' },
  { href: 'https://irac-online.org/mode-of-action/classification-online/', label: 'IRAC MoA' },
  { href: 'https://www.frac.info/', label: 'FRAC Code List' },
  { href: 'https://hracglobal.com/tools/2026-hrac-global-herbicide-moa-classification', label: 'HRAC 2026' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar no-print">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-forest-700">
        <div className="w-9 h-9 bg-olive-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <Leaf className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-white leading-tight">PhytoMix Lab</p>
          <p className="text-xs text-forest-300 leading-tight">Maroc</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5 scrollbar-hide">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn('sidebar-link', isActive && 'active')}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* External sources */}
      <div className="px-3 py-4 border-t border-forest-700">
        <p className="text-xs text-forest-400 uppercase tracking-wider px-2 mb-2 font-semibold">
          Sources officielles
        </p>
        {externalLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-2 py-1.5 text-xs text-forest-300 hover:text-white transition-colors"
          >
            <ExternalLink className="w-3 h-3 flex-shrink-0" />
            <span className="truncate">{link.label}</span>
          </a>
        ))}
      </div>

      {/* Version */}
      <div className="px-5 py-3 border-t border-forest-700">
        <p className="text-xs text-forest-500">v1.0 — 2025 — Maroc</p>
        <p className="text-xs text-forest-600 mt-0.5">Aide à la décision uniquement</p>
      </div>
    </aside>
  );
}
