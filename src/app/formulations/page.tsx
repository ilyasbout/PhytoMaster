'use client';

import { useState } from 'react';
import type { FormulationType } from '@/lib/types';
import formulationsData from '@/data/formulations.json';
import DisclaimerBanner from '@/components/ui/DisclaimerBanner';
import { Layers, ChevronDown, ChevronUp, AlertTriangle, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const formulations = formulationsData as FormulationType[];

export default function FormulationsPage() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'cuve' | 'nocuve'>('all');

  const filtered = formulations.filter((f) => {
    if (filter === 'cuve') return f.incorporation_position !== null;
    if (filter === 'nocuve') return f.incorporation_position === null;
    return true;
  });

  const positionColors: Record<number, string> = {
    2: 'bg-graphite-500', 3: 'bg-graphite-500', 4: 'bg-graphite-500',
    5: 'bg-purple-500', 6: 'bg-purple-500', 7: 'bg-purple-500',
    8: 'bg-teal-500', 9: 'bg-teal-500', 10: 'bg-teal-500',
    11: 'bg-forest-500', 12: 'bg-orange-500',
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Layers className="w-5 h-5 text-teal-600" />
          <h1 className="text-xl font-bold text-graphite-900">Bibliothèque des Formulations</h1>
        </div>
        <p className="text-sm text-graphite-500">
          {formulations.length} types de formulations — Caractéristiques, risques de mélange, ordre d&apos;incorporation
        </p>
      </div>

      <DisclaimerBanner variant="compact" />

      {/* Filter */}
      <div className="flex gap-2">
        {[
          { key: 'all', label: 'Toutes' },
          { key: 'cuve', label: 'Compatible cuve' },
          { key: 'nocuve', label: 'Application directe uniquement' },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key as typeof filter)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium border transition-colors',
              filter === f.key
                ? 'bg-teal-600 text-white border-teal-600'
                : 'bg-white text-graphite-600 border-graphite-200 hover:bg-graphite-50'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Formulations list */}
      <div className="space-y-3">
        {filtered.map((form) => {
          const isExpanded = expanded === form.code;
          const isNotCuve = form.incorporation_position === null;
          return (
            <div
              key={form.code}
              className={cn(
                'card border-2 overflow-hidden',
                isNotCuve ? 'border-red-100' : 'border-graphite-200'
              )}
            >
              <button
                onClick={() => setExpanded(isExpanded ? null : form.code)}
                className="w-full flex items-center gap-4 p-4 text-left hover:bg-graphite-50 transition-colors"
              >
                {/* Code badge */}
                <div className="flex-shrink-0">
                  <span className="inline-block font-mono font-bold text-base px-3 py-1 bg-graphite-800 text-white rounded-lg">
                    {form.code}
                  </span>
                </div>

                {/* Name */}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-graphite-900 text-sm">{form.name_fr}</p>
                  <p className="text-xs text-graphite-500 italic">{form.name_en}</p>
                </div>

                {/* Position */}
                {form.incorporation_position ? (
                  <div className="flex-shrink-0 text-center">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold ${positionColors[form.incorporation_position] ?? 'bg-graphite-400'}`}>
                      {form.incorporation_position}
                    </div>
                    <p className="text-xs text-graphite-400 mt-0.5">Ordre</p>
                  </div>
                ) : (
                  <div className="flex-shrink-0">
                    <span className="badge bg-red-100 text-red-700 border-red-200 text-xs">
                      Hors cuve
                    </span>
                  </div>
                )}

                {/* Agitation */}
                <div className="flex-shrink-0 hidden sm:block">
                  {form.agitation_needed ? (
                    <span className="badge bg-blue-100 text-blue-700 border-blue-200 text-xs">Agitation requise</span>
                  ) : (
                    <span className="badge bg-graphite-100 text-graphite-500 border-graphite-200 text-xs">Pas d&apos;agitation</span>
                  )}
                </div>

                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-graphite-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-graphite-400 flex-shrink-0" />
                )}
              </button>

              {isExpanded && (
                <div className="border-t border-graphite-100 p-5 bg-graphite-50 space-y-5">
                  <p className="text-sm text-graphite-700 leading-relaxed">{form.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Advantages */}
                    <div>
                      <h4 className="text-xs font-bold text-forest-700 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Avantages
                      </h4>
                      <ul className="space-y-1">
                        {form.advantages.map((a, i) => (
                          <li key={i} className="text-xs text-graphite-600 flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 bg-forest-400 rounded-full mt-1 flex-shrink-0" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Limitations */}
                    <div>
                      <h4 className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <X className="w-3.5 h-3.5" /> Limites
                      </h4>
                      <ul className="space-y-1">
                        {form.limitations.map((l, i) => (
                          <li key={i} className="text-xs text-graphite-600 flex items-start gap-1.5">
                            <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1 flex-shrink-0" />
                            {l}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Mixing risks */}
                  <div>
                    <h4 className="text-xs font-bold text-red-700 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" /> Risques de mélange
                    </h4>
                    <ul className="space-y-1">
                      {form.mixing_risks.map((r, i) => (
                        <li key={i} className="text-xs text-red-700 bg-red-50 border border-red-100 rounded px-2 py-1">
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technical info */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div className="bg-white rounded-lg border border-graphite-200 p-3">
                      <p className="text-xs text-graphite-500 font-medium">Sensibilité pH</p>
                      <p className="text-sm font-semibold text-graphite-800 mt-0.5">{form.ph_sensitivity}</p>
                    </div>
                    <div className="bg-white rounded-lg border border-graphite-200 p-3">
                      <p className="text-xs text-graphite-500 font-medium">Eau dure</p>
                      <p className="text-sm font-semibold text-graphite-800 mt-0.5">{form.hard_water_sensitivity}</p>
                    </div>
                    <div className="bg-white rounded-lg border border-graphite-200 p-3">
                      <p className="text-xs text-graphite-500 font-medium">Agitation</p>
                      <p className={cn('text-sm font-semibold mt-0.5', form.agitation_needed ? 'text-blue-700' : 'text-graphite-600')}>
                        {form.agitation_needed ? 'Requise' : 'Non requise'}
                      </p>
                    </div>
                  </div>

                  {/* Incorporation note */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="text-xs font-semibold text-blue-700 mb-1">Ordre d&apos;incorporation</p>
                    <p className="text-xs text-blue-700">{form.incorporation_note}</p>
                  </div>

                  {/* Vigilance example */}
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <p className="text-xs font-semibold text-amber-700 mb-1 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> Exemple de vigilance
                    </p>
                    <p className="text-xs text-amber-700">{form.vigilance_example}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
