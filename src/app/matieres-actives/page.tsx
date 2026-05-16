'use client';

import { useState, useMemo } from 'react';
import type { ActiveIngredient, Category, MoASystem, ResistanceRisk } from '@/lib/types';
import ActiveIngredientCard from '@/components/features/ActiveIngredientCard';
import DisclaimerBanner from '@/components/ui/DisclaimerBanner';
import activeIngredientsData from '@/data/activeIngredients.json';
import { Search, Filter, X, Atom } from 'lucide-react';

const ingredients = activeIngredientsData as ActiveIngredient[];

const categories = ['Tous', 'Insecticide', 'Fongicide', 'Herbicide', 'Acaricide'];
const moaSystems = ['Tous', 'IRAC', 'FRAC', 'HRAC'];
const resistanceLevels = ['Tous', 'Faible', 'Moyen', 'Élevé', 'À vérifier'];

export default function MatieresActivesPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tous');
  const [moaSystem, setMoaSystem] = useState('Tous');
  const [resistance, setResistance] = useState('Tous');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return ingredients.filter((ing) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        ing.name_fr.toLowerCase().includes(q) ||
        ing.name_en.toLowerCase().includes(q) ||
        ing.chemical_family.toLowerCase().includes(q) ||
        ing.moa_group.toLowerCase().includes(q);
      const matchCategory = category === 'Tous' || ing.category === category;
      const matchMoa = moaSystem === 'Tous' || ing.moa_system === moaSystem;
      const matchResistance = resistance === 'Tous' || ing.resistance_risk === resistance;
      return matchSearch && matchCategory && matchMoa && matchResistance;
    });
  }, [search, category, moaSystem, resistance]);

  const hasActiveFilters = category !== 'Tous' || moaSystem !== 'Tous' || resistance !== 'Tous';

  const clearFilters = () => {
    setCategory('Tous');
    setMoaSystem('Tous');
    setResistance('Tous');
    setSearch('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Atom className="w-5 h-5 text-blue-600" />
            <h1 className="text-xl font-bold text-graphite-900">Base Matières Actives</h1>
          </div>
          <p className="text-sm text-graphite-500">
            {ingredients.length} matières actives — MoA FRAC/IRAC/HRAC vérifiés — Usages Maroc : vérifier ONSSA par produit commercial
          </p>
        </div>
        <span className="badge bg-blue-100 text-blue-800 border-blue-200 flex-shrink-0">
          {filtered.length} résultat{filtered.length > 1 ? 's' : ''}
        </span>
      </div>

      <DisclaimerBanner variant="compact" />

      {/* Search + Filters */}
      <div className="space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-graphite-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher une matière active, famille chimique, groupe MoA..."
              className="w-full pl-9 pr-4 py-2.5 border border-graphite-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-forest-400 focus:border-transparent"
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
              showFilters || hasActiveFilters
                ? 'bg-forest-50 border-forest-300 text-forest-700'
                : 'bg-white border-graphite-200 text-graphite-600 hover:bg-graphite-50'
            }`}
          >
            <Filter className="w-4 h-4" />
            Filtres
            {hasActiveFilters && (
              <span className="w-2 h-2 bg-forest-500 rounded-full" />
            )}
          </button>
        </div>

        {showFilters && (
          <div className="card p-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-graphite-500 uppercase tracking-wider mb-1.5">
                  Catégorie
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                        category === cat
                          ? 'bg-forest-600 text-white border-forest-600'
                          : 'bg-white text-graphite-600 border-graphite-200 hover:bg-graphite-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 uppercase tracking-wider mb-1.5">
                  Système MoA
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {moaSystems.map((sys) => (
                    <button
                      key={sys}
                      onClick={() => setMoaSystem(sys)}
                      className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                        moaSystem === sys
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-graphite-600 border-graphite-200 hover:bg-graphite-50'
                      }`}
                    >
                      {sys}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 uppercase tracking-wider mb-1.5">
                  Risque résistance
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {resistanceLevels.map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setResistance(lvl)}
                      className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                        resistance === lvl
                          ? 'bg-amber-600 text-white border-amber-600'
                          : 'bg-white text-graphite-600 border-graphite-200 hover:bg-graphite-50'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1.5 text-xs text-graphite-500 hover:text-graphite-700"
              >
                <X className="w-3.5 h-3.5" />
                Effacer tous les filtres
              </button>
            )}
          </div>
        )}
      </div>

      {/* Results grid */}
      {filtered.length === 0 ? (
        <div className="card p-10 text-center">
          <Atom className="w-10 h-10 text-graphite-300 mx-auto mb-3" />
          <p className="text-graphite-500 font-medium">Aucune matière active trouvée</p>
          <p className="text-xs text-graphite-400 mt-1">Modifier les filtres ou la recherche</p>
          <button onClick={clearFilters} className="mt-3 text-xs text-forest-600 hover:text-forest-800 font-medium">
            Effacer les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((ing) => (
            <ActiveIngredientCard key={ing.id} ingredient={ing} />
          ))}
        </div>
      )}

      {/* Legend */}
      <div className="card p-4">
        <p className="text-xs font-bold text-graphite-500 uppercase tracking-wider mb-3">Légende des badges de statut</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <div className="flex items-center gap-2"><span className="badge bg-forest-100 text-forest-800 border-forest-200">MoA vérifié</span><span className="text-graphite-500">Classification internationale confirmée</span></div>
          <div className="flex items-center gap-2"><span className="badge bg-blue-100 text-blue-800 border-blue-200">ONSSA vérifié</span><span className="text-graphite-500">Données produit vérifiées ONSSA</span></div>
          <div className="flex items-center gap-2"><span className="badge bg-amber-100 text-amber-800 border-amber-200">À vérifier</span><span className="text-graphite-500">Données à confirmer</span></div>
          <div className="flex items-center gap-2"><span className="badge bg-graphite-100 text-graphite-600 border-graphite-200">Non validé</span><span className="text-graphite-500">Source manquante</span></div>
        </div>
      </div>
    </div>
  );
}
