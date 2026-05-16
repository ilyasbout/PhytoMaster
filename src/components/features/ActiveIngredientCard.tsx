import type { ActiveIngredient } from '@/lib/types';
import { Badge, MoABadge } from '@/components/ui/Badge';
import { getCategoryColor, getSourceStatusConfig, getResistanceConfig } from '@/lib/utils';
import { ChevronRight, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

interface ActiveIngredientCardProps {
  ingredient: ActiveIngredient;
}

export default function ActiveIngredientCard({ ingredient }: ActiveIngredientCardProps) {
  const sourceConfig = getSourceStatusConfig(ingredient.source_status);
  const resistanceConfig = getResistanceConfig(ingredient.resistance_risk);

  return (
    <div className="card-hover p-5 group">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <h3 className="font-bold text-graphite-900 text-base leading-tight truncate">
            {ingredient.name_fr}
          </h3>
          <p className="text-xs text-graphite-500 mt-0.5 italic">{ingredient.name_en}</p>
        </div>
        <ChevronRight className="w-4 h-4 text-graphite-400 group-hover:text-forest-600 transition-colors flex-shrink-0 mt-1" />
      </div>

      {/* Tags line 1 */}
      <div className="flex flex-wrap gap-1.5 mb-2">
        <Badge className={getCategoryColor(ingredient.category)}>
          {ingredient.category}
        </Badge>
        {ingredient.moa_system !== 'N/A' && (
          <MoABadge system={ingredient.moa_system} group={ingredient.moa_group} />
        )}
      </div>

      {/* Tags line 2 */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        <Badge className={resistanceConfig.color}>
          <span className={`w-1.5 h-1.5 rounded-full ${resistanceConfig.dot}`} />
          Résistance : {ingredient.resistance_risk}
        </Badge>
        <Badge className={sourceConfig.color}>
          {sourceConfig.label}
        </Badge>
      </div>

      {/* Chemical family */}
      <p className="text-xs text-graphite-600 mb-2">
        <span className="font-medium">Famille :</span> {ingredient.chemical_family}
      </p>

      {/* Formulations */}
      <div className="flex flex-wrap gap-1 mb-3">
        {ingredient.formulation_types_possible.map((f) => (
          <span
            key={f}
            className="text-xs px-1.5 py-0.5 bg-graphite-100 text-graphite-600 rounded font-mono"
          >
            {f}
          </span>
        ))}
      </div>

      {/* Morocco note */}
      <div className="flex items-start gap-1.5 bg-amber-50 border border-amber-100 rounded-lg p-2">
        <AlertTriangle className="w-3 h-3 text-amber-500 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-amber-700 leading-snug">
          Usages Maroc : vérifier les produits enregistrés ONSSA
        </p>
      </div>
    </div>
  );
}
