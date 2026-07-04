"use client";

import { WigTexture, WigColor, ClosureSize } from "@/types";

const ALL_TEXTURES: WigTexture[] = [
  "Bounce SSD Chinese",
  "Bounce SSD Vietnamese",
  "Bone Straight",
  "Pixie Curls",
  "Layered Bounce",
  "Deep SSD Factory Wig",
  "Deep SSD Chinese",
  "Bounce",
];

const ALL_COLORS: WigColor[] = [
  "Natural Black",
  "Blonde",
  "Chestnut",
  "Burgundy",
  "Piano",
  "Ombre",
];

const ALL_CLOSURES: ClosureSize[] = ["2x4", "2x6", "5x5"];

interface FilterPanelProps {
  selectedTextures: WigTexture[];
  selectedColors: WigColor[];
  selectedClosures: ClosureSize[];
  minPrice: number;
  maxPrice: number;
  priceBounds: { min: number; max: number };
  onToggleTexture: (t: WigTexture) => void;
  onToggleColor: (c: WigColor) => void;
  onToggleClosure: (c: ClosureSize) => void;
  onPriceChange: (min: number, max: number) => void;
  onClearAll: () => void;
}

function CheckboxGroup<T extends string>({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: T[];
  selected: T[];
  onToggle: (val: T) => void;
}) {
  return (
    <div className="mb-6">
      <h4 className="font-medium text-espresso mb-3">{title}</h4>
      <div className="flex flex-col gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="flex items-center gap-2 text-sm text-espresso/80 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => onToggle(option)}
              className="accent-gold w-4 h-4"
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  );
}

export default function FilterPanel({
  selectedTextures,
  selectedColors,
  selectedClosures,
  minPrice,
  maxPrice,
  priceBounds,
  onToggleTexture,
  onToggleColor,
  onToggleClosure,
  onPriceChange,
  onClearAll,
}: FilterPanelProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading text-lg text-espresso">Filters</h3>
        <button
          onClick={onClearAll}
          className="text-sm text-gold hover:underline"
        >
          Clear all
        </button>
      </div>

      <CheckboxGroup
        title="Texture"
        options={ALL_TEXTURES}
        selected={selectedTextures}
        onToggle={onToggleTexture}
      />
      <CheckboxGroup
        title="Color"
        options={ALL_COLORS}
        selected={selectedColors}
        onToggle={onToggleColor}
      />
      <CheckboxGroup
        title="Closure Size"
        options={ALL_CLOSURES}
        selected={selectedClosures}
        onToggle={onToggleClosure}
      />

      <div className="mb-6">
        <h4 className="font-medium text-espresso mb-3">Price Range</h4>
        <div className="flex items-center gap-2 text-sm">
          <input
            type="number"
            value={minPrice}
            min={priceBounds.min}
            max={maxPrice}
            onChange={(e) => onPriceChange(Number(e.target.value), maxPrice)}
            className="w-full border border-espresso/20 rounded px-2 py-1"
          />
          <span className="text-espresso/50">to</span>
          <input
            type="number"
            value={maxPrice}
            min={minPrice}
            max={priceBounds.max}
            onChange={(e) => onPriceChange(minPrice, Number(e.target.value))}
            className="w-full border border-espresso/20 rounded px-2 py-1"
          />
        </div>
      </div>
    </div>
  );
}
