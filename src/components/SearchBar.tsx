"use client";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="w-full max-w-md">
      <input
        type="text"
        placeholder="Buscar un país..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg bg-white py-3 px-4 text-sm text-gray-900 shadow-md outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"
      />
    </div>
  );
}
