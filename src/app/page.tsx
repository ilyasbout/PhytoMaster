import Link from 'next/link';
import {
  Atom,
  Package,
  FlaskConical,
  Shield,
  ClipboardCheck,
  FileText,
  ListOrdered,
  Layers,
  ArrowUpDown,
  TrendingUp,
  CheckCircle,
  Clock,
  ExternalLink,
  Leaf,
} from 'lucide-react';
import DisclaimerBanner from '@/components/ui/DisclaimerBanner';
import activeIngredients from '@/data/activeIngredients.json';
import commercialProducts from '@/data/commercialProducts.json';

const fracGroups = [...new Set(activeIngredients.filter((a) => a.moa_system === 'FRAC').map((a) => a.moa_group))];
const iracGroups = [...new Set(activeIngredients.filter((a) => a.moa_system === 'IRAC').map((a) => a.moa_group))];
const hracGroups = [...new Set(activeIngredients.filter((a) => a.moa_system === 'HRAC').map((a) => a.moa_group))];
const verifiedOnssa = commercialProducts.filter((p) => p.morocco_status === 'verified').length;
const pendingVerification = activeIngredients.filter((a) => a.source_status === 'pending_verification').length;

const stats = [
  { label: 'Matières actives', value: activeIngredients.length, icon: Atom, color: 'text-blue-600', bg: 'bg-blue-50', href: '/matieres-actives' },
  { label: 'Produits commerciaux', value: commercialProducts.length, icon: Package, color: 'text-purple-600', bg: 'bg-purple-50', href: '/produits' },
  { label: 'Groupes FRAC', value: fracGroups.length, icon: Shield, color: 'text-purple-600', bg: 'bg-purple-50', href: '/resistance' },
  { label: 'Groupes IRAC', value: iracGroups.length, icon: Shield, color: 'text-blue-600', bg: 'bg-blue-50', href: '/resistance' },
  { label: 'Groupes HRAC', value: hracGroups.length, icon: Shield, color: 'text-orange-600', bg: 'bg-orange-50', href: '/resistance' },
  { label: 'Données ONSSA vérifiées', value: verifiedOnssa, icon: CheckCircle, color: 'text-forest-600', bg: 'bg-forest-50', href: '/produits' },
  { label: 'En attente vérification', value: pendingVerification + commercialProducts.filter((p) => p.morocco_status === 'to_verify').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', href: '/produits' },
];

const modules = [
  {
    href: '/matieres-actives',
    title: 'Base Matières Actives',
    description: 'MoA FRAC/IRAC/HRAC, familles chimiques, risques de résistance, formulations possibles.',
    icon: Atom,
    color: 'border-blue-200 hover:border-blue-300',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    tag: 'Base de données',
  },
  {
    href: '/produits',
    title: 'Produits ONSSA',
    description: 'Catalogue des produits commerciaux avec statut d\'enregistrement marocain.',
    icon: Package,
    color: 'border-purple-200 hover:border-purple-300',
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    tag: 'Réglementaire',
  },
  {
    href: '/tank-mix',
    title: 'Tank Mix Analyzer',
    description: '5 scores : conformité, compatibilité physique, phytotoxicité, résistance, contexte terrain.',
    icon: FlaskConical,
    color: 'border-forest-200 hover:border-forest-300',
    iconBg: 'bg-forest-50',
    iconColor: 'text-forest-600',
    tag: 'Outil principal',
    highlight: true,
  },
  {
    href: '/ordre-incorporation',
    title: "Ordre d'incorporation",
    description: "Ordre général des formulations en cuve. L'étiquette prime toujours.",
    icon: ListOrdered,
    color: 'border-olive-200 hover:border-olive-300',
    iconBg: 'bg-olive-50',
    iconColor: 'text-olive-600',
    tag: 'Pédagogie',
  },
  {
    href: '/formulations',
    title: 'Bibliothèque Formulations',
    description: 'EC, SC, WG, WP, SL, OD, EW, SE, CS — caractéristiques et risques de mélange.',
    icon: Layers,
    color: 'border-teal-200 hover:border-teal-300',
    iconBg: 'bg-teal-50',
    iconColor: 'text-teal-600',
    tag: 'Référence',
  },
  {
    href: '/resistance',
    title: 'Gestion Résistances',
    description: 'FRAC, IRAC, HRAC — Mode of Action, rotation checker, guidelines anti-résistance.',
    icon: Shield,
    color: 'border-red-200 hover:border-red-300',
    iconBg: 'bg-red-50',
    iconColor: 'text-red-600',
    tag: 'Anti-résistance',
  },
  {
    href: '/checklist',
    title: 'Checklist Validation',
    description: 'Liste de contrôle complète avant toute recommandation de mélange.',
    icon: ClipboardCheck,
    color: 'border-amber-200 hover:border-amber-300',
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
    tag: 'Validation',
  },
  {
    href: '/fiche-melange',
    title: 'Fiche Mélange PDF',
    description: 'Générer une fiche documentée, imprimable et exportable pour le terrain.',
    icon: FileText,
    color: 'border-graphite-200 hover:border-graphite-300',
    iconBg: 'bg-graphite-50',
    iconColor: 'text-graphite-600',
    tag: 'Export',
  },
  {
    href: '/import-export',
    title: 'Import / Export',
    description: 'Importer/exporter matières actives et produits en JSON. Prêt pour CSV.',
    icon: ArrowUpDown,
    color: 'border-graphite-200 hover:border-graphite-300',
    iconBg: 'bg-graphite-50',
    iconColor: 'text-graphite-600',
    tag: 'Données',
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-forest-700 rounded-xl flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-graphite-900 leading-tight">
                PhytoMix Lab Maroc
              </h1>
              <p className="text-sm text-graphite-500 font-medium italic">
                Décider avant de mélanger.
              </p>
            </div>
          </div>
        </div>
        <div className="flex-shrink-0 hidden sm:flex items-center gap-2">
          <span className="badge bg-forest-100 text-forest-800 border-forest-200">
            <TrendingUp className="w-3 h-3" />
            v1.0
          </span>
          <span className="badge bg-amber-100 text-amber-800 border-amber-200">
            Maroc 2025
          </span>
        </div>
      </div>

      {/* Disclaimer */}
      <DisclaimerBanner variant="standard" />

      {/* Stats */}
      <div>
        <h2 className="text-sm font-bold text-graphite-500 uppercase tracking-wider mb-3">
          État de la base de données
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Link key={stat.label} href={stat.href} className="card p-4 hover:shadow-card-hover transition-shadow group">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-8 h-8 ${stat.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                  <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
                </div>
                <p className="text-xs text-graphite-600 leading-tight">{stat.label}</p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* CTA buttons */}
      <div className="flex flex-wrap gap-3">
        <Link
          href="/tank-mix"
          className="flex items-center gap-2 px-5 py-3 bg-forest-700 text-white rounded-xl font-semibold text-sm hover:bg-forest-800 transition-colors shadow-sm"
        >
          <FlaskConical className="w-4 h-4" />
          Analyser un mélange
        </Link>
        <Link
          href="/matieres-actives"
          className="flex items-center gap-2 px-5 py-3 bg-white border border-graphite-200 text-graphite-700 rounded-xl font-semibold text-sm hover:bg-graphite-50 transition-colors"
        >
          <Atom className="w-4 h-4" />
          Explorer la base
        </Link>
        <Link
          href="/checklist"
          className="flex items-center gap-2 px-5 py-3 bg-white border border-graphite-200 text-graphite-700 rounded-xl font-semibold text-sm hover:bg-graphite-50 transition-colors"
        >
          <ClipboardCheck className="w-4 h-4" />
          Checklist validation
        </Link>
        <Link
          href="/fiche-melange"
          className="flex items-center gap-2 px-5 py-3 bg-white border border-graphite-200 text-graphite-700 rounded-xl font-semibold text-sm hover:bg-graphite-50 transition-colors"
        >
          <FileText className="w-4 h-4" />
          Générer une fiche
        </Link>
      </div>

      {/* Modules grid */}
      <div>
        <h2 className="text-sm font-bold text-graphite-500 uppercase tracking-wider mb-3">
          Modules disponibles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.href}
                href={mod.href}
                className={`card p-5 border-2 transition-all hover:shadow-card-hover ${mod.color} ${mod.highlight ? 'ring-2 ring-forest-300 ring-offset-1' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 ${mod.iconBg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${mod.iconColor}`} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-graphite-900 text-sm leading-tight">
                        {mod.title}
                      </h3>
                      {mod.highlight && (
                        <span className="badge bg-forest-100 text-forest-700 border-forest-200 text-xs">
                          Principal
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-graphite-500 leading-relaxed">
                      {mod.description}
                    </p>
                    <span className="badge mt-2 bg-graphite-100 text-graphite-500 border-graphite-200 text-xs">
                      {mod.tag}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Official sources */}
      <div className="card p-5">
        <h2 className="text-sm font-bold text-graphite-700 mb-3 flex items-center gap-2">
          <ExternalLink className="w-4 h-4" />
          Sources officielles de référence
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { label: 'Index phytosanitaire ONSSA', url: 'https://eservice.onssa.gov.ma/IndPesticide.aspx', desc: 'Rechercher les produits homologués au Maroc' },
            { label: 'Homologation ONSSA', url: 'https://www.onssa.gov.ma/intrants-agricoles-ia/homologation-des-intrants-chimiques/les-pesticides-a-usage-agricole/', desc: 'Procédures d\'homologation pesticides usage agricole' },
            { label: 'IRAC Mode of Action', url: 'https://irac-online.org/mode-of-action/classification-online/', desc: 'Classification internationale des insecticides/acaricides' },
            { label: 'FRAC Code List', url: 'https://www.frac.info/', desc: 'Classification des fongicides par mode d\'action' },
            { label: 'HRAC Global MoA 2026', url: 'https://hracglobal.com/tools/2026-hrac-global-herbicide-moa-classification', desc: 'Classification mondiale des herbicides 2026' },
          ].map((source) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 p-3 rounded-lg bg-graphite-50 hover:bg-graphite-100 border border-graphite-200 transition-colors group"
            >
              <ExternalLink className="w-3.5 h-3.5 text-forest-600 flex-shrink-0 mt-0.5 group-hover:text-forest-800" />
              <div>
                <p className="text-xs font-semibold text-graphite-800 group-hover:text-forest-800">
                  {source.label}
                </p>
                <p className="text-xs text-graphite-500 mt-0.5">{source.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Footer disclaimer */}
      <DisclaimerBanner variant="critical" />
    </div>
  );
}
