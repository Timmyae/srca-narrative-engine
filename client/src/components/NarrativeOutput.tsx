import { useState } from "react";
import type { NarrativeOutput as NarrativeOutputType } from "@shared/schema";
import { Copy, Check, FileText, Languages, ClipboardList, Shield } from "lucide-react";

interface NarrativeOutputProps {
  result: NarrativeOutputType;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for sandboxed environments
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
      document.body.removeChild(ta);
    }
  };

  return (
    <button
      onClick={handleCopy}
      data-testid={`copy-${label}`}
      className="flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded bg-secondary text-secondary-foreground hover:bg-accent transition-colors"
    >
      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function NarrativeOutput({ result }: NarrativeOutputProps) {
  const combinedText = `--- ENGLISH REPORT ---\n${result.english}\n\n--- التقرير بالعربية ---\n${result.arabic}`;

  return (
    <div className="space-y-4">
      {/* English Report */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-card">
          <div className="flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-semibold text-card-foreground">English Report</span>
          </div>
          <CopyButton text={result.english} label="english" />
        </div>
        <div className="px-3 py-3" data-testid="output-english">
          <pre className="text-xs leading-relaxed text-card-foreground whitespace-pre-wrap font-sans">
            {result.english}
          </pre>
        </div>
      </div>

      {/* Arabic Report */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-card">
          <div className="flex items-center gap-1.5">
            <Languages className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-semibold text-card-foreground">التقرير بالعربية</span>
          </div>
          <CopyButton text={result.arabic} label="arabic" />
        </div>
        <div className="px-3 py-3" dir="rtl" data-testid="output-arabic">
          <pre className="text-xs leading-relaxed text-card-foreground whitespace-pre-wrap font-sans">
            {result.arabic}
          </pre>
        </div>
      </div>

      {/* Summary */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border bg-card">
          <ClipboardList className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-semibold text-card-foreground">Summary</span>
        </div>
        <div className="px-3 py-3 space-y-2" data-testid="output-summary">
          <div>
            <span className="text-[10px] font-medium text-muted-foreground uppercase">Impression</span>
            <p className="text-xs text-card-foreground">{result.summary.impression}</p>
          </div>
          <div>
            <span className="text-[10px] font-medium text-muted-foreground uppercase">Key Findings</span>
            <p className="text-xs text-card-foreground">{result.summary.keyFindings}</p>
          </div>
          <div>
            <span className="text-[10px] font-medium text-muted-foreground uppercase">Interventions</span>
            <p className="text-xs text-card-foreground">{result.summary.interventions}</p>
          </div>
          <div>
            <span className="text-[10px] font-medium text-muted-foreground uppercase">Disposition</span>
            <p className="text-xs text-card-foreground">{result.summary.disposition}</p>
          </div>
        </div>
      </div>

      {/* Quality Checks */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border bg-card">
          <Shield className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-semibold text-card-foreground">Quality Checks</span>
        </div>
        <div className="px-3 py-2 space-y-1" data-testid="output-quality">
          {result.qualityChecks.map((check, i) => (
            <div key={i} className="flex items-start gap-2 py-1">
              <span className={`text-xs mt-0.5 ${check.passed ? "text-green-500" : "text-red-500"}`}>
                {check.passed ? "✓" : "✗"}
              </span>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-medium text-card-foreground">{check.rule}</span>
                <p className="text-[10px] text-muted-foreground">{check.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Copy Both Button */}
      <div className="flex justify-center">
        <CopyButton text={combinedText} label="both" />
      </div>
    </div>
  );
}
