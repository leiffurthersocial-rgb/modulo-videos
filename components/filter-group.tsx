"use client";

type Props = {
  label: string;
  options: string[];
  selected: string | null;
  onSelect: (value: string | null) => void;
};

export function FilterGroup({ label, options, selected, onSelect }: Props) {
  if (options.length === 0) return null;

  return (
    <div role="group" aria-label={`Filter by ${label.toLowerCase()}`} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 w-12 text-xs text-muted">{label}</span>
      {options.map((option) => {
        const active = selected === option;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(active ? null : option)}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              active
                ? "border-accent bg-accent text-accent-fg"
                : "border-border text-fg hover:border-fg"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
