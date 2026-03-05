"use client";

const REGIONS = [
  { label: "Todas", value: "" },
  { label: "África", value: "Africa" },
  { label: "América", value: "Americas" },
  { label: "Asia", value: "Asia" },
  { label: "Europa", value: "Europe" },
  { label: "Oceanía", value: "Oceania" },
];

interface RegionFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export default function RegionFilter({ value, onChange }: RegionFilterProps) {
  return (
    <select
      aria-label="Filtrar por la region"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg bg-white px-4 py-3 text-sm text-gray-900 shadow-md outline-none cursor-pointer focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
    >
      {REGIONS.map((region) => (
        <option key={region.value} value={region.value}>
          {region.label}
        </option>
      ))}
    </select>
  );
}
