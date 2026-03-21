import { useState } from "react";
import CaseInput from "@/components/CaseInput";
import NarrativeOutput from "@/components/NarrativeOutput";
import { PerplexityAttribution } from "@/components/PerplexityAttribution";
import { apiRequest } from "@/lib/queryClient";
import type { CaseInput as CaseInputType, NarrativeOutput as NarrativeOutputType } from "@shared/schema";

interface RecentCase {
  id: number;
  input: CaseInputType;
  output: NarrativeOutputType;
  timestamp: number;
}

export default function Home() {
  const [result, setResult] = useState<NarrativeOutputType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recentCases, setRecentCases] = useState<RecentCase[]>([]);

  const handleGenerate = async (input: CaseInputType) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await apiRequest("POST", "/api/generate", input);
      const data: NarrativeOutputType = await res.json();
      setResult(data);
      setRecentCases((prev) => [
        { id: Date.now(), input, output: data, timestamp: Date.now() },
        ...prev.slice(0, 9),
      ]);
    } catch (err: any) {
      setError(err.message || "Failed to generate report");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
          <div className="flex-shrink-0">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-label="SRCA Logo">
              <circle cx="16" cy="16" r="15" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" />
              <path d="M10 16C10 16 13 10 16 10C19 10 22 16 22 16C22 16 19 22 16 22C13 22 10 16 10 16Z" fill="hsl(var(--primary))" opacity="0.9" />
              <path d="M14.5 13V19M12 16H17" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-bold text-foreground leading-tight">SRCA Narrative Engine</h1>
            <p className="text-[10px] text-muted-foreground">EMS Report Generator</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 py-4 space-y-6">
        {/* Input Section */}
        <section data-testid="section-input">
          <CaseInput onGenerate={handleGenerate} isLoading={isLoading} />
        </section>

        {/* Error */}
        {error && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 px-3 py-2" data-testid="error-message">
            <p className="text-xs text-destructive">{error}</p>
          </div>
        )}

        {/* Output Section */}
        {result && (
          <section data-testid="section-output">
            <NarrativeOutput result={result} />
          </section>
        )}

        {/* Recent Cases */}
        {recentCases.length > 1 && (
          <section className="space-y-2" data-testid="section-recent">
            <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Recent Cases</h2>
            <div className="space-y-1.5">
              {recentCases.slice(1).map((rc) => (
                <button
                  key={rc.id}
                  onClick={() => setResult(rc.output)}
                  data-testid={`recent-case-${rc.id}`}
                  className="w-full text-left rounded-lg border border-border bg-card px-3 py-2 hover:bg-accent transition-colors"
                >
                  <p className="text-[10px] text-muted-foreground">
                    {new Date(rc.timestamp).toLocaleTimeString()}
                  </p>
                  <p className="text-xs text-card-foreground truncate">
                    {rc.output.summary.impression}
                  </p>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-lg mx-auto px-4 py-6 text-center">
        <PerplexityAttribution />
      </footer>
    </div>
  );
}
