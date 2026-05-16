'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Atom,
  Package,
  FlaskConical,
  Shield,
  ClipboardCheck,
  MoreHorizontal,
} from 'lucide-react';
import { useState } from 'react';

const mainNav = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/matieres-actives', label: 'M. Actives', icon: Atom },
  { href: '/produits', label: 'Produits', icon: Package },
  { href: '/tank-mix', label: 'Tank Mix', icon: FlaskConical },
  { href: '/resistance', label: 'Résistance', icon: Shield },
  { href: '/checklist', label: 'Checklist', icon: ClipboardCheck },
];

export default function MobileNav() {
  const pathname = usePathname();
  const [showMore, setShowMore] = useState(false);

  return (
    <nav className="mobile-nav no-print fixed bottom-0 left-0 right-0 bg-white border-t border-graphite-200 z-40 md:hidden">
      <div className="flex items-center justify-around px-1 py-1">
        {mainNav.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg min-w-0 flex-1',
                isActive
                  ? 'text-forest-700'
                  : 'text-graphite-400 hover:text-graphite-600'
              )}
            >
              <Icon className={cn('w-5 h-5', isActive && 'text-forest-600')} />
              <span className="text-xs truncate w-full text-center leading-tight">
                {item.label}
              </span>
            </Link>
          );
        })}
        <button
          onClick={() => setShowMore(!showMore)}
          className="flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg flex-1 text-graphite-400 hover:text-graphite-600"
        >
          <MoreHorizontal className="w-5 h-5" />
          <span className="text-xs">Plus</span>
        </button>
      </div>

      {showMore && (
        <div className="absolute bottom-full left-0 right-0 bg-white border-t border-graphite-200 shadow-lg p-3 grid grid-cols-3 gap-2">
          {[
            { href: '/ordre-incorporation', label: "Incorporation" },
            { href: '/formulations', label: 'Formulations' },
            { href: '/fiche-melange', label: 'Fiche PDF' },
            { href: '/import-export', label: 'Import/Export' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setShowMore(false)}
              className={cn(
                'text-center px-2 py-2 rounded-lg text-xs font-medium border',
                pathname === item.href
                  ? 'bg-forest-50 border-forest-200 text-forest-700'
                  : 'border-graphite-200 text-graphite-600 hover:bg-graphite-50'
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
