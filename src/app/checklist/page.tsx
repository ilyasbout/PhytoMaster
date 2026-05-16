'use client';

import { useState } from 'react';
import DisclaimerBanner from '@/components/ui/DisclaimerBanner';
import { ClipboardCheck, CheckCircle, XCircle, RotateCcw, Printer } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CheckItem {
  id: string;
  label: string;
  category: string;
  required: boolean;
  detail?: string;
}

const checklistItems: CheckItem[] = [
  // Réglementaire
  { id: 'onssa1', label: 'Produit commercial vérifié sur l\'index ONSSA', category: 'Réglementaire', required: true, detail: 'Consulter https://eservice.onssa.gov.ma/IndPesticide.aspx' },
  { id: 'onssa2', label: 'Culture vérifiée dans les usages homologués du produit', category: 'Réglementaire', required: true, detail: 'L\'usage doit être explicitement mentionné sur l\'étiquette ou dans l\'homologation ONSSA.' },
  { id: 'onssa3', label: 'Cible (maladie/ravageur/adventice) vérifiée dans les usages homologués', category: 'Réglementaire', required: true },
  { id: 'onssa4', label: 'Dose vérifiée et conforme à l\'étiquette homologuée', category: 'Réglementaire', required: true, detail: 'Ne pas dépasser la dose maximale homologuée. Ne pas réduire sous la dose minimale efficace.' },
  { id: 'onssa5', label: 'DAR/PHI (délai avant récolte) vérifié et respecté', category: 'Réglementaire', required: true },
  { id: 'onssa6', label: 'Nombre maximum d\'applications par saison vérifié', category: 'Réglementaire', required: true },
  // Documents
  { id: 'doc1', label: 'Étiquette du produit lue intégralement', category: 'Documents', required: true, detail: 'L\'étiquette est le document légal qui régit l\'usage du produit au Maroc.' },
  { id: 'doc2', label: 'Fiche de Données de Sécurité (FDS) consultée', category: 'Documents', required: true },
  { id: 'doc3', label: 'Fiche technique du produit consultée (si disponible)', category: 'Documents', required: false },
  // Eau
  { id: 'eau1', label: 'Qualité de l\'eau mesurée : pH, dureté/conductivité', category: "Qualité de l'eau", required: true },
  { id: 'eau2', label: 'Volume d\'eau par hectare déterminé et conforme', category: "Qualité de l'eau", required: true },
  // Cultural
  { id: 'cult1', label: 'Stade cultural de la culture vérifié', category: 'Contexte cultural', required: true, detail: 'Floraison, jeunes plants, stress hydrique : risques accrus.' },
  { id: 'cult2', label: 'Conditions météo vérifiées (température, humidité, vent)', category: 'Contexte cultural', required: true, detail: 'Éviter forte chaleur (>30°C avec soufre), vent fort, pluie imminente.' },
  { id: 'cult3', label: 'Absence de floraison active ou période de butinage vérifiée', category: 'Contexte cultural', required: false },
  // Mélange
  { id: 'mix1', label: 'Compatibilité formulations vérifiée (règles générales + étiquettes)', category: 'Mélange', required: true },
  { id: 'mix2', label: 'Jar test réalisé et résultat acceptable', category: 'Mélange', required: true, detail: '30 minutes minimum d\'observation. Aspect homogène sans séparation ni précipitation.' },
  { id: 'mix3', label: 'Ordre d\'incorporation respecté', category: 'Mélange', required: true },
  { id: 'mix4', label: 'Groupes FRAC/IRAC/HRAC vérifiés (pas de répétition)', category: 'Mélange', required: true },
  // Validation
  { id: 'val1', label: 'Validation par un responsable technique agronome', category: 'Validation technique', required: true },
  { id: 'val2', label: 'EPI (Équipements de Protection Individuelle) disponibles et conformes', category: 'Validation technique', required: true },
  { id: 'val3', label: 'Enregistrement du traitement dans la fiche parcellaire / journal', category: 'Validation technique', required: true },
  { id: 'val4', label: 'Stockage et élimination des emballages selon réglementation', category: 'Validation technique', required: true },
];

const categories = [...new Set(checklistItems.map((i) => i.category))];

export default function ChecklistPage() {
  const [checked, setChecked] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    const next = new Set(checked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setChecked(next);
  };

  const requiredItems = checklistItems.filter((i) => i.required);
  const checkedRequired = requiredItems.filter((i) => checked.has(i.id)).length;
  const allRequiredChecked = checkedRequired === requiredItems.length;
  const totalChecked = checklistItems.filter((i) => checked.has(i.id)).length;
  const progress = Math.round((totalChecked / checklistItems.length) * 100);

  const reset = () => setChecked(new Set());

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <ClipboardCheck className="w-5 h-5 text-amber-600" />
          <h1 className="text-xl font-bold text-graphite-900">Checklist de Validation</h1>
        </div>
        <p className="text-sm text-graphite-500">
          Liste de contrôle complète avant toute recommandation de mélange — {requiredItems.length} étapes obligatoires
        </p>
      </div>

      <DisclaimerBanner variant="standard" />

      {/* Progress */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-bold text-graphite-700">
            Progression : {totalChecked}/{checklistItems.length} éléments
          </p>
          <button onClick={reset} className="flex items-center gap-1 text-xs text-graphite-400 hover:text-graphite-600">
            <RotateCcw className="w-3.5 h-3.5" /> Réinitialiser
          </button>
        </div>
        <div className="h-3 bg-graphite-100 rounded-full overflow-hidden mb-2">
          <div
            className={cn(
              'h-full rounded-full transition-all duration-300',
              allRequiredChecked ? 'bg-forest-500' : progress > 50 ? 'bg-amber-500' : 'bg-graphite-400'
            )}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-xs text-graphite-500">
          <span>{progress}% complété</span>
          <span className="font-medium text-amber-700">
            {checkedRequired}/{requiredItems.length} obligatoires validées
          </span>
        </div>
      </div>

      {/* Checklist by category */}
      <div className="space-y-5">
        {categories.map((cat) => {
          const items = checklistItems.filter((i) => i.category === cat);
          const catChecked = items.filter((i) => checked.has(i.id)).length;
          const catComplete = catChecked === items.length;
          return (
            <div key={cat} className="card overflow-hidden">
              <div className={cn(
                'flex items-center justify-between px-5 py-3 border-b',
                catComplete ? 'bg-forest-50 border-forest-200' : 'bg-graphite-50 border-graphite-200'
              )}>
                <h3 className={cn(
                  'font-bold text-sm',
                  catComplete ? 'text-forest-700' : 'text-graphite-700'
                )}>
                  {cat}
                </h3>
                <span className={cn(
                  'text-xs font-medium',
                  catComplete ? 'text-forest-600' : 'text-graphite-500'
                )}>
                  {catChecked}/{items.length}
                  {catComplete && ' ✓'}
                </span>
              </div>
              <div className="divide-y divide-graphite-100">
                {items.map((item) => {
                  const isChecked = checked.has(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggle(item.id)}
                      className={cn(
                        'w-full flex items-start gap-3 p-4 text-left transition-colors',
                        isChecked ? 'bg-forest-50 hover:bg-forest-100' : 'bg-white hover:bg-graphite-50'
                      )}
                    >
                      <div className={cn(
                        'w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors',
                        isChecked
                          ? 'bg-forest-600 border-forest-600'
                          : 'border-graphite-300 bg-white'
                      )}>
                        {isChecked && (
                          <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className={cn(
                            'text-sm leading-tight',
                            isChecked ? 'text-forest-700 line-through' : 'text-graphite-800 font-medium'
                          )}>
                            {item.label}
                          </p>
                          {item.required && (
                            <span className="badge bg-red-100 text-red-600 border-red-200 text-xs flex-shrink-0">
                              Obligatoire
                            </span>
                          )}
                        </div>
                        {item.detail && (
                          <p className="text-xs text-graphite-500 mt-0.5 leading-relaxed">{item.detail}</p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Final verdict */}
      <div className={cn(
        'card border-2 p-5',
        allRequiredChecked
          ? 'border-forest-300 bg-forest-50'
          : 'border-amber-300 bg-amber-50'
      )}>
        <div className="flex items-start gap-3">
          {allRequiredChecked ? (
            <CheckCircle className="w-6 h-6 text-forest-600 flex-shrink-0" />
          ) : (
            <XCircle className="w-6 h-6 text-amber-600 flex-shrink-0" />
          )}
          <div>
            <p className={cn(
              'font-bold text-base mb-1',
              allRequiredChecked ? 'text-forest-800' : 'text-amber-800'
            )}>
              {allRequiredChecked
                ? 'Validation documentée'
                : `Validation incomplète — ${requiredItems.length - checkedRequired} étape(s) obligatoire(s) manquante(s)`}
            </p>
            <p className={cn(
              'text-sm',
              allRequiredChecked ? 'text-forest-700' : 'text-amber-700'
            )}>
              {allRequiredChecked
                ? 'Mélange documenté — Appliquer uniquement selon l\'étiquette homologuée et sous validation d\'un responsable technique agronome. Ce document ne constitue pas une autorisation.'
                : 'Ne pas recommander ni appliquer ce mélange avant d\'avoir complété toutes les étapes obligatoires.'}
            </p>
          </div>
        </div>
      </div>

      {/* Print button */}
      <button
        onClick={() => window.print()}
        className="flex items-center gap-2 px-5 py-2.5 bg-graphite-700 text-white rounded-lg text-sm font-semibold hover:bg-graphite-800 no-print"
      >
        <Printer className="w-4 h-4" />
        Imprimer la checklist
      </button>
    </div>
  );
}
