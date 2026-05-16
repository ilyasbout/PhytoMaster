'use client';

import { useState, useMemo } from 'react';
import type { CommercialProduct } from '@/lib/types';
import ProductCard from '@/components/features/ProductCard';
import DisclaimerBanner from '@/components/ui/DisclaimerBanner';
import commercialProductsData from '@/data/commercialProducts.json';
import { Search, Filter, Package, X, ExternalLink, Plus } from 'lucide-react';

const products = commercialProductsData as CommercialProduct[];
const statusOptions = ['Tous', 'verified', 'pending', 'to_verify', 'expired_unknown'];
const statusLabels: Record<string, string> = {
  Tous: 'Tous',
  verified: 'ONSSA vérifié',
  pending: 'En attente',
  to_verify: 'À vérifier',
  expired_unknown: 'Statut inconnu',
};

export default function ProduitsPage() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('Tous');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        p.trade_name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.active_ingredients.some((ai) => ai.name.toLowerCase().includes(q)) ||
        p.formulation_type.toLowerCase().includes(q);
      const matchStatus = status === 'Tous' || p.morocco_status === status;
      return matchSearch && matchStatus;
    });
  }, [search, status]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Package className="w-5 h-5 text-purple-600" />
            <h1 className="text-xl font-bold text-graphite-900">Produits Commerciaux ONSSA</h1>
          </div>
          <p className="text-sm text-graphite-500">
            {products.length} produits — Données à valider individuellement sur l&apos;index ONSSA
          </p>
        </div>
        <span className="badge bg-purple-100 text-purple-800 border-purple-200 flex-shrink-0">
          {filtered.length} résultat{filtered.length > 1 ? 's' : ''}
        </span>
      </div>

      <DisclaimerBanner variant="critical" />

      {/* ONSSA link banner */}
      <div className="flex items-center gap-3 bg-forest-50 border border-forest-200 rounded-lg p-3">
        <ExternalLink className="w-4 h-4 text-forest-600 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-forest-800">Source officielle ONSSA requise</p>
          <p className="text-xs text-forest-600">Vérifiez systématiquement chaque produit sur l&apos;index officiel avant toute utilisation.</p>
        </div>
        <a
          href="https://eservice.onssa.gov.ma/IndPesticide.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 px-3 py-1.5 bg-forest-700 text-white text-xs font-semibold rounded-lg hover:bg-forest-800 transition-colors"
        >
          Index ONSSA →
        </a>
      </div>

      {/* Search + Filters */}
      <div className="space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-graphite-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher par nom commercial, matière active, formulation..."
              className="w-full pl-9 pr-4 py-2.5 border border-graphite-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-forest-400"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                <X className="w-4 h-4 text-graphite-400 hover:text-graphite-600" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 border rounded-lg text-sm font-medium transition-colors ${
              showFilters || status !== 'Tous'
                ? 'bg-forest-50 border-forest-300 text-forest-700'
                : 'bg-white border-graphite-200 text-graphite-600 hover:bg-graphite-50'
            }`}
          >
            <Filter className="w-4 h-4" />
            Filtres
          </button>
        </div>

        {showFilters && (
          <div className="card p-4">
            <label className="block text-xs font-semibold text-graphite-500 uppercase tracking-wider mb-2">
              Statut ONSSA
            </label>
            <div className="flex flex-wrap gap-2">
              {statusOptions.map((s) => (
                <button
                  key={s}
                  onClick={() => setStatus(s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    status === s
                      ? 'bg-forest-600 text-white border-forest-600'
                      : 'bg-white text-graphite-600 border-graphite-200 hover:bg-graphite-50'
                  }`}
                >
                  {statusLabels[s]}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total', value: products.length, color: 'text-graphite-700', bg: 'bg-graphite-50' },
          { label: 'ONSSA vérifié', value: products.filter((p) => p.morocco_status === 'verified').length, color: 'text-forest-700', bg: 'bg-forest-50' },
          { label: 'En attente', value: products.filter((p) => p.morocco_status === 'pending' || p.morocco_status === 'to_verify').length, color: 'text-amber-700', bg: 'bg-amber-50' },
          { label: 'Statut inconnu', value: products.filter((p) => p.morocco_status === 'expired_unknown').length, color: 'text-red-700', bg: 'bg-red-50' },
        ].map((s) => (
          <div key={s.label} className={`card p-3 ${s.bg}`}>
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-graphite-500 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Products grid */}
      {filtered.length === 0 ? (
        <div className="card p-10 text-center">
          <Package className="w-10 h-10 text-graphite-300 mx-auto mb-3" />
          <p className="text-graphite-500 font-medium">Aucun produit trouvé</p>
          <p className="text-xs text-graphite-400 mt-1">Modifier la recherche ou les filtres</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Add product info */}
      <div className="card p-4 border-dashed border-2 border-graphite-200">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-graphite-100 rounded-lg flex items-center justify-center">
            <Plus className="w-4 h-4 text-graphite-500" />
          </div>
          <div>
            <p className="text-sm font-semibold text-graphite-700">Ajouter un produit commercial</p>
            <p className="text-xs text-graphite-500">
              Utilisez le module Import/Export pour importer des produits via JSON. Chaque produit doit inclure son numéro d&apos;homologation ONSSA et une source documentée.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
