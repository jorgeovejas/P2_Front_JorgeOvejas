"use client";

import { useState, useMemo } from "react";
import { Country } from "@/types/country";
import CountryCard from "./CountryCard";
import SearchBar from "./SearchBar";
import RegionFilter from "./RegionFilter";

interface CountryListProps {
  countries: Country[];
}

export default function CountryList({ countries }: CountryListProps) {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  const filtered = useMemo(() => {
    return countries.filter((country) => {
      const matchesSearch = country.name.common
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesRegion = region === "" || country.region === region;
      return matchesSearch && matchesRegion;
    });
  }, [countries, search, region]);

  return (
    <>
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar value={search} onChange={setSearch} />
        <RegionFilter value={region} onChange={setRegion} />
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500 dark:text-gray-400">
          <p className="text-lg font-medium">No se encontraron países</p>
          <p className="text-sm">Prueba con otro término de búsqueda</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      )}
    </>
  );
}
