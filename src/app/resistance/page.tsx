'use client';

import { useState } from 'react';
import type { ActiveIngredient } from '@/lib/types';
import { MoABadge } from '@/components/ui/Badge';
import DisclaimerBanner from '@/components/ui/DisclaimerBanner';
import activeIngredientsData from '@/data/activeIngredients.json';
import { Shield, ExternalLink, AlertTriangle, RotateCcw, Plus, X } from 'lucide-react';
import { getCategoryColor } from '@/lib/utils';

const ingredients = activeIngredientsData as ActiveIngredient[];

const fracIngredients = ingredients.filter((i) => i.moa_system === 'FRAC');
const iracIngredients = ingredients.filter((i) => i.moa_system === 'IRAC');
const hracIngredients = ingredients.filter((i) => i.moa_system === 'HRAC');

type Tab = 'overview' | 'frac' | 'irac' | 'hrac' | 'checker';

export default function ResistancePage() {
  const [tab, setTab] = useState<Tab>('overview');
  const [checkerGroups, setCheckerGroups] = useState<string[]>([]);
  const [newGroup, setNewGroup] = useState('');
  const [checkerResult, setCheckerResult] = useState<null | { repeated: string[]; alerts: string[] }>(null);

  const tabs: { key: Tab; label: string; color: string }[] = [
    { key: 'overview', label: 'Principes', color: 'bg-graphite-700' },
    { key: 'frac', label: 'FRAC (Fongicides)', color: 'bg-purple-600' },
    { key: 'irac', label: 'IRAC (Insecticides)', color: 'bg-blue-600' },
    { key: 'hrac', label: 'HRAC (Herbicides)', color: 'bg-orange-600' },
    { key: 'checker', label: 'Rotation Checker', color: 'bg-forest-700' },
  ];

  const addToChecker = () => {
    const val = newGroup.trim().toUpperCase();
    if (val && !checkerGroups.includes(val)) {
      setCheckerGroups([...checkerGroups, val]);
      setNewGroup('');
      setCheckerResult(null);
    }
  };

  const runChecker = () => {
    const counts: Record<string, number> = {};
    checkerGroups.forEach((g) => { counts[g] = (counts[g] ?? 0) + 1; });
    const repeated = Object.entries(counts)
      .filter(([, count]) => count > 1)
      .map(([group]) => group);
    const alerts: string[] = [];
    if (repeated.length > 0) {
      repeated.forEach((g) =>
        alerts.push(`⚠ Groupe ${g} répété ${counts[g]} fois — risque de sélection pour résistance.`)
      );
      alerts.push('→ Alterner avec des matières actives de groupes MoA différents.');
      alerts.push('→ Consulter les guidelines FRAC/IRAC/HRAC pour le nombre maximal d\'applications par groupe par saison.');
    } else {
      alerts.push('✓ Aucun groupe répété détecté dans cette séquence.');
      alerts.push('ℹ Vérifier également que les doses et fréquences respectent les étiquettes.');
    }
    setCheckerResult({ repeated, alerts });
  };

  const renderIngredientTable = (list: ActiveIngredient[], system: string) => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-graphite-600">{list.length} matières actives — Données MoA internationales ({system})</p>
        <a
          href={system === 'FRAC' ? 'https://www.frac.info/' : system === 'IRAC' ? 'https://irac-online.org/mode-of-action/classification-online/' : 'https://hracglobal.com/tools/2026-hrac-global-herbicide-moa-classification'}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs text-forest-600 hover:text-forest-800 font-medium"
        >
          <ExternalLink className="w-3 h-3" />
          Source officielle {system}
        </a>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-graphite-200">
              <th className="text-left py-2 px-3 text-xs font-bold text-graphite-500 uppercase tracking-wider">Matière active</th>
              <th className="text-left py-2 px-3 text-xs font-bold text-graphite-500 uppercase tracking-wider">Groupe {system}</th>
              <th className="text-left py-2 px-3 text-xs font-bold text-graphite-500 uppercase tracking-wider hidden sm:table-cell">Famille chimique</th>
              <th className="text-left py-2 px-3 text-xs font-bold text-graphite-500 uppercase tracking-wider">Résistance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-graphite-100">
            {list.map((ing) => (
              <tr key={ing.id} className="hover:bg-graphite-50">
                <td className="py-2.5 px-3">
                  <p className="font-semibold text-graphite-800">{ing.name_fr}</p>
                  <p className="text-xs text-graphite-400 italic">{ing.name_en}</p>
                </td>
                <td className="py-2.5 px-3">
                  <MoABadge system={ing.moa_system} group={ing.moa_group} />
                </td>
                <td className="py-2.5 px-3 hidden sm:table-cell">
                  <span className="text-xs text-graphite-600">{ing.chemical_family}</span>
                </td>
                <td className="py-2.5 px-3">
                  <span className={`badge text-xs ${
                    ing.resistance_risk === 'Élevé' ? 'bg-red-100 text-red-700 border-red-200' :
                    ing.resistance_risk === 'Moyen' ? 'bg-amber-100 text-amber-700 border-amber-200' :
                    'bg-forest-100 text-forest-700 border-forest-200'
                  }`}>
                    {ing.resistance_risk}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Shield className="w-5 h-5 text-red-600" />
          <h1 className="text-xl font-bold text-graphite-900">Gestion de la Résistance</h1>
        </div>
        <p className="text-sm text-graphite-500">FRAC / IRAC / HRAC — Mode of Action, rotation checker, guidelines anti-résistance</p>
      </div>

      <DisclaimerBanner variant="compact" />

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              tab === t.key
                ? `${t.color} text-white`
                : 'bg-white border border-graphite-200 text-graphite-600 hover:bg-graphite-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === 'overview' && (
        <div className="space-y-5">
          {[
            {
              title: "Qu'est-ce que le Mode of Action (MoA) ?",
              content: "Le Mode of Action décrit le mécanisme biochimique par lequel une matière active agit sur son organisme cible. Les systèmes FRAC (fongicides), IRAC (insecticides/acaricides) et HRAC (herbicides) classifient ces MoA en groupes numérotés. Des matières actives du même groupe ont des mécanismes similaires.",
            },
            {
              title: "Pourquoi la résistance se développe-t-elle ?",
              content: "En répétant des applications d'un même groupe MoA, on sélectionne progressivement les individus résistants dans la population cible. Ces individus survivent, se reproduisent, et la résistance se répand. Ce processus est irréversible à l'échelle d'une exploitation.",
            },
            {
              title: "Résistance croisée — ce que vous devez savoir",
              content: "Deux matières actives du même groupe MoA présentent une résistance croisée : si la population cible est résistante à l'une, elle sera résistante à l'autre. Par exemple, FRAC 11 (strobilurines) : azoxystrobine et pyraclostrobine ont une résistance croisée totale. IRAC 3A (pyréthrinoïdes) : lambda-cyhalothrine et deltaméthrine ont une résistance croisée.",
            },
            {
              title: "Comment alterner correctement ?",
              content: "1. Identifier les groupes MoA de tous les produits utilisés sur une saison. 2. Ne jamais répéter le même groupe sur des applications consécutives. 3. Limiter le nombre d'applications par groupe par saison (selon les recommandations FRAC/IRAC/HRAC). 4. Intégrer des modes d'action différents même dans les mélanges en cuve.",
            },
          ].map((section, i) => (
            <div key={i} className="card p-5">
              <h3 className="font-bold text-graphite-800 mb-2">{section.title}</h3>
              <p className="text-sm text-graphite-600 leading-relaxed">{section.content}</p>
            </div>
          ))}

          <div className="card p-5">
            <h3 className="font-bold text-graphite-800 mb-3">Sources officielles FRAC / IRAC / HRAC</h3>
            <div className="space-y-2">
              {[
                { label: 'FRAC Code List — Classification fongicides', url: 'https://www.frac.info/', desc: 'Liste officielle annuelle des codes FRAC' },
                { label: 'IRAC MoA Classification — Insecticides/Acaricides', url: 'https://irac-online.org/mode-of-action/classification-online/', desc: 'Classification en ligne IRAC' },
                { label: 'HRAC Global MoA Classification 2026', url: 'https://hracglobal.com/tools/2026-hrac-global-herbicide-moa-classification', desc: 'Classification mondiale herbicides 2026' },
              ].map((s) => (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 p-3 rounded-lg bg-graphite-50 border border-graphite-200 hover:bg-graphite-100 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-forest-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-graphite-800">{s.label}</p>
                    <p className="text-xs text-graphite-500">{s.desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'frac' && (
        <div className="card p-5">
          <h2 className="font-bold text-purple-700 mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4" />
            FRAC — Fongicides ({fracIngredients.length} entrées)
          </h2>
          {renderIngredientTable(fracIngredients, 'FRAC')}
        </div>
      )}

      {tab === 'irac' && (
        <div className="card p-5">
          <h2 className="font-bold text-blue-700 mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4" />
            IRAC — Insecticides & Acaricides ({iracIngredients.length} entrées)
          </h2>
          {renderIngredientTable(iracIngredients, 'IRAC')}
        </div>
      )}

      {tab === 'hrac' && (
        <div className="card p-5">
          <h2 className="font-bold text-orange-700 mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4" />
            HRAC — Herbicides ({hracIngredients.length} entrées)
          </h2>
          {renderIngredientTable(hracIngredients, 'HRAC')}
        </div>
      )}

      {tab === 'checker' && (
        <div className="space-y-5">
          <DisclaimerBanner variant="compact" />

          <div className="card p-5">
            <h2 className="font-bold text-graphite-800 mb-1">Rotation Checker</h2>
            <p className="text-xs text-graphite-500 mb-4">
              Entrez les groupes FRAC/IRAC/HRAC de vos traitements successifs pour détecter les répétitions de groupes MoA.
            </p>

            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={newGroup}
                onChange={(e) => setNewGroup(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addToChecker()}
                placeholder="ex. FRAC 11, IRAC 3A, HRAC 9..."
                className="flex-1 px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400"
              />
              <button
                onClick={addToChecker}
                className="px-4 py-2 bg-forest-700 text-white rounded-lg text-sm font-medium hover:bg-forest-800 flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Ajouter
              </button>
            </div>

            {checkerGroups.length > 0 && (
              <div className="mb-4">
                <p className="text-xs font-semibold text-graphite-500 mb-2">Séquence de traitements :</p>
                <div className="flex flex-wrap gap-2">
                  {checkerGroups.map((g, i) => (
                    <div key={i} className="flex items-center gap-1 bg-graphite-100 border border-graphite-200 rounded-lg px-3 py-1.5">
                      <span className="text-xs font-mono font-bold text-graphite-700">
                        {i + 1}. {g}
                      </span>
                      <button
                        onClick={() => {
                          setCheckerGroups(checkerGroups.filter((_, idx) => idx !== i));
                          setCheckerResult(null);
                        }}
                        className="text-graphite-400 hover:text-red-500"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={runChecker}
                disabled={checkerGroups.length < 2}
                className="flex items-center gap-2 px-5 py-2.5 bg-forest-700 text-white rounded-lg text-sm font-semibold hover:bg-forest-800 disabled:opacity-50"
              >
                <Shield className="w-4 h-4" />
                Analyser la rotation
              </button>
              <button
                onClick={() => { setCheckerGroups([]); setCheckerResult(null); }}
                className="flex items-center gap-2 px-4 py-2.5 border border-graphite-200 text-graphite-600 rounded-lg text-sm hover:bg-graphite-50"
              >
                <RotateCcw className="w-4 h-4" />
                Réinitialiser
              </button>
            </div>
          </div>

          {checkerResult && (
            <div className={`card p-5 border-2 ${checkerResult.repeated.length > 0 ? 'border-amber-300 bg-amber-50' : 'border-forest-300 bg-forest-50'}`}>
              <h3 className={`font-bold mb-3 flex items-center gap-2 ${checkerResult.repeated.length > 0 ? 'text-amber-800' : 'text-forest-800'}`}>
                {checkerResult.repeated.length > 0 ? (
                  <><AlertTriangle className="w-4 h-4" /> Répétitions détectées</>
                ) : (
                  <><Shield className="w-4 h-4" /> Aucune répétition</>
                )}
              </h3>
              <ul className="space-y-1.5">
                {checkerResult.alerts.map((a, i) => (
                  <li key={i} className="text-sm text-graphite-700">{a}</li>
                ))}
              </ul>
              <div className="mt-4 pt-4 border-t border-graphite-200">
                <p className="text-xs text-graphite-500 font-semibold mb-1">Recommandations générales FRAC/IRAC/HRAC :</p>
                <ul className="space-y-1 text-xs text-graphite-600">
                  <li>• Ne jamais recommander un produit spécifique sans statut ONSSA vérifié</li>
                  <li>• Intégrer les méthodes IPM (lutte intégrée) dans la stratégie</li>
                  <li>• Limiter le nombre d&apos;applications par groupe MoA par saison (voir fiches FRAC/IRAC/HRAC)</li>
                  <li>• Respecter strictement les doses et fréquences de l&apos;étiquette</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
