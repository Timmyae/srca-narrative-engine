import { useState, useRef } from "react";
import { SRCA_CODES, REPORT_MODES, REPORT_MODE_LABELS } from "@shared/schema";
import type { CaseInput as CaseInputType, ReportMode } from "@shared/schema";
import QuickChips from "./QuickChips";
import { ChevronDown, ChevronUp } from "lucide-react";

interface CaseInputProps {
  onGenerate: (input: CaseInputType) => void;
  isLoading: boolean;
}

const CASE_CODE_ENTRIES = Object.entries(SRCA_CODES);

export default function CaseInput({ onGenerate, isLoading }: CaseInputProps) {
  const [caseCode, setCaseCode] = useState("1");
  const [mode, setMode] = useState<ReportMode>("transported");
  const [freeText, setFreeText] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Optional structured fields
  const [age, setAge] = useState("");
  const [sex, setSex] = useState<"M" | "F" | "">("");
  const [vitals, setVitals] = useState("");
  const [bgl, setBgl] = useState("");
  const [painScore, setPainScore] = useState("");
  const [rhythm, setRhythm] = useState("");
  const [ecg, setEcg] = useState("");
  const [treatments, setTreatments] = useState("");
  const [transportMode, setTransportMode] = useState("");
  const [destination, setDestination] = useState("");
  const [medicalControl, setMedicalControl] = useState<"yes" | "no" | "">("");
  const [familyHistory, setFamilyHistory] = useState("");
  const [traumaMechanism, setTraumaMechanism] = useState("");
  const [sceneSafety, setSceneSafety] = useState<"safe" | "unsafe" | "">("");
  const [refusalDetails, setRefusalDetails] = useState("");
  const [transferDetails, setTransferDetails] = useState("");

  const handleChipClick = (chip: string) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const before = freeText.slice(0, start);
    const after = freeText.slice(end);
    const spaceBefore = before.length > 0 && !before.endsWith(" ") ? " " : "";
    const spaceAfter = after.length > 0 && !after.startsWith(" ") ? " " : "";
    const newText = before + spaceBefore + chip + spaceAfter + after;
    setFreeText(newText);
    setTimeout(() => {
      const newPos = start + spaceBefore.length + chip.length + spaceAfter.length;
      ta.focus();
      ta.setSelectionRange(newPos, newPos);
    }, 0);
  };

  const handleSubmit = () => {
    if (!freeText.trim()) return;
    onGenerate({
      caseCode,
      mode,
      freeText,
      age: age || undefined,
      sex: sex || undefined,
      vitals: vitals || undefined,
      bgl: bgl || undefined,
      painScore: painScore || undefined,
      rhythm: rhythm || undefined,
      ecg: ecg || undefined,
      treatments: treatments || undefined,
      transportMode: transportMode || undefined,
      destination: destination || undefined,
      medicalControl: medicalControl || undefined,
      familyHistory: familyHistory || undefined,
      traumaMechanism: traumaMechanism || undefined,
      sceneSafety: sceneSafety || undefined,
      refusalDetails: refusalDetails || undefined,
      transferDetails: transferDetails || undefined,
    });
  };

  return (
    <div className="space-y-4">
      {/* Case Code Selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          SRCA Case Code
        </label>
        <select
          value={caseCode}
          onChange={(e) => setCaseCode(e.target.value)}
          data-testid="select-case-code"
          className="w-full rounded-lg border border-border bg-card text-card-foreground px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          {CASE_CODE_ENTRIES.map(([code, desc]) => (
            <option key={code} value={code}>
              {code} - {desc}
            </option>
          ))}
        </select>
      </div>

      {/* Report Mode Selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Report Mode
        </label>
        <div className="grid grid-cols-2 gap-1.5" data-testid="mode-selector">
          {REPORT_MODES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              data-testid={`mode-${m}`}
              className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                mode === m
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-card-foreground border-border hover:bg-accent"
              }`}
            >
              {REPORT_MODE_LABELS[m]}
            </button>
          ))}
        </div>
      </div>

      {/* Free Text Input */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Field Notes
        </label>
        <textarea
          ref={textareaRef}
          value={freeText}
          onChange={(e) => setFreeText(e.target.value)}
          placeholder="Pt M 30 awake responsive abd pain exam normal transported"
          rows={5}
          data-testid="input-freetext"
          className="w-full rounded-lg border border-border bg-card text-card-foreground px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none font-mono"
        />
      </div>

      {/* Quick Chips */}
      <QuickChips onChipClick={handleChipClick} />

      {/* Advanced Fields Toggle */}
      <button
        type="button"
        onClick={() => setShowAdvanced(!showAdvanced)}
        data-testid="toggle-advanced"
        className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        {showAdvanced ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        Structured Fields (Optional)
      </button>

      {showAdvanced && (
        <div className="space-y-3 p-3 rounded-lg border border-border bg-card/50">
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground">Age</label>
              <input
                type="text"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="30"
                data-testid="input-age"
                className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground">Sex</label>
              <select
                value={sex}
                onChange={(e) => setSex(e.target.value as "M" | "F" | "")}
                data-testid="select-sex"
                className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              >
                <option value="">—</option>
                <option value="M">Male</option>
                <option value="F">Female</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground">Pain Score</label>
              <input
                type="text"
                value={painScore}
                onChange={(e) => setPainScore(e.target.value)}
                placeholder="0-10"
                data-testid="input-pain"
                className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground">Vitals</label>
              <input
                type="text"
                value={vitals}
                onChange={(e) => setVitals(e.target.value)}
                placeholder="stable / BP HR etc"
                data-testid="input-vitals"
                className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground">BGL</label>
              <input
                type="text"
                value={bgl}
                onChange={(e) => setBgl(e.target.value)}
                placeholder="mg/dL"
                data-testid="input-bgl"
                className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground">Rhythm</label>
              <input
                type="text"
                value={rhythm}
                onChange={(e) => setRhythm(e.target.value)}
                placeholder="sinus / VF / PEA"
                data-testid="input-rhythm"
                className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground">ECG</label>
              <input
                type="text"
                value={ecg}
                onChange={(e) => setEcg(e.target.value)}
                placeholder="normal / STEMI"
                data-testid="input-ecg"
                className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] text-muted-foreground">Treatments</label>
            <input
              type="text"
              value={treatments}
              onChange={(e) => setTreatments(e.target.value)}
              placeholder="O2, IV, medications..."
              data-testid="input-treatments"
              className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground">Transport Mode</label>
              <input
                type="text"
                value={transportMode}
                onChange={(e) => setTransportMode(e.target.value)}
                placeholder="BLS / ALS"
                data-testid="input-transport-mode"
                className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground">Destination</label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Facility name"
                data-testid="input-destination"
                className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-muted-foreground">Medical Control</label>
              <select
                value={medicalControl}
                onChange={(e) => setMedicalControl(e.target.value as "yes" | "no" | "")}
                data-testid="select-medical-control"
                className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              >
                <option value="">—</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] text-muted-foreground">Scene Safety</label>
              <select
                value={sceneSafety}
                onChange={(e) => setSceneSafety(e.target.value as "safe" | "unsafe" | "")}
                data-testid="select-scene-safety"
                className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              >
                <option value="">—</option>
                <option value="safe">Safe</option>
                <option value="unsafe">Unsafe</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[10px] text-muted-foreground">PMH / Family History</label>
            <input
              type="text"
              value={familyHistory}
              onChange={(e) => setFamilyHistory(e.target.value)}
              placeholder="DM, HTN, asthma..."
              data-testid="input-pmh"
              className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>

          <div>
            <label className="text-[10px] text-muted-foreground">Trauma Mechanism</label>
            <input
              type="text"
              value={traumaMechanism}
              onChange={(e) => setTraumaMechanism(e.target.value)}
              placeholder="MVC, fall, assault..."
              data-testid="input-trauma"
              className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>

          {mode === "refusal" && (
            <div>
              <label className="text-[10px] text-muted-foreground">Refusal Details</label>
              <input
                type="text"
                value={refusalDetails}
                onChange={(e) => setRefusalDetails(e.target.value)}
                placeholder="Additional refusal documentation"
                data-testid="input-refusal"
                className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          )}

          {mode === "interfacility_transfer" && (
            <div>
              <label className="text-[10px] text-muted-foreground">Transfer Details</label>
              <input
                type="text"
                value={transferDetails}
                onChange={(e) => setTransferDetails(e.target.value)}
                placeholder="Sending/receiving facility, accepting service"
                data-testid="input-transfer"
                className="w-full rounded border border-border bg-card text-card-foreground px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          )}
        </div>
      )}

      {/* Generate Button */}
      <button
        onClick={handleSubmit}
        disabled={isLoading || !freeText.trim()}
        data-testid="button-generate"
        className="w-full py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Generating...
          </span>
        ) : (
          "Generate Report"
        )}
      </button>
    </div>
  );
}
