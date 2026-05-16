import { AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DisclaimerBannerProps {
  variant?: 'standard' | 'compact' | 'critical';
  className?: string;
}

export default function DisclaimerBanner({
  variant = 'standard',
  className,
}: DisclaimerBannerProps) {
  if (variant === 'compact') {
    return (
      <div className={cn('disclaimer-bar', className)}>
        <div className="flex items-start gap-2">
          <AlertTriangle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-amber-600" />
          <p>
            <strong>Aide à la décision uniquement.</strong> L&apos;étiquette homologuée ONSSA, la FDS et le jar test priment toujours. Ce site ne remplace aucun document officiel.
          </p>
        </div>
      </div>
    );
  }

  if (variant === 'critical') {
    return (
      <div className={cn('bg-red-50 border border-red-200 rounded-lg p-4', className)}>
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-red-800">
            <p className="font-bold mb-1">Avertissement critique — Usage réglementaire</p>
            <p>
              Cet outil <strong>ne constitue pas</strong> une autorisation d&apos;usage, une recommandation officielle, ni une garantie de compatibilité. Tout usage de pesticide au Maroc est soumis à{' '}
              <strong>l&apos;homologation ONSSA</strong>. L&apos;étiquette du produit homologué prime sur toute autre source.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('disclaimer-bar', className)}>
      <div className="flex items-start gap-2.5">
        <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-600" />
        <div>
          <p className="font-semibold text-amber-900 mb-0.5">Avertissement — Aide à la décision</p>
          <p className="leading-relaxed">
            Cet outil <strong>ne remplace jamais</strong> : l&apos;étiquette homologuée, l&apos;attestation ONSSA, la Fiche de Données de Sécurité (FDS), la fiche technique, le jar test et la validation d&apos;un responsable technique agronome. Toute décision d&apos;application relève de la responsabilité du technicien et de l&apos;agriculteur.
          </p>
        </div>
      </div>
    </div>
  );
}
