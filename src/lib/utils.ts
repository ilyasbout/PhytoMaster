import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { MoroccoStatus, SourceStatus, ResistanceRisk, ScoreLevel } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getMoroccoStatusConfig(status: MoroccoStatus) {
  const configs = {
    verified: {
      label: 'ONSSA Vérifié',
      color: 'bg-forest-100 text-forest-800 border-forest-200',
      dot: 'bg-forest-500',
    },
    pending: {
      label: 'En attente vérification',
      color: 'bg-amber-100 text-amber-800 border-amber-200',
      dot: 'bg-amber-500',
    },
    expired_unknown: {
      label: 'Statut expiré / inconnu',
      color: 'bg-red-100 text-red-800 border-red-200',
      dot: 'bg-red-500',
    },
    to_verify: {
      label: 'À vérifier ONSSA',
      color: 'bg-graphite-100 text-graphite-700 border-graphite-200',
      dot: 'bg-graphite-400',
    },
  };
  return configs[status] ?? configs.to_verify;
}

export function getSourceStatusConfig(status: SourceStatus) {
  const configs = {
    verified_moa: {
      label: 'MoA vérifié',
      color: 'bg-forest-100 text-forest-800 border-forest-200',
    },
    onssa_verified: {
      label: 'ONSSA vérifié',
      color: 'bg-blue-100 text-blue-800 border-blue-200',
    },
    product_label_verified: {
      label: 'Étiquette vérifiée',
      color: 'bg-olive-100 text-olive-800 border-olive-200',
    },
    pending_verification: {
      label: 'À vérifier',
      color: 'bg-amber-100 text-amber-800 border-amber-200',
    },
  };
  return configs[status] ?? configs.pending_verification;
}

export function getResistanceConfig(risk: ResistanceRisk) {
  const configs = {
    Faible: { color: 'bg-forest-100 text-forest-800', dot: 'bg-forest-400' },
    Moyen: { color: 'bg-amber-100 text-amber-800', dot: 'bg-amber-500' },
    Élevé: { color: 'bg-red-100 text-red-800', dot: 'bg-red-500' },
    'À vérifier': { color: 'bg-graphite-100 text-graphite-700', dot: 'bg-graphite-400' },
  };
  return configs[risk] ?? configs['À vérifier'];
}

export function getScoreLevelConfig(level: ScoreLevel) {
  const configs = {
    green: {
      label: 'Acceptable',
      bg: 'bg-forest-50',
      border: 'border-forest-200',
      text: 'text-forest-700',
      bar: 'bg-forest-500',
      icon: '✓',
    },
    orange: {
      label: 'Vigilance',
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-700',
      bar: 'bg-amber-500',
      icon: '⚠',
    },
    red: {
      label: 'Risque élevé',
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-700',
      bar: 'bg-red-500',
      icon: '✕',
    },
    grey: {
      label: 'Non évaluable',
      bg: 'bg-graphite-50',
      border: 'border-graphite-200',
      text: 'text-graphite-600',
      bar: 'bg-graphite-300',
      icon: '?',
    },
  };
  return configs[level];
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    Insecticide: 'bg-blue-100 text-blue-800',
    Fongicide: 'bg-purple-100 text-purple-800',
    Herbicide: 'bg-orange-100 text-orange-800',
    Acaricide: 'bg-teal-100 text-teal-800',
    Nématicide: 'bg-pink-100 text-pink-800',
    Biostimulant: 'bg-forest-100 text-forest-800',
    Fertilisant: 'bg-lime-100 text-lime-800',
    Adjuvant: 'bg-graphite-100 text-graphite-700',
  };
  return colors[category] ?? 'bg-graphite-100 text-graphite-700';
}

export function getMoABadgeColor(system: string): string {
  const colors: Record<string, string> = {
    IRAC: 'bg-blue-600 text-white',
    FRAC: 'bg-purple-600 text-white',
    HRAC: 'bg-orange-600 text-white',
    'N/A': 'bg-graphite-400 text-white',
  };
  return colors[system] ?? 'bg-graphite-400 text-white';
}

export function formatDate(dateStr: string | null): string {
  if (!dateStr) return 'Non renseigné';
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
