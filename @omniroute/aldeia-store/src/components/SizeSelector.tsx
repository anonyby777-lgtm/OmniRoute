"use client";

import { type ProductSize } from "@/types/product";

interface Props {
  sizes: ProductSize[];
  value: ProductSize | null;
  onChange: (s: ProductSize) => void;
  /** slugs/tamanhos sem estoque (opcional, exibe como desabilitado). */
  disabledSizes?: ProductSize[];
}

const labels: ProductSize[] = ["PP", "P", "M", "G", "GG"];

export default function SizeSelector({
  sizes,
  value,
  onChange,
  disabledSizes = [],
}: Props) {
  return (
    <div role="radiogroup" aria-label="Selecione o tamanho" className="flex flex-wrap gap-2">
      {labels
        .filter((s) => sizes.includes(s))
        .map((s) => {
          const disabled = disabledSizes.includes(s);
          const selected = value === s;
          return (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={disabled}
              onClick={() => onChange(s)}
              className={[
                "h-11 min-w-[3rem] px-3 text-sm font-mono uppercase tracking-wider",
                "border transition-colors",
                selected
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/20 bg-paper text-ink hover:border-ink",
                disabled ? "opacity-40 line-through cursor-not-allowed" : "",
              ].join(" ")}
            >
              {s}
            </button>
          );
        })}
    </div>
  );
}
