import { z } from "zod";

export const REPORT_MODES = [
  "transported",
  "refusal",
  "treated_on_scene",
  "cardiac_arrest",
  "traumatic_arrest",
  "interfacility_transfer",
  "mental_health",
  "standby",
] as const;

export type ReportMode = (typeof REPORT_MODES)[number];

export const REPORT_MODE_LABELS: Record<ReportMode, string> = {
  transported: "Transported",
  refusal: "Refusal",
  treated_on_scene: "Treated on Scene",
  cardiac_arrest: "Cardiac Arrest",
  traumatic_arrest: "Traumatic Arrest",
  interfacility_transfer: "Interfacility Transfer",
  mental_health: "Mental Health",
  standby: "Standby",
};

export const SRCA_CODES: Record<string, string> = {
  "1": "Medical Emergency",
  "2": "Respiratory Emergency",
  "3": "Cardiac Emergency",
  "4": "Neurological Emergency",
  "5": "Obstetric Emergency",
  "6": "Pediatric Emergency",
  "7": "Psychiatric Emergency",
  "8": "Allergic Reaction",
  "9": "Cardiac Arrest",
  "10": "Chest Pain",
  "11": "Abdominal Pain",
  "12": "Altered Mental Status",
  "13": "Diabetic Emergency",
  "14": "Seizure",
  "15": "Stroke / CVA",
  "16": "Poisoning / Overdose",
  "17": "Environmental Emergency",
  "18": "Drowning",
  "19": "Electrocution",
  "20": "Burns",
  "21": "Trauma - Minor",
  "22": "Trauma - Major",
  "23": "Trauma - Head",
  "24": "Trauma - Spinal",
  "25": "Trauma - Penetrating",
  "26": "Trauma - Blast",
  "27": "MVC - Minor",
  "28": "MVC - Major",
  "29": "MVC - Entrapment",
  "30": "Fall",
  "31": "Assault",
  "32": "Standby",
  "33": "Interfacility Transfer",
  "34": "No Patient Found",
  "35": "Dead on Arrival",
};

export const QUICK_CHIPS = [
  "awake", "responsive", "A/Ox3", "GCS 15", "abd pain", "CP", "SOB",
  "seizure", "fall", "trauma", "normal exam", "stable", "transported",
  "refusal", "scene unsafe", "family stated", "post ictal", "agitated",
  "BGL low", "O2", "IV", "fentanyl", "midazolam", "LUCAS", "LMA",
  "ventilator", "no ROSC", "medical control contacted",
  "Pt", "M", "F", "Hx", "DM", "HTN", "spine", "NV intact",
  "tender", "wheeze", "ROSC", "shock x1", "epi x1", "ETT",
] as const;

export const caseInputSchema = z.object({
  caseCode: z.string().min(1, "Case code required"),
  mode: z.enum(REPORT_MODES),
  freeText: z.string().min(1, "Field note required"),
  age: z.string().optional(),
  sex: z.enum(["M", "F", ""]).optional(),
  loc: z.string().optional(),
  gcs: z.string().optional(),
  vitals: z.string().optional(),
  bgl: z.string().optional(),
  painScore: z.string().optional(),
  rhythm: z.string().optional(),
  ecg: z.string().optional(),
  treatments: z.string().optional(),
  transportMode: z.string().optional(),
  destination: z.string().optional(),
  medicalControl: z.enum(["yes", "no", ""]).optional(),
  familyHistory: z.string().optional(),
  traumaMechanism: z.string().optional(),
  sceneSafety: z.enum(["safe", "unsafe", ""]).optional(),
  refusalDetails: z.string().optional(),
  transferDetails: z.string().optional(),
  selectedChips: z.array(z.string()).optional(),
});

export type CaseInput = z.infer<typeof caseInputSchema>;

export interface NarrativeOutput {
  english: string;
  arabic: string;
  summary: {
    impression: string;
    keyFindings: string;
    interventions: string;
    disposition: string;
  };
  qualityChecks: QualityCheck[];
}

export interface QualityCheck {
  rule: string;
  passed: boolean;
  note: string;
}
