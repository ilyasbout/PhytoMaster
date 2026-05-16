'use client';

import { useState } from 'react';
import type { CommercialProduct, TankMixInput, TankMixAnalysis } from '@/lib/types';
import ScoreDisplay from '@/components/features/ScoreDisplay';
import DisclaimerBanner from '@/components/ui/DisclaimerBanner';
import { analyzeTankMix } from '@/lib/tankMixAnalyzer';
import commercialProductsData from '@/data/commercialProducts.json';
import { FlaskConical, Play, RotateCcw, Info } from 'lucide-react';

const products = commercialProductsData as CommercialProduct[];

const defaultInput: TankMixInput = {
  products: [],
  adjuvant: '',
  crop: '',
  target: '',
  crop_stage: '',
  water_ph: 7.0,
  water_hardness: 'moderee',
  water_ec: undefined,
  temperature: 22,
  humidity: 60,
  water_volume: 400,
  sprayer_type: 'Pulvérisateur à rampe',
  objective: 'curatif',
  pest_pressure: 'moyenne',
};

export default function TankMixPage() {
  const [input, setInput] = useState<TankMixInput>(defaultInput);
  const [analysis, setAnalysis] = useState<TankMixAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const selectedProducts = products.filter((p) => input.products.includes(p.id));

  const toggleProduct = (id: string) => {
    setInput((prev) => ({
      ...prev,
      products: prev.products.includes(id)
        ? prev.products.filter((pid) => pid !== id)
        : [...prev.products, id],
    }));
    setAnalysis(null);
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const result = analyzeTankMix(selectedProducts, input);
      setAnalysis(result);
      setIsAnalyzing(false);
      setTimeout(() => {
        document.getElementById('analysis-results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }, 600);
  };

  const handleReset = () => {
    setInput(defaultInput);
    setAnalysis(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FlaskConical className="w-5 h-5 text-forest-600" />
            <h1 className="text-xl font-bold text-graphite-900">Tank Mix Analyzer</h1>
          </div>
          <p className="text-sm text-graphite-500">
            Analyse de mélange en cuve — 5 scores indépendants — Résultat indicatif uniquement
          </p>
        </div>
        <button onClick={handleReset} className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-graphite-500 hover:text-graphite-700 border border-graphite-200 rounded-lg hover:bg-graphite-50">
          <RotateCcw className="w-3.5 h-3.5" />
          Réinitialiser
        </button>
      </div>

      <DisclaimerBanner variant="critical" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="space-y-5">
          {/* Product selection */}
          <div className="card p-5">
            <h2 className="text-sm font-bold text-graphite-700 mb-3 flex items-center gap-2">
              <span className="w-5 h-5 bg-forest-700 text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
              Sélectionner les produits (max. 4)
            </h2>
            <div className="space-y-2">
              {products.map((p) => {
                const selected = input.products.includes(p.id);
                return (
                  <button
                    key={p.id}
                    onClick={() => toggleProduct(p.id)}
                    disabled={!selected && input.products.length >= 4}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg border text-left transition-all ${
                      selected
                        ? 'bg-forest-50 border-forest-300 ring-1 ring-forest-300'
                        : 'bg-white border-graphite-200 hover:bg-graphite-50 disabled:opacity-40'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 ${selected ? 'bg-forest-600 border-forest-600' : 'border-graphite-300'}`}>
                      {selected && <span className="text-white text-xs">✓</span>}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-graphite-800 truncate">{p.trade_name}</p>
                      <p className="text-xs text-graphite-500 truncate">
                        {p.active_ingredients.map((ai) => ai.name).join(' + ')} — {p.formulation_type}
                      </p>
                    </div>
                    <span className={`badge text-xs flex-shrink-0 ${p.morocco_status === 'to_verify' ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-forest-100 text-forest-700 border-forest-200'}`}>
                      {p.morocco_status === 'to_verify' ? 'À vérifier' : 'Vérifié'}
                    </span>
                  </button>
                );
              })}
            </div>

            {input.products.length > 0 && (
              <div className="mt-3 p-2 bg-forest-50 border border-forest-200 rounded-lg">
                <p className="text-xs text-forest-700 font-medium">
                  {input.products.length} produit(s) sélectionné(s) :{' '}
                  {selectedProducts.map((p) => p.trade_name).join(', ')}
                </p>
              </div>
            )}
          </div>

          {/* Adjuvant */}
          <div className="card p-5">
            <h2 className="text-sm font-bold text-graphite-700 mb-3 flex items-center gap-2">
              <span className="w-5 h-5 bg-forest-700 text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
              Adjuvant (optionnel)
            </h2>
            <input
              type="text"
              value={input.adjuvant}
              onChange={(e) => setInput({ ...input, adjuvant: e.target.value })}
              placeholder="ex. huile minérale, mouillant, anti-dérive..."
              className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400"
            />
          </div>

          {/* Context */}
          <div className="card p-5 space-y-4">
            <h2 className="text-sm font-bold text-graphite-700 flex items-center gap-2">
              <span className="w-5 h-5 bg-forest-700 text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>
              Contexte cultural
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Culture *</label>
                <input
                  type="text"
                  value={input.crop}
                  onChange={(e) => setInput({ ...input, crop: e.target.value })}
                  placeholder="ex. Tomate, Agrumes..."
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Cible *</label>
                <input
                  type="text"
                  value={input.target}
                  onChange={(e) => setInput({ ...input, target: e.target.value })}
                  placeholder="ex. Botrytis, Aleurodes..."
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-graphite-500 mb-1">Stade cultural</label>
              <input
                type="text"
                value={input.crop_stage}
                onChange={(e) => setInput({ ...input, crop_stage: e.target.value })}
                placeholder="ex. floraison, jeunes plants, stress hydrique, fructification..."
                className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Objectif</label>
                <select
                  value={input.objective}
                  onChange={(e) => setInput({ ...input, objective: e.target.value as TankMixInput['objective'] })}
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-forest-400"
                >
                  <option value="preventif">Préventif</option>
                  <option value="curatif">Curatif</option>
                  <option value="nettoyage">Nettoyage végétal</option>
                  <option value="stress">Anti-stress</option>
                  <option value="nutrition">Nutrition foliaire</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Pression ravageur</label>
                <select
                  value={input.pest_pressure}
                  onChange={(e) => setInput({ ...input, pest_pressure: e.target.value as TankMixInput['pest_pressure'] })}
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-forest-400"
                >
                  <option value="faible">Faible</option>
                  <option value="moyenne">Moyenne</option>
                  <option value="forte">Forte</option>
                </select>
              </div>
            </div>
          </div>

          {/* Water conditions */}
          <div className="card p-5 space-y-4">
            <h2 className="text-sm font-bold text-graphite-700 flex items-center gap-2">
              <span className="w-5 h-5 bg-forest-700 text-white rounded-full flex items-center justify-center text-xs font-bold">4</span>
              Qualité de l&apos;eau
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">
                  pH eau ({input.water_ph})
                </label>
                <input
                  type="range"
                  min="4" max="10" step="0.1"
                  value={input.water_ph}
                  onChange={(e) => setInput({ ...input, water_ph: parseFloat(e.target.value) })}
                  className="w-full accent-forest-600"
                />
                <div className="flex justify-between text-xs text-graphite-400 mt-0.5">
                  <span>Acide (4)</span><span>Neutre (7)</span><span>Alcalin (10)</span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">Dureté eau</label>
                <select
                  value={input.water_hardness}
                  onChange={(e) => setInput({ ...input, water_hardness: e.target.value as TankMixInput['water_hardness'] })}
                  className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-forest-400"
                >
                  <option value="douce">Douce (0-150 mg/L)</option>
                  <option value="moderee">Modérée (150-300 mg/L)</option>
                  <option value="dure">Dure (300-500 mg/L)</option>
                  <option value="tres_dure">Très dure (&gt;500 mg/L)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-graphite-500 mb-1">
                Volume eau (L/ha) : {input.water_volume} L
              </label>
              <input
                type="range"
                min="100" max="1000" step="50"
                value={input.water_volume}
                onChange={(e) => setInput({ ...input, water_volume: parseInt(e.target.value) })}
                className="w-full accent-forest-600"
              />
              <div className="flex justify-between text-xs text-graphite-400 mt-0.5">
                <span>100L</span><span>400L</span><span>1000L</span>
              </div>
            </div>
          </div>

          {/* Conditions */}
          <div className="card p-5 space-y-4">
            <h2 className="text-sm font-bold text-graphite-700 flex items-center gap-2">
              <span className="w-5 h-5 bg-forest-700 text-white rounded-full flex items-center justify-center text-xs font-bold">5</span>
              Conditions terrain
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">
                  Température (°C) : {input.temperature}°C
                </label>
                <input
                  type="range"
                  min="5" max="45" step="1"
                  value={input.temperature}
                  onChange={(e) => setInput({ ...input, temperature: parseInt(e.target.value) })}
                  className="w-full accent-forest-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-graphite-500 mb-1">
                  Humidité (%) : {input.humidity}%
                </label>
                <input
                  type="range"
                  min="10" max="100" step="5"
                  value={input.humidity}
                  onChange={(e) => setInput({ ...input, humidity: parseInt(e.target.value) })}
                  className="w-full accent-forest-600"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-graphite-500 mb-1">Type de pulvérisateur</label>
              <input
                type="text"
                value={input.sprayer_type}
                onChange={(e) => setInput({ ...input, sprayer_type: e.target.value })}
                placeholder="ex. rampe, dos, canon, drone..."
                className="w-full px-3 py-2 border border-graphite-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-400"
              />
            </div>
          </div>

          {/* Analyze button */}
          <button
            onClick={handleAnalyze}
            disabled={input.products.length === 0 || isAnalyzing}
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-forest-700 text-white rounded-xl font-bold text-sm hover:bg-forest-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyse en cours...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Lancer l&apos;analyse
              </>
            )}
          </button>

          {input.products.length === 0 && (
            <div className="flex items-center gap-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3">
              <Info className="w-3.5 h-3.5 flex-shrink-0" />
              Sélectionner au moins un produit pour lancer l&apos;analyse.
            </div>
          )}
        </div>

        {/* Results */}
        <div id="analysis-results">
          {analysis ? (
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-graphite-700 flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-forest-600" />
                Résultats de l&apos;analyse
              </h2>
              <ScoreDisplay analysis={analysis} />
            </div>
          ) : (
            <div className="card p-10 text-center border-dashed border-2">
              <FlaskConical className="w-12 h-12 text-graphite-200 mx-auto mb-4" />
              <p className="text-graphite-400 font-medium">Résultats de l&apos;analyse</p>
              <p className="text-xs text-graphite-300 mt-2 max-w-xs mx-auto">
                Sélectionnez les produits, renseignez les conditions, puis lancez l&apos;analyse.
              </p>
              <div className="mt-6 text-left space-y-2 max-w-xs mx-auto">
                {[
                  'Conformité réglementaire ONSSA',
                  'Compatibilité physique probable',
                  'Risque phytotoxicité',
                  'Risque résistance FRAC/IRAC/HRAC',
                  'Risque contexte terrain',
                ].map((s, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-graphite-400">
                    <div className="w-4 h-4 bg-graphite-100 rounded flex-shrink-0" />
                    {s}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
