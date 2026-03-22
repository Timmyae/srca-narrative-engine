import { useState } from "react";

interface QuickChipsProps {
  onChipClick: (chip: string) => void;
}

const CHIP_CATEGORIES: Record<string, string[]> = {
  Status: [
    "Awake", "Responsive", "A/Ox3", "GCS 15", "GCS 14", "GCS 13", "GCS 12",
    "GCS 10", "GCS 8", "GCS 3", "Semi-conscious", "Unresponsive", "Agitated",
    "No distress", "Confused", "Lethargic", "Drowsy", "Combative",
    "Oriented to person only", "Disoriented",
  ],
  "Chief Complaint": [
    "Abd pain", "CP", "SOB", "Seizure", "Fall", "Trauma", "Post-ictal",
    "Syncope", "Headache", "Back pain", "Dizziness", "N/V", "Fever",
    "Weakness", "Bleeding", "Allergic reaction", "Burn", "Laceration",
    "Altered mental status", "Diabetic emergency", "Stroke symptoms",
    "OB emergency", "Chest tightness", "Palpitations", "Flank pain",
  ],
  Exam: [
    "Normal exam", "Stable", "BGL low", "BGL high", "BGL normal",
    "Pupils equal reactive", "Pupils unequal", "Pupils fixed dilated",
    "Tender abdomen", "Rigid abdomen", "Guarding", "Rebound tenderness",
    "Lung sounds clear", "Wheezing", "Crackles", "Decreased breath sounds",
    "No breath sounds", "Deformity noted", "Swelling noted", "Abrasions noted",
    "Laceration noted", "Ecchymosis", "Crepitus", "NV intact",
    "Pedal edema", "JVD", "Tracheal deviation",
    "FAST positive", "FAST negative", "Facial droop", "Arm drift",
    "Slurred speech", "Unilateral weakness",
  ],
  Interventions: [
    "O2", "O2 NRB 15L", "O2 NC 4L", "O2 BVM", "IV", "IV NS", "IV NS 500",
    "IV NS 1000", "IO", "Fentanyl", "fent 25 mcg", "fent 50 mcg",
    "fent 100 mcg", "Midazolam", "midaz 2.5 mg", "midaz 5 mg",
    "Morphine", "Ondansetron", "ASA 300", "NTG 0.4", "Glucagon",
    "D50", "Epinephrine", "epi x1", "epi x2", "epi x3", "epi x4",
    "Amiodarone 300", "Atropine", "Naloxone", "Nebulizer", "neb x1",
    "neb x2", "LUCAS", "LMA", "ETT", "Ventilator",
    "Shock x1", "Shock x2", "Shock x3",
    "Tourniquet", "Splint", "Wound dressing", "Burn dressing",
    "C collar", "Board", "KED", "Pelvic binder",
    "12-lead ECG", "Cardiac monitor", "CPAP", "Suction",
  ],
  Scene: [
    "Scene safe", "Scene unsafe", "Scene secured",
    "Police on scene", "Police requested", "Police secured scene",
    "Fire on scene", "Multiple patients", "MCI declared",
    "Bystander CPR", "Bystander CPR 5 min", "Bystander CPR 10 min",
    "No bystander CPR",
    "Found on floor", "Found in bed", "Found in car",
    "Found sitting", "Found standing",
  ],
  History: [
    "Hx DM", "Hx HTN", "Hx Asthma", "Hx COPD", "Hx CAD", "Hx CHF",
    "Hx Seizure", "Hx Stroke", "Hx AF", "Hx CKD", "Hx Dialysis",
    "Hx Cancer", "Hx Psych", "Hx Substance abuse",
    "NKDA", "Allergy PCN", "Allergy Sulfa", "Allergy ASA",
    "No PMH", "PMH unknown", "Family stated", "Bystander stated",
    "On Warfarin", "On Insulin", "On Metformin",
  ],
  Disposition: [
    "Transported", "Refused transport", "Refusal signed",
    "Treated on scene", "No patient found", "DOA",
    "Witness signature obtained", "Medical control contacted",
    "Pain improved", "Condition improved", "Condition unchanged",
    "Condition deteriorated",
    "ROSC", "No ROSC",
  ],
  Arrest: [
    "Asystole", "PEA", "VF", "pVT", "Sinus rhythm",
    "Sinus tach", "Sinus brady", "AF", "SVT", "STEMI",
    "NSR post ROSC", "Agonal rhythm",
    "Witnessed arrest", "Unwitnessed arrest",
    "Downtime unknown", "CPR in progress on arrival",
    "ROSC achieved", "No ROSC after resuscitation",
    "Resuscitation terminated",
    "2 min cycles", "6 cycles", "8 cycles", "10 cycles",
  ],
  Control: [
    "Medical control contacted", "Medical control approved",
    "Physician name documented", "Online medical direction",
    "Base hospital notified", "STEMI activation",
    "Trauma activation", "Stroke activation",
    "Receiving facility notified",
    "Verbal orders received", "Standing orders applied",
  ],
};

const CATEGORY_KEYS = Object.keys(CHIP_CATEGORIES);

export default function QuickChips({ onChipClick }: QuickChipsProps) {
  const [activeCategory, setActiveCategory] = useState(CATEGORY_KEYS[0]);

  return (
    <div className="space-y-2.5" data-testid="quick-chips-container">
      {/* Header */}
      <div className="flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-yellow-400 flex-shrink-0">
          <path d="M9.5 1L3 9h4.5l-1 6L13 7H8.5l1-6z" fill="currentColor" />
        </svg>
        <span className="text-xs font-semibold text-foreground uppercase tracking-wider">Quick Tags</span>
      </div>

      {/* Category Tabs - horizontal scroll */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
        {CATEGORY_KEYS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            data-testid={`chip-tab-${cat.replace(/\s+/g, '-')}`}
            className={`flex-shrink-0 px-3 py-1.5 text-xs font-semibold rounded-full border transition-all active:scale-95 select-none whitespace-nowrap ${
              activeCategory === cat
                ? "border-primary text-primary bg-primary/10"
                : "border-border/60 text-muted-foreground bg-secondary/50 hover:text-foreground hover:border-border"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Chips for active category */}
      <div className="flex flex-wrap gap-1.5 min-h-[40px]">
        {CHIP_CATEGORIES[activeCategory]?.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => onChipClick(chip)}
            data-testid={`chip-${chip.replace(/[^a-zA-Z0-9]/g, '-')}`}
            className="px-2.5 py-1.5 text-xs font-medium rounded-full bg-secondary/80 text-secondary-foreground border border-border/40 hover:bg-accent hover:text-accent-foreground hover:border-primary/40 transition-all active:scale-90 select-none"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
