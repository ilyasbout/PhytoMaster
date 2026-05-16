import type { TankMixAnalysis } from '@/lib/types';
import { getScoreLevelConfig } from '@/lib/utils';
import { AlertTriangle, CheckCircle, XCircle, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface ScoreDisplayProps {
  analysis: TankMixAnalysis;
}

const VerdictIcon = ({ verdict }: { verdict: TankMixAnalysis['overall_verdict'] }) => {
  const iconProps = { className: 'w-6 h-6 flex-shrink-0' };
  switch (verdict) {
    case 'non_evaluable': return <HelpCircle {...iconProps} className="w-6 h-6 text-graphite-500" />;
    case 'risque_eleve': return <XCircle {...iconProps} className="w-6 h-6 text-red-600" />;
    case 'vigilance_moyenne': return <AlertTriangle {...iconProps} className="w-6 h-6 text-amber-600" />;
    case 'documente_sous_reserve': return <CheckCircle {...iconProps} className="w-6 h-6 text-forest-600" />;
  }
};

const verdictStyles: Record<TankMixAnalysis['overall_verdict'], string> = {
  non_evaluable: 'verdict-non-evaluable',
  risque_eleve: 'verdict-risque-eleve',
  vigilance_moyenne: 'verdict-vigilance',
  documente_sous_reserve: 'verdict-documente',
};

function ScoreRow({ scoreResult }: { scoreResult: import('@/lib/types').ScoreResult }) {
  const [expanded, setExpanded] = useState(false);
  const config = getScoreLevelConfig(scoreResult.level);

  return (
    <div className={cn('border rounded-lg overflow-hidden', config.border)}>
      <button
        onClick={() => setExpanded(!expanded)}
        className={cn('w-full flex items-center gap-3 p-3 text-left', config.bg)}
      >
        <span className={cn('font-bold text-sm w-6 text-center', config.text)}>
          {config.icon}
        </span>
        <div className="flex-1 min-w-0">
          <p className={cn('text-sm font-semibold', config.text)}>{scoreResult.label}</p>
          <div className="mt-1 score-bar-track">
            <div
              className={cn('score-bar-fill', config.bar)}
              style={{ width: `${scoreResult.value}%` }}
            />
          </div>
        </div>
        <span className={cn('text-xs font-bold tabular-nums', config.text)}>
          {scoreResult.value}/100
        </span>
        {expanded ? (
          <ChevronUp className={cn('w-4 h-4 flex-shrink-0', config.text)} />
        ) : (
          <ChevronDown className={cn('w-4 h-4 flex-shrink-0', config.text)} />
        )}
      </button>

      {expanded && (
        <div className="border-t border-graphite-100 p-3 bg-white space-y-2">
          {scoreResult.alerts.length > 0 ? (
            <ul className="space-y-1.5">
              {scoreResult.alerts.map((alert, i) => (
                <li key={i} className="text-xs text-graphite-700 leading-relaxed">
                  {alert}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-graphite-500">Aucune alerte spécifique pour ce critère.</p>
          )}
          {scoreResult.recommendation && (
            <div className="mt-2 pt-2 border-t border-graphite-100">
              <p className="text-xs text-graphite-600 italic">{scoreResult.recommendation}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ScoreDisplay({ analysis }: ScoreDisplayProps) {
  return (
    <div className="space-y-4">
      {/* Overall verdict */}
      <div className={cn('border-2 rounded-xl p-4', verdictStyles[analysis.overall_verdict])}>
        <div className="flex items-start gap-3">
          <VerdictIcon verdict={analysis.overall_verdict} />
          <div>
            <p className="font-bold text-sm mb-1">Résultat de l&apos;analyse</p>
            <p className="text-sm leading-relaxed">{analysis.overall_message}</p>
          </div>
        </div>
      </div>

      {/* 5 scores */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-graphite-500 uppercase tracking-wider">
          Détail des 5 scores
        </p>
        <ScoreRow scoreResult={analysis.scores.regulatory} />
        <ScoreRow scoreResult={analysis.scores.physical} />
        <ScoreRow scoreResult={analysis.scores.phytotoxicity} />
        <ScoreRow scoreResult={analysis.scores.resistance} />
        <ScoreRow scoreResult={analysis.scores.field_context} />
      </div>

      {/* Global alerts */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
        <p className="text-xs font-bold text-amber-800 mb-2 uppercase tracking-wider">
          Rappels obligatoires
        </p>
        <ul className="space-y-1">
          {analysis.global_alerts.map((alert, i) => (
            <li key={i} className="text-xs text-amber-700 leading-relaxed">
              {alert}
            </li>
          ))}
        </ul>
      </div>

      {/* Mandatory disclaimer */}
      <div className="bg-graphite-50 border border-graphite-200 rounded-lg p-3">
        <p className="text-xs text-graphite-600 leading-relaxed italic">
          {analysis.mandatory_disclaimer}
        </p>
      </div>
    </div>
  );
}
