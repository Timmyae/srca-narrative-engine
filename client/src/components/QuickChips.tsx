import { QUICK_CHIPS } from "@shared/schema";

interface QuickChipsProps {
  onChipClick: (chip: string) => void;
}

export default function QuickChips({ onChipClick }: QuickChipsProps) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
        Quick Insert
      </label>
      <div className="flex flex-wrap gap-1.5" data-testid="quick-chips-container">
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => onChipClick(chip)}
            data-testid={`chip-${chip.replace(/[^a-zA-Z0-9]/g, '-')}`}
            className="px-2.5 py-1 text-xs font-medium rounded-md bg-secondary text-secondary-foreground border border-border hover:bg-accent hover:text-accent-foreground transition-colors active:scale-95 select-none"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
