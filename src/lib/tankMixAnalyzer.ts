import type {
  TankMixInput,
  TankMixAnalysis,
  ScoreResult,
  ScoreLevel,
  CommercialProduct,
} from './types';
import activeIngredients from '@/data/activeIngredients.json';

const SAME_MOA_ALERT = (group: string, system: string) =>
  `⚠ Résistance : deux produits ou plus appartiennent au même groupe ${system} ${group}. Alterner les MoA est recommandé par les guidelines FRAC/IRAC/HRAC.`;

const OIL_SULFUR_ALERT =
  '🚨 Danger phytotoxicité : mélange huile/adjuvant huileux + soufre. Éviter absolument — risque de brûlures graves.';

const OIL_COPPER_ALERT =
  '⚠ Alerte : mélange huile + cuivre. Vérifier systématiquement l\'étiquette et la FDS de chaque produit.';

const COPPER_PHOSPHONATE_ALERT =
  '⚠ Alerte mélange cuivre + fosétyl/phosphonate : interactions complexes documentées. Vérifier FDS et étiquettes impérativement.';

const COPPER_BIOSTIMULANT_ALERT =
  '⚠ Alerte : cuivre + biostimulant (acides aminés / algues / humates) — risque de chélation ou précipitation variable. Jar test obligatoire.';

const HIGH_TEMP_SULFUR_ALERT =
  '🚨 Phytotoxicité : soufre + température > 30°C. Ne pas appliquer par forte chaleur.';

const HERBICIDE_COMPLEX_ALERT =
  '🚨 Alerte forte : présence d\'herbicide dans un mélange complexe. Risque élevé de phytotoxicité culture et d\'interactions.';

const MORE_THAN_3_ALERT =
  '⚠ Complexité : mélange de plus de 3 produits. Risque d\'interactions physico-chimiques multiplié.';

function scoreToLevel(score: number): ScoreLevel {
  if (score >= 75) return 'green';
  if (score >= 45) return 'orange';
  if (score >= 1) return 'red';
  return 'grey';
}

function analyzeRegulatoryCompliance(
  products: CommercialProduct[],
  input: TankMixInput
): ScoreResult {
  const alerts: string[] = [];
  let score = 100;

  const unverified = products.filter(
    (p) => p.morocco_status === 'to_verify' || p.morocco_status === 'expired_unknown'
  );

  if (unverified.length > 0) {
    score -= unverified.length * 30;
    unverified.forEach((p) => {
      alerts.push(
        `📋 Statut ONSSA non vérifié pour "${p.trade_name}" — consulter https://eservice.onssa.gov.ma/IndPesticide.aspx`
      );
    });
  }

  const noLabel = products.filter((p) => !p.label_file_url);
  if (noLabel.length > 0) {
    score -= noLabel.length * 15;
    alerts.push(`📄 Étiquette manquante pour ${noLabel.length} produit(s). Lecture de l'étiquette obligatoire.`);
  }

  const noSds = products.filter((p) => !p.sds_file_url);
  if (noSds.length > 0) {
    score -= noSds.length * 10;
    alerts.push(`📑 FDS manquante pour ${noSds.length} produit(s). La FDS est obligatoire.`);
  }

  if (!input.crop || input.crop.trim() === '') {
    score -= 20;
    alerts.push('🌿 Culture non renseignée — impossible de vérifier les usages autorisés.');
  }

  score = Math.max(0, score);
  const level = scoreToLevel(score);

  return {
    level,
    value: score,
    label: 'Conformité réglementaire',
    alerts,
    recommendation:
      score < 50
        ? 'Validation réglementaire impossible — données ONSSA manquantes. Ne pas recommander.'
        : 'Vérifier chaque produit individuellement sur l\'index ONSSA avant toute recommandation.',
  };
}

function analyzePhysicalCompatibility(
  products: CommercialProduct[],
  input: TankMixInput
): ScoreResult {
  const alerts: string[] = [];
  let score = 100;

  const formulations = products.map((p) => p.formulation_type);
  const hasEC = formulations.includes('EC');
  const hasOD = formulations.includes('OD');
  const hasWP = formulations.includes('WP');
  const hasWG = formulations.includes('WG');
  const hasSC = formulations.includes('SC');
  const hasSE = formulations.includes('SE');
  const hasEW = formulations.includes('EW');
  const hasSulfur = products.some((p) =>
    p.active_ingredients.some((ai) => ai.name.toLowerCase().includes('soufre') || ai.name.toLowerCase().includes('sulfur'))
  );
  const hasCopper = products.some((p) =>
    p.active_ingredients.some(
      (ai) =>
        ai.name.toLowerCase().includes('cuivre') ||
        ai.name.toLowerCase().includes('copper')
    )
  );
  const hasOil = formulations.includes('OD') || (input.adjuvant?.toLowerCase().includes('huile') ?? false);

  if ((hasEC || hasOD) && (hasWP || hasWG)) {
    score -= 20;
    alerts.push('⚠ Formulations EC/OD + WP/WG : risque de déstabilisation physique. Jar test indispensable.');
  }

  if (hasSE) {
    score -= 15;
    alerts.push('⚠ Suspo-émulsion (SE) dans le mélange : formulation complexe sensible aux incompatibilités. Jar test obligatoire.');
  }

  if (hasOil && hasSulfur) {
    score -= 50;
    alerts.push(OIL_SULFUR_ALERT);
  }

  if (hasOil && hasCopper) {
    score -= 25;
    alerts.push(OIL_COPPER_ALERT);
  }

  if (input.water_ph > 7.5) {
    score -= 15;
    alerts.push(`⚠ pH eau alcalin (${input.water_ph}) : risque d'hydrolyse ou précipitation pour certaines matières actives (pyréthrinoïdes, phosphonates...).`);
  }

  if (input.water_ph < 5.5) {
    score -= 10;
    alerts.push(`⚠ pH eau acide (${input.water_ph}) : vérifier stabilité des formulations — certains WG peuvent être dégradés.`);
  }

  if (input.water_hardness === 'dure' || input.water_hardness === 'tres_dure') {
    score -= 15;
    alerts.push('⚠ Eau dure : risque de floculation/précipitation pour SC, WP, SL (glyphosate notamment). Utiliser un correcteur eau si validé.');
  }

  if (input.water_volume < 200) {
    score -= 10;
    alerts.push(`⚠ Faible volume d'eau (${input.water_volume} L/ha) : concentration de bouillie élevée — risque de phytotoxicité accru.`);
  }

  if (products.length > 3) {
    score -= 20;
    alerts.push(MORE_THAN_3_ALERT);
  }

  score = Math.max(0, score);

  return {
    level: scoreToLevel(score),
    value: score,
    label: 'Compatibilité physique probable',
    alerts,
    recommendation:
      'Un jar test de 30 minutes est indispensable avant toute application. Ce score est indicatif — il ne remplace pas le jar test.',
  };
}

function analyzePhytotoxicity(
  products: CommercialProduct[],
  input: TankMixInput
): ScoreResult {
  const alerts: string[] = [];
  let score = 100;

  const formulations = products.map((p) => p.formulation_type);
  const hasSulfur = products.some((p) =>
    p.active_ingredients.some(
      (ai) =>
        ai.name.toLowerCase().includes('soufre') ||
        ai.name.toLowerCase().includes('sulfur') ||
        ai.name.toLowerCase().includes('sulphur')
    )
  );
  const hasOil = formulations.includes('OD') || (input.adjuvant?.toLowerCase().includes('huile') ?? false);
  const hasHerbicide = products.some((p) => p.category.toLowerCase().includes('herbicide'));

  if (hasSulfur && input.temperature > 30) {
    score -= 40;
    alerts.push(HIGH_TEMP_SULFUR_ALERT);
  }

  if (hasOil && hasSulfur) {
    score -= 50;
    alerts.push(OIL_SULFUR_ALERT);
  }

  if (hasHerbicide) {
    score -= 30;
    alerts.push(HERBICIDE_COMPLEX_ALERT);
  }

  if (input.crop_stage.toLowerCase().includes('floraison') || input.crop_stage.toLowerCase().includes('fleur')) {
    score -= 20;
    alerts.push('🌸 Culture en floraison : risque phytotoxicité et impact pollinisateurs. Appliquer en dehors des périodes de butinage.');
  }

  if (input.crop_stage.toLowerCase().includes('stress') || input.crop_stage.toLowerCase().includes('jeune')) {
    score -= 15;
    alerts.push('⚠ Plantes jeunes ou en stress : sensibilité accrue à la phytotoxicité. Réduire les doses et éviter mélanges complexes.');
  }

  if (input.temperature > 35) {
    score -= 20;
    alerts.push(`🌡 Température élevée (${input.temperature}°C) : risque évaporation rapide et concentration bouillie sur feuillage. Appliquer tôt le matin.`);
  }

  if (input.humidity < 40) {
    score -= 10;
    alerts.push('💧 Humidité faible : évaporation rapide — risque de dépôt concentré phytotoxique.');
  }

  if (input.water_volume < 200) {
    score -= 15;
    alerts.push(`⚠ Volume eau faible (${input.water_volume} L/ha) : concentration matières actives sur feuillage accrue.`);
  }

  score = Math.max(0, score);

  return {
    level: scoreToLevel(score),
    value: score,
    label: 'Risque phytotoxicité',
    alerts,
    recommendation:
      'Observer la plante 24–48h après application sur une petite zone test avant application généralisée.',
  };
}

function analyzeResistance(products: CommercialProduct[]): ScoreResult {
  const alerts: string[] = [];
  let score = 100;

  const moaGroups: Record<string, string[]> = {};

  products.forEach((product) => {
    product.active_ingredients.forEach((ai) => {
      const maData = activeIngredients.find(
        (m) => m.name_fr.toLowerCase().includes(ai.name.toLowerCase()) ||
               ai.name.toLowerCase().includes(m.name_fr.toLowerCase().split(' ')[0])
      );
      if (maData && maData.moa_group && maData.moa_system !== 'N/A') {
        const key = `${maData.moa_system}_${maData.moa_group}`;
        if (!moaGroups[key]) moaGroups[key] = [];
        moaGroups[key].push(product.trade_name);
      }
    });
  });

  Object.entries(moaGroups).forEach(([key, prods]) => {
    if (prods.length > 1) {
      const [system, group] = key.split('_');
      score -= 30;
      alerts.push(SAME_MOA_ALERT(group, system));
      alerts.push(`  → Produits concernés : ${prods.join(', ')}`);
    }
  });

  const hasHighResistanceRisk = products.some((p) =>
    p.active_ingredients.some((ai) => {
      const maData = activeIngredients.find((m) =>
        m.name_fr.toLowerCase().includes(ai.name.toLowerCase())
      );
      return maData?.resistance_risk === 'Élevé';
    })
  );

  if (hasHighResistanceRisk) {
    score -= 15;
    alerts.push('⚠ Une ou plusieurs matières actives présentent un risque de résistance élevé (FRAC 11, IRAC 3A, HRAC 9...). Alterner impérativement.');
  }

  score = Math.max(0, score);

  return {
    level: scoreToLevel(score),
    value: score,
    label: 'Risque résistance FRAC/IRAC/HRAC',
    alerts,
    recommendation:
      'Consulter les recommandations FRAC/IRAC/HRAC pour la rotation des groupes. Ne jamais répéter le même groupe sur plusieurs applications consécutives.',
  };
}

function analyzeFieldContext(
  products: CommercialProduct[],
  input: TankMixInput
): ScoreResult {
  const alerts: string[] = [];
  let score = 100;

  const hasCopper = products.some((p) =>
    p.active_ingredients.some(
      (ai) => ai.name.toLowerCase().includes('cuivre') || ai.name.toLowerCase().includes('copper')
    )
  );
  const hasPhosphonate = products.some((p) =>
    p.active_ingredients.some(
      (ai) =>
        ai.name.toLowerCase().includes('fosétyl') ||
        ai.name.toLowerCase().includes('fosetyl') ||
        ai.name.toLowerCase().includes('phosphonate')
    )
  );

  if (hasCopper && hasPhosphonate) {
    score -= 25;
    alerts.push(COPPER_PHOSPHONATE_ALERT);
  }

  if (hasCopper && input.adjuvant?.toLowerCase().includes('algue')) {
    score -= 20;
    alerts.push(COPPER_BIOSTIMULANT_ALERT);
  }

  if (input.pest_pressure === 'forte') {
    alerts.push('ℹ Pression ravageur/maladie forte : s\'assurer que les doses sont optimales selon étiquette. Ne pas dépasser la dose homologuée.');
  }

  if (input.objective === 'nutrition' || input.objective === 'stress') {
    score -= 10;
    alerts.push('⚠ Objectif nutrition/stress : vérifier que les produits sont homologués pour cet usage et que le mélange est évalué.');
  }

  if (!input.crop || !input.target) {
    score -= 20;
    alerts.push('📋 Culture et/ou cible non renseignées — évaluation contexte terrain incomplète.');
  }

  if (input.sprayer_type.toLowerCase().includes('dos') || input.sprayer_type.toLowerCase().includes('manuel')) {
    alerts.push('ℹ Pulvérisateur à dos : vérifier pression et volume réellement appliqué. Risque sous-dosage ou dérive.');
  }

  score = Math.max(0, score);

  return {
    level: scoreToLevel(score),
    value: score,
    label: 'Risque contexte terrain',
    alerts,
    recommendation:
      'Valider les conditions d\'application avec un responsable technique. Les conditions météo, le stade cultural et la pression ravageur influencent fortement l\'efficacité et la sécurité.',
  };
}

export function analyzeTankMix(
  products: CommercialProduct[],
  input: TankMixInput
): TankMixAnalysis {
  if (products.length === 0) {
    return {
      overall_verdict: 'non_evaluable',
      overall_message: 'Aucun produit sélectionné — analyse impossible.',
      scores: {
        regulatory: { level: 'grey', value: 0, label: 'Conformité réglementaire', alerts: [], recommendation: '' },
        physical: { level: 'grey', value: 0, label: 'Compatibilité physique probable', alerts: [], recommendation: '' },
        phytotoxicity: { level: 'grey', value: 0, label: 'Risque phytotoxicité', alerts: [], recommendation: '' },
        resistance: { level: 'grey', value: 0, label: 'Risque résistance', alerts: [], recommendation: '' },
        field_context: { level: 'grey', value: 0, label: 'Risque contexte terrain', alerts: [], recommendation: '' },
      },
      global_alerts: ['Aucun produit sélectionné.'],
      mandatory_disclaimer: DISCLAIMER,
    };
  }

  const regulatory = analyzeRegulatoryCompliance(products, input);
  const physical = analyzePhysicalCompatibility(products, input);
  const phytotoxicity = analyzePhytotoxicity(products, input);
  const resistance = analyzeResistance(products);
  const field_context = analyzeFieldContext(products, input);

  const scores = { regulatory, physical, phytotoxicity, resistance, field_context };

  const redCount = Object.values(scores).filter((s) => s.level === 'red').length;
  const greyCount = Object.values(scores).filter((s) => s.level === 'grey').length;
  const orangeCount = Object.values(scores).filter((s) => s.level === 'orange').length;

  let overall_verdict: TankMixAnalysis['overall_verdict'];
  let overall_message: string;

  if (greyCount >= 3) {
    overall_verdict = 'non_evaluable';
    overall_message =
      'NON ÉVALUABLE — Données insuffisantes pour une analyse. Fournir les informations complètes (ONSSA, étiquette, FDS, culture, cible, conditions).';
  } else if (redCount >= 2) {
    overall_verdict = 'risque_eleve';
    overall_message =
      'RISQUE ÉLEVÉ — Ne pas recommander ce mélange sans validation technique complète. Plusieurs signaux critiques détectés.';
  } else if (redCount >= 1 || orangeCount >= 3) {
    overall_verdict = 'vigilance_moyenne';
    overall_message =
      'VIGILANCE MOYENNE — Mélange à évaluer avec précaution. Validation obligatoire : étiquette + FDS + ONSSA + jar test + responsable technique.';
  } else {
    overall_verdict = 'documente_sous_reserve';
    overall_message =
      'DOCUMENTÉ SOUS RÉSERVE — Aucun signal critique majeur détecté par les règles internes. Validation obligatoire : étiquette + FDS + ONSSA + jar test + responsable technique. Ce résultat NE constitue PAS une autorisation.';
  }

  const global_alerts: string[] = [];
  global_alerts.push('🔴 Ce résultat ne constitue pas une autorisation d\'usage, une recommandation officielle ou une garantie de compatibilité.');
  global_alerts.push('📋 L\'étiquette homologuée ONSSA prime sur toute autre source.');
  global_alerts.push('🧪 Un jar test est toujours requis avant application.');
  global_alerts.push('👨‍🔬 La validation d\'un responsable technique agronome est obligatoire.');

  return {
    overall_verdict,
    overall_message,
    scores,
    global_alerts,
    mandatory_disclaimer: DISCLAIMER,
  };
}

const DISCLAIMER =
  'Cet outil est une aide à la décision. Il ne constitue pas une autorisation d\'usage, une recommandation officielle, ni une garantie de compatibilité. L\'étiquette homologuée, l\'attestation ONSSA, la FDS, la fiche technique et le jar test priment toujours. Toute décision d\'application relève de la responsabilité du technicien et de l\'agriculteur.';
