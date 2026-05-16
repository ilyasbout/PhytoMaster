'use client';

import { useState } from 'react';
import DisclaimerBanner from '@/components/ui/DisclaimerBanner';
import { ArrowUpDown, Download, Upload, FileJson, AlertTriangle, Check } from 'lucide-react';
import activeIngredientsData from '@/data/activeIngredients.json';
import commercialProductsData from '@/data/commercialProducts.json';
import formulationsData from '@/data/formulations.json';

export default function ImportExportPage() {
  const [importText, setImportText] = useState('');
  const [importType, setImportType] = useState<'activeIngredients' | 'commercialProducts'>('activeIngredients');
  const [importStatus, setImportStatus] = useState<null | { success: boolean; message: string }>(null);

  const exportData = (dataType: string) => {
    let data: object;
    let filename: string;
    switch (dataType) {
      case 'activeIngredients':
        data = activeIngredientsData;
        filename = 'phytomix-matieres-actives.json';
        break;
      case 'commercialProducts':
        data = commercialProductsData;
        filename = 'phytomix-produits-commerciaux.json';
        break;
      case 'formulations':
        data = formulationsData;
        filename = 'phytomix-formulations.json';
        break;
      default:
        data = { activeIngredients: activeIngredientsData, commercialProducts: commercialProductsData, formulations: formulationsData };
        filename = 'phytomix-database-complete.json';
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(importText);
      if (!Array.isArray(parsed)) {
        setImportStatus({ success: false, message: 'Erreur : le fichier doit être un tableau JSON (Array).' });
        return;
      }
      if (importType === 'activeIngredients') {
        const required = ['id', 'name_fr', 'category', 'moa_system', 'moa_group'];
        const missing = required.filter((f) => !parsed[0] || !(f in parsed[0]));
        if (missing.length > 0) {
          setImportStatus({ success: false, message: `Champs manquants : ${missing.join(', ')}` });
          return;
        }
      }
      setImportStatus({ success: true, message: `Validation réussie — ${parsed.length} entrée(s) détectée(s). Note : l'import dans la base nécessite un backend ou un fichier JSON mis à jour manuellement.` });
    } catch {
      setImportStatus({ success: false, message: 'Erreur JSON : vérifier la syntaxe du fichier.' });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <ArrowUpDown className="w-5 h-5 text-graphite-600" />
          <h1 className="text-xl font-bold text-graphite-900">Import / Export</h1>
        </div>
        <p className="text-sm text-graphite-500">
          Importer et exporter les données de matières actives et produits commerciaux
        </p>
      </div>

      <DisclaimerBanner variant="standard" />

      {/* Export section */}
      <div className="card p-5">
        <h2 className="text-sm font-bold text-graphite-700 mb-4 flex items-center gap-2">
          <Download className="w-4 h-4" /> Export des données
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { key: 'activeIngredients', label: 'Matières actives', desc: `${activeIngredientsData.length} entrées`, icon: '⚗️' },
            { key: 'commercialProducts', label: 'Produits commerciaux', desc: `${commercialProductsData.length} entrées`, icon: '📦' },
            { key: 'formulations', label: 'Formulations', desc: `${formulationsData.length} types`, icon: '🧪' },
            { key: 'all', label: 'Base complète', desc: 'Tout exporter en un fichier', icon: '💾' },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => exportData(item.key)}
              className="flex items-center gap-3 p-4 border border-graphite-200 rounded-xl bg-white hover:bg-graphite-50 hover:border-forest-300 transition-all text-left group"
            >
              <span className="text-2xl">{item.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-graphite-800 group-hover:text-forest-700">{item.label}</p>
                <p className="text-xs text-graphite-500">{item.desc}</p>
              </div>
              <FileJson className="w-4 h-4 text-graphite-400 group-hover:text-forest-600" />
            </button>
          ))}
        </div>
      </div>

      {/* Import section */}
      <div className="card p-5">
        <h2 className="text-sm font-bold text-graphite-700 mb-1 flex items-center gap-2">
          <Upload className="w-4 h-4" /> Import JSON — Validation
        </h2>
        <p className="text-xs text-graphite-500 mb-4">
          Coller le contenu JSON ici pour valider la structure avant import manuel dans les fichiers /data.
        </p>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-graphite-500 mb-2">Type de données</label>
            <div className="flex gap-2">
              {[
                { key: 'activeIngredients', label: 'Matières actives' },
                { key: 'commercialProducts', label: 'Produits commerciaux' },
              ].map((t) => (
                <button
                  key={t.key}
                  onClick={() => setImportType(t.key as typeof importType)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    importType === t.key
                      ? 'bg-forest-700 text-white border-forest-700'
                      : 'bg-white text-graphite-600 border-graphite-200 hover:bg-graphite-50'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <textarea
            value={importText}
            onChange={(e) => { setImportText(e.target.value); setImportStatus(null); }}
            placeholder='Coller le JSON ici...\n[\n  {\n    "id": "ma-xxx",\n    "name_fr": "...",\n    ...\n  }\n]'
            rows={10}
            className="w-full px-4 py-3 border border-graphite-200 rounded-lg text-xs font-mono bg-graphite-50 focus:outline-none focus:ring-2 focus:ring-forest-400 resize-y"
          />

          {importStatus && (
            <div className={`flex items-start gap-2 p-3 rounded-lg border ${
              importStatus.success
                ? 'bg-forest-50 border-forest-200 text-forest-700'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}>
              {importStatus.success ? <Check className="w-4 h-4 flex-shrink-0 mt-0.5" /> : <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />}
              <p className="text-sm">{importStatus.message}</p>
            </div>
          )}

          <button
            onClick={handleImport}
            disabled={!importText.trim()}
            className="flex items-center gap-2 px-5 py-2.5 bg-forest-700 text-white rounded-lg text-sm font-semibold hover:bg-forest-800 disabled:opacity-50"
          >
            <Upload className="w-4 h-4" />
            Valider la structure JSON
          </button>
        </div>
      </div>

      {/* Structure references */}
      <div className="card p-5">
        <h2 className="text-sm font-bold text-graphite-700 mb-4">Structures JSON de référence</h2>
        <div className="space-y-4">
          <div>
            <p className="text-xs font-bold text-graphite-500 uppercase tracking-wider mb-2">Matière active (activeIngredient)</p>
            <pre className="text-xs bg-graphite-900 text-graphite-100 p-4 rounded-lg overflow-x-auto leading-relaxed">
{`{
  "id": "ma-xxx",
  "name_fr": "Nom français",
  "name_en": "English name",
  "category": "Insecticide|Fongicide|Herbicide|Acaricide",
  "moa_system": "IRAC|FRAC|HRAC|N/A",
  "moa_group": "4A",
  "moa_description": "Description du mode d'action",
  "chemical_family": "Famille chimique",
  "resistance_risk": "Faible|Moyen|Élevé|À vérifier",
  "systemicity": "Systémique|Contact|...",
  "main_target_groups": ["Pucerons", "..."],
  "formulation_types_possible": ["EC", "SC", "..."],
  "notes": "Notes et alertes",
  "source_status": "verified_moa|pending_verification|onssa_verified|product_label_verified",
  "sources": [
    {
      "type": "moa_reference",
      "url": "https://...",
      "date": "2024-01",
      "label": "FRAC Code List"
    }
  ],
  "last_verified_date": "2024-01-01",
  "morocco_note": "Note spécifique Maroc"
}`}
            </pre>
          </div>

          <div>
            <p className="text-xs font-bold text-graphite-500 uppercase tracking-wider mb-2">Produit commercial (commercialProduct)</p>
            <pre className="text-xs bg-graphite-900 text-graphite-100 p-4 rounded-lg overflow-x-auto leading-relaxed">
{`{
  "id": "cp-xxx",
  "trade_name": "NOM COMMERCIAL",
  "holder": "Titulaire AMM",
  "supplier": "Fournisseur",
  "category": "Insecticide|Fongicide|...",
  "active_ingredients": [
    { "name": "Matière active", "concentration": "25", "unit": "%" }
  ],
  "formulation_type": "EC",
  "onssa_registration_number": "N° AMM ONSSA",
  "morocco_status": "verified|pending|expired_unknown|to_verify",
  "authorized_uses": [
    {
      "crop": "Tomate",
      "target": "Botrytis",
      "dose": "1.5",
      "dose_unit": "L/ha",
      "phi_dar": "3 jours",
      "max_applications": 3,
      "remarks": "",
      "source": "Étiquette ONSSA [numéro]"
    }
  ],
  "label_file_url": null,
  "sds_file_url": null,
  "technical_sheet_url": null,
  "last_verified_date": "2024-01-01",
  "verification_notes": "Source et date de vérification"
}`}
            </pre>
          </div>
        </div>
      </div>

      {/* Important notes */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
        <h3 className="font-bold text-amber-800 flex items-center gap-2 mb-3">
          <AlertTriangle className="w-4 h-4" />
          Règles strictes pour l&apos;import de données
        </h3>
        <ul className="space-y-1.5 text-sm text-amber-700">
          {[
            'Ne jamais importer des homologations ONSSA sans source documentée officielle.',
            'Ne jamais renseigner des doses, cultures, cibles ou DAR/PHI sans validation étiquette ONSSA.',
            'Chaque donnée sensible doit avoir un champ "source" avec URL ou référence documentaire.',
            'Les données non vérifiées doivent avoir le statut "to_verify" ou "pending_verification".',
            'Ne pas copier des données d\'autres pays — les homologations sont nationales.',
            'L\'import ne remplace pas la vérification directe sur l\'index ONSSA officiel.',
          ].map((rule, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="font-bold text-amber-600 mt-0.5 flex-shrink-0">{i + 1}.</span>
              {rule}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
