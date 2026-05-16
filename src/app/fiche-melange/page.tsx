'use client';

import { useState } from 'react';
import DisclaimerBanner from '@/components/ui/DisclaimerBanner';
import { FileText, Printer, Download, Calendar, User, MapPin, Leaf, FlaskConical } from 'lucide-react';

interface FicheData {
  date: string;
  technician: string;
  client: string;
  farm: string;
  crop: string;
  crop_stage: string;
  products: string;
  active_ingredients: string;
  formulations: string;
  moa_groups: string;
  objective: string;
  water_ph: string;
  water_hardness: string;
  water_volume: string;
  temperature: string;
  humidity: string;
  documents_verified: string[];
  jar_test_done: boolean;
  decision: 'non_evalue' | 'a_verifier' | 'risque_eleve' | 'documente_sous_reserve';
  notes: string;
  signature: string;
}

const defaultFiche: FicheData = {
  date: new Date().toISOString().split('T')[0],
  technician: '',
  client: '',
  farm: '',
  crop: '',
  crop_stage: '',
  products: '',
  active_ingredients: '',
  formulations: '',
  moa_groups: '',
  objective: '',
  water_ph: '',
  water_hardness: '',
  water_volume: '',
  temperature: '',
  humidity: '',
  documents_verified: [],
  jar_test_done: false,
  decision: 'non_evalue',
  notes: '',
  signature: '',
};

const documentOptions = [
  'Étiquette ONSSA lue',
  'FDS consultée',
  'Fiche technique consultée',
  'Homologation ONSSA vérifiée',
  'Jar test réalisé',
  'Validation responsable technique',
];

const decisionConfig = {
  non_evalue: { label: 'Non évalué', color: 'bg-graphite-100 text-graphite-700', border: 'border-graphite-300' },
  a_verifier: { label: 'À vérifier', color: 'bg-amber-100 text-amber-800', border: 'border-amber-300' },
  risque_eleve: { label: '⚠ Risque élevé — ne pas recommander', color: 'bg-red-100 text-red-800', border: 'border-red-300' },
  documente_sous_reserve: { label: 'Documenté sous réserve de validation', color: 'bg-forest-100 text-forest-800', border: 'border-forest-300' },
};

export default function FicheMelangePage() {
  const [fiche, setFiche] = useState<FicheData>(defaultFiche);
  const [showPrint, setShowPrint] = useState(false);

  const toggleDoc = (doc: string) => {
    setFiche((prev) => ({
      ...prev,
      documents_verified: prev.documents_verified.includes(doc)
        ? prev.documents_verified.filter((d) => d !== doc)
        : [...prev.documents_verified, doc],
    }));
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(fiche, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fiche-melange-${fiche.date}-${fiche.client || 'client'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const decisionInfo = decisionConfig[fiche.decision];

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4 no-print">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FileText className="w-5 h-5 text-graphite-600" />
            <h1 className="text-xl font-bold text-graphite-900">Fiche Mélange PDF</h1>
          </div>
          <p className="text-sm text-graphite-500">
            Générer une fiche documentée, imprimable et exportable pour le terrain
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleExportJSON}
            className="flex items-center gap-2 px-4 py-2 border border-graphite-200 bg-white text-graphite-600 rounded-lg text-sm font-medium hover:bg-graphite-50"
          >
            <Download className="w-4 h-4" />
            JSON
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-graphite-800 text-white rounded-lg text-sm font-semibold hover:bg-graphite-900"
          >
            <Printer className="w-4 h-4" />
            Imprimer
          </button>
        </div>
      </div>

      <DisclaimerBanner variant="compact" className="no-print" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 no-print">
        {/* Form */}
        <div className="space-y-5">
          {/* Identity */}
          <div className="card p-5 space-y-4">
            <h2 className="text-sm font-bold text-graphite-700 flex items-center gap-2">
              <User className="w-4 h-4" /> Identification
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Date</label>
                <input type="date" value={fiche.date} onChange={(e) => setFiche({ ...fiche, date: e.target.value })}
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Technicien</label>
                <input type="text" value={fiche.technician} onChange={(e) => setFiche({ ...fiche, technician: e.target.value })}
                  placeholder="Nom du technicien"
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Client</label>
                <input type="text" value={fiche.client} onChange={(e) => setFiche({ ...fiche, client: e.target.value })}
                  placeholder="Nom du client / coopérative"
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Ferme / Parcelle</label>
                <input type="text" value={fiche.farm} onChange={(e) => setFiche({ ...fiche, farm: e.target.value })}
                  placeholder="Nom ou référence"
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
              </div>
            </div>
          </div>

          {/* Cultural */}
          <div className="card p-5 space-y-3">
            <h2 className="text-sm font-bold text-graphite-700 flex items-center gap-2">
              <Leaf className="w-4 h-4" /> Contexte cultural
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Culture</label>
                <input type="text" value={fiche.crop} onChange={(e) => setFiche({ ...fiche, crop: e.target.value })}
                  placeholder="ex. Tomate, Agrumes..."
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Stade cultural</label>
                <input type="text" value={fiche.crop_stage} onChange={(e) => setFiche({ ...fiche, crop_stage: e.target.value })}
                  placeholder="ex. fructification, floraison..."
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-graphite-500 mb-1">Objectif du traitement</label>
              <input type="text" value={fiche.objective} onChange={(e) => setFiche({ ...fiche, objective: e.target.value })}
                placeholder="ex. Curatif Botrytis + préventif oïdium"
                className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
            </div>
          </div>

          {/* Products */}
          <div className="card p-5 space-y-3">
            <h2 className="text-sm font-bold text-graphite-700 flex items-center gap-2">
              <FlaskConical className="w-4 h-4" /> Produits du mélange
            </h2>
            <div>
              <label className="block text-xs font-semibold text-graphite-500 mb-1">Produits commerciaux (un par ligne)</label>
              <textarea value={fiche.products} onChange={(e) => setFiche({ ...fiche, products: e.target.value })}
                placeholder="ex. SCORE 250 EC — 0.5 L/ha&#10;CABRIO TOP — 2 kg/ha"
                rows={3}
                className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 resize-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-graphite-500 mb-1">Matières actives</label>
              <input type="text" value={fiche.active_ingredients} onChange={(e) => setFiche({ ...fiche, active_ingredients: e.target.value })}
                placeholder="ex. Difénoconazole + Pyraclostrobine + Métirame"
                className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Formulations</label>
                <input type="text" value={fiche.formulations} onChange={(e) => setFiche({ ...fiche, formulations: e.target.value })}
                  placeholder="ex. EC + WG"
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Groupes FRAC/IRAC/HRAC</label>
                <input type="text" value={fiche.moa_groups} onChange={(e) => setFiche({ ...fiche, moa_groups: e.target.value })}
                  placeholder="ex. FRAC 3 + FRAC 11 + FRAC M"
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
              </div>
            </div>
          </div>

          {/* Conditions */}
          <div className="card p-5 space-y-3">
            <h2 className="text-sm font-bold text-graphite-700">Conditions d&apos;application</h2>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">pH eau</label>
                <input type="text" value={fiche.water_ph} onChange={(e) => setFiche({ ...fiche, water_ph: e.target.value })}
                  placeholder="ex. 7.2"
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Dureté eau</label>
                <input type="text" value={fiche.water_hardness} onChange={(e) => setFiche({ ...fiche, water_hardness: e.target.value })}
                  placeholder="ex. modérée"
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Volume (L/ha)</label>
                <input type="text" value={fiche.water_volume} onChange={(e) => setFiche({ ...fiche, water_volume: e.target.value })}
                  placeholder="ex. 400"
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Température (°C)</label>
                <input type="text" value={fiche.temperature} onChange={(e) => setFiche({ ...fiche, temperature: e.target.value })}
                  placeholder="ex. 24°C"
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Humidité (%)</label>
                <input type="text" value={fiche.humidity} onChange={(e) => setFiche({ ...fiche, humidity: e.target.value })}
                  placeholder="ex. 65%"
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
              </div>
            </div>
          </div>

          {/* Documents + Decision */}
          <div className="card p-5 space-y-4">
            <h2 className="text-sm font-bold text-graphite-700">Documents & Décision</h2>
            <div>
              <label className="block text-xs font-semibold text-graphite-500 mb-2">Documents vérifiés</label>
              <div className="space-y-1.5">
                {documentOptions.map((doc) => (
                  <label key={doc} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={fiche.documents_verified.includes(doc)}
                      onChange={() => toggleDoc(doc)}
                      className="w-4 h-4 rounded accent-forest-600" />
                    <span className="text-sm text-graphite-700">{doc}</span>
                  </label>
                ))}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={fiche.jar_test_done}
                    onChange={(e) => setFiche({ ...fiche, jar_test_done: e.target.checked })}
                    className="w-4 h-4 rounded accent-forest-600" />
                  <span className="text-sm font-semibold text-graphite-700">Jar test réalisé avec résultat acceptable</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-graphite-500 mb-2">Décision finale</label>
              <div className="space-y-1.5">
                {Object.entries(decisionConfig).map(([key, config]) => (
                  <label key={key} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="decision" value={key}
                      checked={fiche.decision === key}
                      onChange={() => setFiche({ ...fiche, decision: key as FicheData['decision'] })}
                      className="accent-forest-600" />
                    <span className={`text-sm font-medium px-2 py-0.5 rounded ${config.color}`}>
                      {config.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-graphite-500 mb-1">Notes / observations</label>
              <textarea value={fiche.notes} onChange={(e) => setFiche({ ...fiche, notes: e.target.value })}
                placeholder="Observations terrain, alertes spécifiques, conditions particulières..."
                rows={3}
                className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400 resize-none" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-graphite-500 mb-1">Signature responsable technique</label>
              <input type="text" value={fiche.signature} onChange={(e) => setFiche({ ...fiche, signature: e.target.value })}
                placeholder="Nom et qualité du responsable"
                className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400" />
            </div>
          </div>
        </div>

        {/* Preview */}
        <div>
          <h2 className="text-sm font-bold text-graphite-500 uppercase tracking-wider mb-3">Aperçu de la fiche</h2>
          <div className="card border-2 border-graphite-300 p-6 space-y-4 text-sm">
            <div className="text-center border-b border-graphite-200 pb-4">
              <p className="text-xs font-bold text-forest-700 uppercase tracking-widest">PhytoMix Lab Maroc</p>
              <p className="text-lg font-bold text-graphite-900 mt-1">FICHE MÉLANGE EN CUVE</p>
              <p className="text-xs text-graphite-500 mt-1">Document d&apos;aide à la décision — Usage terrain</p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div><span className="font-bold">Date :</span> {fiche.date || '—'}</div>
              <div><span className="font-bold">Technicien :</span> {fiche.technician || '—'}</div>
              <div><span className="font-bold">Client :</span> {fiche.client || '—'}</div>
              <div><span className="font-bold">Ferme :</span> {fiche.farm || '—'}</div>
            </div>

            <div className="border-t border-graphite-200 pt-3">
              <p className="font-bold text-graphite-700 mb-2 text-xs uppercase tracking-wider">Contexte cultural</p>
              <div className="grid grid-cols-2 gap-1 text-xs">
                <div><span className="font-bold">Culture :</span> {fiche.crop || '—'}</div>
                <div><span className="font-bold">Stade :</span> {fiche.crop_stage || '—'}</div>
                <div className="col-span-2"><span className="font-bold">Objectif :</span> {fiche.objective || '—'}</div>
              </div>
            </div>

            <div className="border-t border-graphite-200 pt-3">
              <p className="font-bold text-graphite-700 mb-2 text-xs uppercase tracking-wider">Produits</p>
              <div className="space-y-1 text-xs">
                <div><span className="font-bold">Produits :</span> {fiche.products || '—'}</div>
                <div><span className="font-bold">Matières actives :</span> {fiche.active_ingredients || '—'}</div>
                <div><span className="font-bold">Formulations :</span> {fiche.formulations || '—'}</div>
                <div><span className="font-bold">Groupes MoA :</span> {fiche.moa_groups || '—'}</div>
              </div>
            </div>

            <div className="border-t border-graphite-200 pt-3">
              <p className="font-bold text-graphite-700 mb-2 text-xs uppercase tracking-wider">Conditions</p>
              <div className="grid grid-cols-3 gap-1 text-xs">
                <div><span className="font-bold">pH :</span> {fiche.water_ph || '—'}</div>
                <div><span className="font-bold">Dureté :</span> {fiche.water_hardness || '—'}</div>
                <div><span className="font-bold">Volume :</span> {fiche.water_volume ? `${fiche.water_volume} L/ha` : '—'}</div>
                <div><span className="font-bold">Temp. :</span> {fiche.temperature ? `${fiche.temperature}°C` : '—'}</div>
                <div><span className="font-bold">Humidité :</span> {fiche.humidity ? `${fiche.humidity}%` : '—'}</div>
              </div>
            </div>

            {fiche.documents_verified.length > 0 && (
              <div className="border-t border-graphite-200 pt-3">
                <p className="font-bold text-graphite-700 mb-1 text-xs uppercase tracking-wider">Documents vérifiés</p>
                <div className="space-y-0.5">
                  {fiche.documents_verified.map((d) => (
                    <p key={d} className="text-xs text-forest-700">✓ {d}</p>
                  ))}
                  <p className={`text-xs font-bold ${fiche.jar_test_done ? 'text-forest-700' : 'text-red-600'}`}>
                    {fiche.jar_test_done ? '✓' : '✗'} Jar test réalisé
                  </p>
                </div>
              </div>
            )}

            <div className={`border-2 rounded-lg p-3 ${decisionInfo.border} ${decisionInfo.color}`}>
              <p className="font-bold text-xs uppercase tracking-wider mb-0.5">Décision</p>
              <p className="font-semibold text-sm">{decisionInfo.label}</p>
            </div>

            {fiche.notes && (
              <div className="border-t border-graphite-200 pt-3">
                <p className="font-bold text-xs uppercase tracking-wider text-graphite-600 mb-1">Notes</p>
                <p className="text-xs text-graphite-700">{fiche.notes}</p>
              </div>
            )}

            <div className="border-t border-graphite-300 pt-4">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-graphite-500 font-bold">Signature responsable technique</p>
                  <p className="text-xs text-graphite-700 mt-1">{fiche.signature || '_________________________'}</p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded p-2">
              <p className="text-xs text-amber-700 italic leading-relaxed">
                Ce document est une aide à la décision. Il ne constitue pas une autorisation d&apos;usage. L&apos;étiquette homologuée ONSSA, la FDS et le jar test priment toujours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
