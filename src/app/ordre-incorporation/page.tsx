import { ListOrdered, AlertTriangle, Droplets, Wind, Beaker } from 'lucide-react';
import DisclaimerBanner from '@/components/ui/DisclaimerBanner';

const steps = [
  {
    order: 1,
    action: 'Remplir la cuve à 50–70% du volume final',
    detail: "Utiliser de l'eau propre, de qualité connue (pH, dureté). Démarrer l'agitation.",
    icon: Droplets,
    color: 'bg-blue-50 border-blue-200',
    iconColor: 'text-blue-600 bg-blue-100',
  },
  {
    order: 2,
    action: "Démarrer et maintenir l'agitation",
    detail: "L'agitation est essentielle tout au long du remplissage et jusqu'à l'application.",
    icon: Wind,
    color: 'bg-blue-50 border-blue-100',
    iconColor: 'text-blue-500 bg-blue-100',
  },
  {
    order: 3,
    action: "Correcteur pH si autorisé et nécessaire",
    detail: "Seulement si validé par l'étiquette. Vérifier le pH résultant avant d'ajouter les produits.",
    icon: Beaker,
    color: 'bg-amber-50 border-amber-100',
    iconColor: 'text-amber-600 bg-amber-100',
    optional: true,
  },
  { order: 4, formulation: 'WP', name: 'Poudres mouillables', color: 'bg-graphite-50 border-graphite-200', bar: 'bg-graphite-500' },
  { order: 5, formulation: 'WG', name: 'Granulés dispersibles', color: 'bg-graphite-50 border-graphite-200', bar: 'bg-graphite-500' },
  { order: 6, formulation: 'SG', name: 'Granulés solubles', color: 'bg-graphite-50 border-graphite-200', bar: 'bg-graphite-500' },
  { order: 7, formulation: 'SC', name: 'Suspensions concentrées', color: 'bg-purple-50 border-purple-200', bar: 'bg-purple-500' },
  { order: 8, formulation: 'CS', name: 'Suspensions de capsules', color: 'bg-purple-50 border-purple-200', bar: 'bg-purple-500' },
  { order: 9, formulation: 'SE', name: 'Suspo-émulsions', color: 'bg-purple-50 border-purple-200', bar: 'bg-purple-500' },
  { order: 10, formulation: 'EW', name: 'Émulsions huile/eau', color: 'bg-teal-50 border-teal-200', bar: 'bg-teal-500' },
  { order: 11, formulation: 'EC', name: 'Concentrés émulsifiables', color: 'bg-teal-50 border-teal-200', bar: 'bg-teal-500' },
  { order: 12, formulation: 'OD', name: 'Dispersions huileuses', color: 'bg-orange-50 border-orange-200', bar: 'bg-orange-500' },
  { order: 13, formulation: 'SL', name: 'Concentrés solubles', color: 'bg-forest-50 border-forest-200', bar: 'bg-forest-500' },
  {
    order: 14,
    action: 'Adjuvants / huiles / mouillants',
    detail: 'Généralement ajoutés en fin de remplissage, selon les instructions spécifiques de l\'étiquette de chaque adjuvant.',
    color: 'bg-olive-50 border-olive-200',
    iconColor: 'text-olive-600 bg-olive-100',
    optional: true,
  },
  {
    order: 15,
    action: 'Compléter le volume final d\'eau',
    detail: 'Maintenir l\'agitation. Vérifier l\'homogénéité visuelle de la bouillie.',
    icon: Droplets,
    color: 'bg-blue-50 border-blue-200',
    iconColor: 'text-blue-600 bg-blue-100',
  },
  {
    order: 16,
    action: 'Appliquer rapidement',
    detail: 'Ne pas laisser la bouillie reposer longtemps. Appliquer selon les conditions météo et le stade cultural validés.',
    color: 'bg-forest-50 border-forest-200',
    iconColor: 'text-forest-600 bg-forest-100',
  },
];

export default function OrdreIncorporationPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <ListOrdered className="w-5 h-5 text-olive-600" />
          <h1 className="text-xl font-bold text-graphite-900">Ordre d&apos;incorporation en cuve</h1>
        </div>
        <p className="text-sm text-graphite-500">
          Ordre général indicatif — L&apos;étiquette de chaque produit prime toujours sur cette règle générale.
        </p>
      </div>

      <DisclaimerBanner variant="standard" />

      {/* Critical disclaimer */}
      <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-red-800 text-sm mb-1">Règle fondamentale</p>
            <p className="text-sm text-red-700 leading-relaxed">
              L&apos;ordre exact peut <strong>changer selon l&apos;étiquette du produit</strong>. L&apos;étiquette prime toujours sur cette règle générale. Cet ordre est un guide pédagogique basé sur les bonnes pratiques agronomiques générales — il ne constitue pas une instruction d&apos;application officielle.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Steps */}
        <div className="space-y-2">
          <h2 className="text-sm font-bold text-graphite-500 uppercase tracking-wider mb-3">
            Séquence d&apos;incorporation
          </h2>
          {steps.map((step, i) => {
            const isFormulationStep = 'formulation' in step;
            return (
              <div
                key={i}
                className={`flex items-start gap-3 p-3 rounded-lg border ${step.color}`}
              >
                <div className="flex-shrink-0">
                  <div className="w-7 h-7 rounded-full bg-white border-2 border-graphite-200 flex items-center justify-center">
                    <span className="text-xs font-bold text-graphite-600">{step.order}</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  {isFormulationStep ? (
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-graphite-700 bg-white border border-graphite-200 px-2 py-0.5 rounded">
                        {step.formulation}
                      </span>
                      <span className="text-sm text-graphite-600">{step.name}</span>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm font-semibold text-graphite-800">
                        {step.action}
                        {'optional' in step && step.optional && (
                          <span className="ml-2 text-xs font-normal text-amber-600">(si applicable)</span>
                        )}
                      </p>
                      {'detail' in step && (
                        <p className="text-xs text-graphite-500 mt-0.5 leading-relaxed">{step.detail}</p>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Principles and tips */}
        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="text-sm font-bold text-graphite-700 mb-3">Principes généraux</h3>
            <ul className="space-y-2 text-sm text-graphite-600">
              {[
                'Les formulations pulvérulentes (WP, WG, SG) s\'incorporent en premier — elles nécessitent de l\'eau pour se disperser correctement.',
                'Les formulations liquides à base d\'huile (EC, OD) s\'incorporent après les formulations aqueuses pour éviter la déstabilisation.',
                'Les adjuvants huileux en fin, car ils peuvent perturber la dispersion des autres formulations s\'ajoutés trop tôt.',
                'Maintenir l\'agitation en continu — une suspension non agitée se sépare.',
                'Ne jamais mélanger des produits concentrés entre eux avant dilution dans la cuve.',
                'En cas de doute sur l\'ordre : faire un jar test à l\'échelle du bidon de 1L.',
              ].map((p, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-forest-500 rounded-full mt-1.5 flex-shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-5">
            <h3 className="text-sm font-bold text-graphite-700 mb-3">Le jar test — pourquoi et comment</h3>
            <div className="space-y-3 text-sm text-graphite-600">
              <p><strong>Pourquoi :</strong> Tester la compatibilité physique avant application à grande échelle. Éviter les surprises (floculation, séparation, précipitation) sur 50+ litres de bouillie.</p>
              <div>
                <p className="font-semibold text-graphite-700 mb-1">Protocole simplifié :</p>
                <ol className="space-y-1 list-decimal list-inside text-xs">
                  <li>Utiliser un bocal de 500mL à 1L transparent</li>
                  <li>Reproduire les proportions exactes du mélange à tester</li>
                  <li>Ajouter les produits dans l&apos;ordre prévu</li>
                  <li>Agiter doucement</li>
                  <li>Observer 30 minutes — noter : aspect, couleur, séparation, mousse, précipitation</li>
                  <li>Agiter à nouveau et observer</li>
                  <li>Si aspect homogène et stable → procéder prudemment</li>
                  <li>Si séparation, floculation, précipitation → ne pas utiliser</li>
                </ol>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-700">
                <strong>Le jar test ne confirme pas la compatibilité biologique</strong> — seulement l&apos;aspect physique. La phytotoxicité et l&apos;efficacité ne se testent pas en bocal.
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="text-sm font-bold text-graphite-700 mb-3">Mélanges à éviter systématiquement</h3>
            <div className="space-y-2">
              {[
                { combo: 'Soufre + huile minérale/végétale', risk: 'Phytotoxicité grave — brûlures', level: 'red' },
                { combo: 'Soufre + forte chaleur (>30°C)', risk: 'Phytotoxicité élevée', level: 'red' },
                { combo: 'EC + WP dans mauvais ordre', risk: 'Séparation physique', level: 'orange' },
                { combo: 'Glyphosate + eau très dure/alcaline', risk: 'Inactivation du glyphosate', level: 'orange' },
                { combo: 'Cuivre + fosétyl-Al', risk: 'Interactions complexes — vérifier FDS', level: 'orange' },
                { combo: '>3 produits en même cuve', risk: 'Risque interaction multiplié', level: 'orange' },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 p-2.5 rounded-lg border ${
                    item.level === 'red'
                      ? 'bg-red-50 border-red-200'
                      : 'bg-amber-50 border-amber-200'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${item.level === 'red' ? 'bg-red-500' : 'bg-amber-500'}`} />
                  <div className="min-w-0">
                    <p className={`text-xs font-semibold ${item.level === 'red' ? 'text-red-800' : 'text-amber-800'}`}>
                      {item.combo}
                    </p>
                    <p className={`text-xs ${item.level === 'red' ? 'text-red-600' : 'text-amber-600'}`}>
                      {item.risk}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
