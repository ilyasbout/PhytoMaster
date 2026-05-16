import type { CommercialProduct } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { getMoroccoStatusConfig, getCategoryColor } from '@/lib/utils';
import { AlertTriangle, ExternalLink, Package } from 'lucide-react';

interface ProductCardProps {
  product: CommercialProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const statusConfig = getMoroccoStatusConfig(product.morocco_status);

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 bg-forest-50 border border-forest-200 rounded-lg flex items-center justify-center flex-shrink-0">
            <Package className="w-4 h-4 text-forest-600" />
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-graphite-900 text-sm leading-tight">
              {product.trade_name}
            </h3>
            <p className="text-xs text-graphite-500 truncate">
              {product.holder !== 'À vérifier ONSSA' ? product.holder : 'Titulaire : à vérifier'}
            </p>
          </div>
        </div>
        <span
          className={`badge flex-shrink-0 ${statusConfig.color}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot}`} />
          {statusConfig.label}
        </span>
      </div>

      {/* Category + Formulation */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        <Badge className={getCategoryColor(product.category)}>{product.category}</Badge>
        <span className="badge bg-graphite-100 text-graphite-600 border-graphite-200 font-mono">
          {product.formulation_type}
        </span>
      </div>

      {/* Active ingredients */}
      <div className="mb-3">
        <p className="text-xs font-semibold text-graphite-500 uppercase tracking-wider mb-1.5">
          Matières actives
        </p>
        <div className="space-y-1">
          {product.active_ingredients.map((ai, i) => (
            <div key={i} className="flex items-center justify-between text-xs">
              <span className="text-graphite-700 font-medium">{ai.name}</span>
              <span className="text-graphite-500 font-mono">
                {ai.concentration} {ai.unit}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ONSSA number */}
      <div className="text-xs text-graphite-500 mb-3">
        <span className="font-medium">N° ONSSA : </span>
        {product.onssa_registration_number !== 'À vérifier — consulter index ONSSA' ? (
          <span className="font-mono text-graphite-700">
            {product.onssa_registration_number}
          </span>
        ) : (
          <span className="text-amber-700 font-medium">À vérifier sur l&apos;index ONSSA</span>
        )}
      </div>

      {/* Warning */}
      <div className="flex items-start gap-1.5 bg-amber-50 border border-amber-100 rounded-lg p-2">
        <AlertTriangle className="w-3 h-3 text-amber-500 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-amber-700 leading-snug">
          {product.verification_notes}
        </p>
      </div>

      {/* ONSSA link */}
      <a
        href="https://eservice.onssa.gov.ma/IndPesticide.aspx"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 mt-2 text-xs text-forest-600 hover:text-forest-800 font-medium"
      >
        <ExternalLink className="w-3 h-3" />
        Vérifier sur l&apos;index ONSSA
      </a>
    </div>
  );
}
