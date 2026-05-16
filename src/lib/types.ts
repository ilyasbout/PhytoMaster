export type Category =
  | 'Insecticide'
  | 'Fongicide'
  | 'Herbicide'
  | 'Acaricide'
  | 'Nématicide'
  | 'Biostimulant'
  | 'Fertilisant'
  | 'Adjuvant';

export type MoASystem = 'IRAC' | 'FRAC' | 'HRAC' | 'N/A';

export type ResistanceRisk = 'Faible' | 'Moyen' | 'Élevé' | 'À vérifier';

export type SourceStatus =
  | 'verified_moa'
  | 'pending_verification'
  | 'onssa_verified'
  | 'product_label_verified';

export type MoroccoStatus = 'verified' | 'pending' | 'expired_unknown' | 'to_verify';

export type ScoreLevel = 'green' | 'orange' | 'red' | 'grey';

export interface DataSource {
  type: string;
  url?: string;
  date?: string;
  label: string;
}

export interface ActiveIngredient {
  id: string;
  name_fr: string;
  name_en: string;
  category: Category;
  moa_system: MoASystem;
  moa_group: string;
  moa_description: string;
  chemical_family: string;
  resistance_risk: ResistanceRisk;
  systemicity: string;
  main_target_groups: string[];
  formulation_types_possible: string[];
  notes: string;
  source_status: SourceStatus;
  sources: DataSource[];
  last_verified_date: string | null;
  morocco_note: string;
}

export interface AuthorizedUse {
  crop: string;
  target: string;
  dose: string;
  dose_unit: string;
  phi_dar: string;
  max_applications: number;
  remarks: string;
  source: string;
}

export interface ProductActiveIngredient {
  name: string;
  concentration: string;
  unit: string;
}

export interface CommercialProduct {
  id: string;
  trade_name: string;
  holder: string;
  supplier: string;
  category: string;
  active_ingredients: ProductActiveIngredient[];
  formulation_type: string;
  onssa_registration_number: string;
  morocco_status: MoroccoStatus;
  authorized_uses: AuthorizedUse[];
  label_file_url: string | null;
  sds_file_url: string | null;
  technical_sheet_url: string | null;
  last_verified_date: string | null;
  verification_notes: string;
}

export interface FormulationType {
  code: string;
  name_fr: string;
  name_en: string;
  description: string;
  advantages: string[];
  limitations: string[];
  mixing_risks: string[];
  agitation_needed: boolean;
  ph_sensitivity: string;
  hard_water_sensitivity: string;
  incorporation_position: number | null;
  incorporation_note: string;
  vigilance_example: string;
}

export interface TankMixInput {
  products: string[];
  adjuvant?: string;
  crop: string;
  target: string;
  crop_stage: string;
  water_ph: number;
  water_hardness: 'douce' | 'moderee' | 'dure' | 'tres_dure';
  water_ec?: number;
  temperature: number;
  humidity: number;
  water_volume: number;
  sprayer_type: string;
  objective: 'preventif' | 'curatif' | 'nettoyage' | 'stress' | 'nutrition';
  pest_pressure: 'faible' | 'moyenne' | 'forte';
}

export interface ScoreResult {
  level: ScoreLevel;
  value: number;
  label: string;
  alerts: string[];
  recommendation: string;
}

export interface TankMixAnalysis {
  overall_verdict:
    | 'non_evaluable'
    | 'risque_eleve'
    | 'vigilance_moyenne'
    | 'documente_sous_reserve';
  overall_message: string;
  scores: {
    regulatory: ScoreResult;
    physical: ScoreResult;
    phytotoxicity: ScoreResult;
    resistance: ScoreResult;
    field_context: ScoreResult;
  };
  global_alerts: string[];
  mandatory_disclaimer: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  category: string;
  required: boolean;
  checked: boolean;
}

export interface MixFiche {
  date: string;
  technician: string;
  client: string;
  farm: string;
  crop: string;
  crop_stage: string;
  products: CommercialProduct[];
  active_ingredients: string[];
  formulations: string[];
  moa_groups: string[];
  objective: string;
  water_ph: number;
  water_hardness: string;
  water_volume: number;
  temperature: number;
  humidity: number;
  analysis: TankMixAnalysis;
  documents_verified: string[];
  jar_test_done: boolean;
  decision:
    | 'non_evalue'
    | 'a_verifier'
    | 'risque_eleve'
    | 'documente_sous_reserve';
  technician_signature: string;
}
